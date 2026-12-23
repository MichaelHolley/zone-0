import { command, query } from '$app/server';
import { error } from '@sveltejs/kit';
import { utcDate } from '#lib/format.js';
import {
	activityDate,
	sportOf,
	weightedIntensityMinutes,
	type Activity
} from '#lib/server/garmin/data.js';
import { addDays, weekStart, weeksBetween, type IsoDate } from '#lib/server/garmin/dates.js';
import { getToday } from '#lib/server/garmin/settings.js';
import { getActivities, getDailySummaries } from '#lib/server/garmin/store.js';
import {
	getStrengthSessionTypes,
	getStrengthWorkoutTypes,
	saveStrengthWorkoutType
} from '#lib/server/strength-workout-types.js';
import { SPORTS, type Sport } from '#lib/sport.js';
import { average, sum } from '#lib/stats.js';

const rideKind = (typeKey = '') =>
	typeKey.includes('indoor') ? 'Indoor' : typeKey.includes('gravel') ? 'Gravel' : 'Road';

const HR_ZONES = [1, 2, 3, 4, 5] as const;
const RUNNING_BESTS = [
	{ meters: 1000, label: '1 km' },
	{ meters: 1609, label: '1 mile' },
	{ meters: 5000, label: '5 km' },
	{ meters: 10000, label: '10 km' },
	{ meters: 21098, label: 'Half marathon' },
	{ meters: 42195, label: 'Marathon' }
] as const;

async function lastYear() {
	const { settings, today } = await getToday();
	const start = addDays(today, -364);
	const activities = await getActivities(start, today);
	const weeks = weeksBetween(start, today, settings.firstDayOfWeek);
	const weekOf = (date: IsoDate) => weekStart(date, settings.firstDayOfWeek);
	return { settings, today, start, activities, weeks, weekOf };
}

function groupByWeek(activities: Activity[], weekOf: (date: IsoDate) => IsoDate) {
	const byWeek = new Map<IsoDate, Activity[]>();
	for (const activity of activities) {
		const week = weekOf(activityDate(activity));
		byWeek.set(week, [...(byWeek.get(week) ?? []), activity]);
	}
	return byWeek;
}

const zoneSeconds = (activities: Activity[]) =>
	HR_ZONES.map((zone) => ({
		zone,
		seconds: sum(activities.map((a) => a[`hrTimeInZone_${zone}`] ?? 0))
	}));

/** Garmin's own training load is missing for most activities, including all strength sessions. */
const sportLoad = (activities: Activity[], sport: Sport) =>
	sum(
		zoneSeconds(activities.filter((a) => sportOf(a) === sport)).map(
			({ zone, seconds }) => (zone * seconds) / 60
		)
	);

export const getWeeklyVolume = query(async () => {
	const { activities, weeks, weekOf } = await lastYear();
	const byWeek = groupByWeek(activities, weekOf);

	return weeks.flatMap((week) =>
		SPORTS.map((sport) => {
			const inSport = (byWeek.get(week) ?? []).filter((a) => sportOf(a) === sport);
			return {
				week: utcDate(week),
				sport,
				duration: sum(inSport.map((a) => a.duration ?? 0)),
				distance: sum(inSport.map((a) => a.distance ?? 0)),
				count: inSport.length
			};
		})
	);
});

export const getIntensityAndLoad = query(async () => {
	const { activities, weeks, weekOf, start, today } = await lastYear();
	const byWeek = groupByWeek(activities, weekOf);
	const summaries = await getDailySummaries(start, today);

	const intensityByWeek = new Map<IsoDate, { minutes: number; goal: number | null }>();
	for (const summary of summaries) {
		if (!summary.calendarDate) continue;
		const week = weekOf(summary.calendarDate);
		const entry = intensityByWeek.get(week) ?? { minutes: 0, goal: null };
		entry.minutes += weightedIntensityMinutes(summary);
		entry.goal = summary.intensityMinutes?.goal ?? entry.goal;
		intensityByWeek.set(week, entry);
	}

	const rows = weeks.map((week) => {
		const inWeek = byWeek.get(week) ?? [];
		const aerobic = inWeek.flatMap((a) =>
			a.aerobicTrainingEffect ? [a.aerobicTrainingEffect] : []
		);
		const anaerobic = inWeek.flatMap((a) =>
			a.anaerobicTrainingEffect ? [a.anaerobicTrainingEffect] : []
		);
		return {
			week: utcDate(week),
			zones: zoneSeconds(inWeek),
			load: SPORTS.map((sport) => ({ sport, value: sportLoad(inWeek, sport) })),
			intensity: intensityByWeek.get(week) ?? { minutes: 0, goal: null },
			aerobicEffect: average(aerobic),
			anaerobicEffect: average(anaerobic)
		};
	});

	const between = (from: IsoDate, to: IsoDate) =>
		activities.filter((a) => activityDate(a) >= from && activityDate(a) <= to);
	const last7Days = between(addDays(today, -6), today);
	const previous4Weeks = between(addDays(today, -34), addDays(today, -7));

	return {
		zones: rows.flatMap(({ week, zones }) => zones.map((z) => ({ week, ...z }))),
		load: rows.flatMap(({ week, load }) => load.map((l) => ({ week, ...l }))),
		recentLoad: SPORTS.map((sport) => ({
			sport,
			last7Days: sportLoad(last7Days, sport),
			usualWeek: sportLoad(previous4Weeks, sport) / 4
		})).filter((row) => row.last7Days > 0 || row.usualWeek > 0),
		intensity: rows.map(({ week, intensity }) => ({ week, ...intensity })),
		trainingEffect: rows.flatMap(({ week, aerobicEffect, anaerobicEffect }) => [
			{ week, kind: 'Aerobic', value: aerobicEffect },
			{ week, kind: 'Anaerobic', value: anaerobicEffect }
		])
	};
});

export const getRunningBests = query(async () => {
	const { activities } = await lastYear();
	const runs = activities.filter((a) => sportOf(a) === 'running');

	return RUNNING_BESTS.flatMap(({ meters, label }) => {
		let best: { seconds: number; date: IsoDate } | null = null;
		for (const run of runs) {
			const seconds = run[`fastestSplit_${meters}`];
			if (seconds && seconds > 0 && (!best || seconds < best.seconds)) {
				best = { seconds, date: activityDate(run) };
			}
		}
		return best ? [{ meters, label, ...best }] : [];
	});
});

export const getStrength = query(async () => {
	const { activities, weeks, weekOf } = await lastYear();
	const sessions = activities.filter((a) => sportOf(a) === 'strength');
	const byWeek = groupByWeek(sessions, weekOf);
	const sessionTypes = getStrengthSessionTypes();

	let activeWeeks = 0;
	let longestStreak = 0;
	let streak = 0;
	for (const week of weeks) {
		if (byWeek.has(week)) {
			activeWeeks++;
			streak++;
			longestStreak = Math.max(longestStreak, streak);
		} else {
			streak = 0;
		}
	}

	return {
		consistency: { activeWeeks, totalWeeks: weeks.length, longestStreak },
		workoutTypes: getStrengthWorkoutTypes(),
		sessions: sessions
			.map((a) => ({
				id: a.activityId!,
				workoutTypeId: sessionTypes.get(a.activityId!) ?? null,
				date: activityDate(a),
				duration: a.duration ?? 0,
				heartRate: a.averageHR ?? null,
				maxHeartRate: a.maxHR ?? null,
				calories: a.calories ?? null,
				aerobicEffect: a.aerobicTrainingEffect ?? null,
				anaerobicEffect: a.anaerobicTrainingEffect ?? null
			}))
			.toSorted((a, b) => a.date.localeCompare(b.date))
	};
});

export const setStrengthWorkoutType = command(
	'unchecked',
	async (input: { activityId: number; workoutType: number | string | null }) => {
		if (!input || !Number.isSafeInteger(input.activityId) || input.activityId <= 0) {
			error(400, 'Invalid activity ID');
		}

		let workoutType = input.workoutType;
		if (typeof workoutType === 'string') {
			workoutType = workoutType.normalize('NFKC').trim().replace(/\s+/g, ' ');
			if (!workoutType || workoutType.length > 80) {
				error(400, 'Enter a workout type between 1 and 80 characters');
			}
		} else if (
			workoutType !== null &&
			(typeof workoutType !== 'number' || !Number.isSafeInteger(workoutType) || workoutType <= 0)
		) {
			error(400, 'Invalid workout type');
		}

		saveStrengthWorkoutType(input.activityId, workoutType);
		await getStrength().refresh();
	}
);

export const getRunning = query(async () => {
	const { activities } = await lastYear();
	const runs = activities.filter((a) => sportOf(a) === 'running');
	return {
		zones: zoneSeconds(runs),
		runs: runs
			.map((a) => ({
				date: activityDate(a),
				kind: a.activityType?.typeKey?.includes('treadmill') ? 'Treadmill' : 'Outdoor',
				distance: a.distance ?? 0,
				movingSeconds: a.movingDuration ?? a.duration ?? 0,
				maxSpeed: a.maxSpeed ?? null,
				heartRate: a.averageHR ?? null,
				cadence: a.averageRunningCadenceInStepsPerMinute ?? null
			}))
			.toSorted((a, b) => a.date.localeCompare(b.date))
	};
});

export const getCycling = query(async () => {
	const { activities, weeks, weekOf } = await lastYear();
	const rides = activities.filter((a) => sportOf(a) === 'cycling');
	const byWeek = groupByWeek(rides, weekOf);

	return {
		zones: zoneSeconds(rides),
		weeks: weeks.map((week) => ({
			week: utcDate(week),
			elevation: sum((byWeek.get(week) ?? []).map((a) => a.elevationGain ?? 0))
		})),
		rides: rides
			.map((a) => ({
				date: activityDate(a),
				kind: rideKind(a.activityType?.typeKey),
				distance: a.distance ?? 0,
				movingSeconds: a.movingDuration ?? a.duration ?? 0,
				elevation: a.elevationGain ?? 0,
				speed: a.averageSpeed ?? null,
				heartRate: a.averageHR ?? null
			}))
			.toSorted((a, b) => a.date.localeCompare(b.date))
	};
});
