import type { components } from '../../src/lib/server/garmin/schema.d.ts';
import { addDays, type IsoDate } from '../../src/lib/server/garmin/dates.ts';

type Schemas = components['schemas'];
type Activity = Schemas['SummarizedActivityDTO'];

type Workout = {
	name: string;
	type: { typeId: number; typeKey: string; parentTypeId: number };
	startTime: string;
	minutes: number;
	/** Effort from 0 (rest) to 1 (all out); heart rate, zones, load and calories follow from it. */
	effort: number;
	metersPerSecond?: number;
	climbPerKm?: number;
};

const DAY_MS = 86_400_000;
const HEIGHT_METERS = 1.8;
const WEEKLY_INTENSITY_GOAL = 150;

const TYPES = {
	strength: { typeId: 13, typeKey: 'strength_training', parentTypeId: 29 },
	run: { typeId: 1, typeKey: 'running', parentTypeId: 17 },
	treadmill: { typeId: 18, typeKey: 'treadmill_running', parentTypeId: 1 },
	road: { typeId: 10, typeKey: 'road_biking', parentTypeId: 2 },
	gravel: { typeId: 143, typeKey: 'gravel_cycling', parentTypeId: 2 },
	indoor: { typeId: 25, typeKey: 'indoor_cycling', parentTypeId: 2 },
	hike: { typeId: 3, typeKey: 'hiking', parentTypeId: 17 },
	yoga: { typeId: 163, typeKey: 'yoga', parentTypeId: 29 }
};

const SPLITS = [
	{ meters: 1000, boost: 1.18 },
	{ meters: 1609, boost: 1.14 },
	{ meters: 5000, boost: 1.06 },
	{ meters: 10000, boost: 1.03 },
	{ meters: 21098, boost: 1 }
] as const;

/** Seeded per date, so every request and restart returns the same day. */
function randomFor(date: IsoDate, topic: string) {
	let state = 2166136261;
	for (const char of `${topic}:${date}`) {
		state = Math.imul(state ^ char.charCodeAt(0), 16777619);
	}

	return (min = 0, max = 1) => {
		state = (state + 0x6d2b79f5) | 0;
		let t = Math.imul(state ^ (state >>> 15), 1 | state);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return min + (((t ^ (t >>> 14)) >>> 0) / 2 ** 32) * (max - min);
	};
}

const epochDay = (date: IsoDate) => Date.parse(date) / DAY_MS;

/** Runs from -1 in midwinter to 1 in midsummer. */
const season = (date: IsoDate) => -Math.cos(((epochDay(date) + 10) / 365.25) * 2 * Math.PI);

const isHoliday = (date: IsoDate) => date.slice(5) >= '07-10' && date.slice(5) <= '07-23';

export function datesBetween(start: IsoDate, end: IsoDate): IsoDate[] {
	const dates: IsoDate[] = [];
	for (let date = start; date <= end; date = addDays(date, 1)) dates.push(date);
	return dates;
}

function workoutsOn(date: IsoDate): Workout[] {
	const random = randomFor(date, 'workouts');
	const summer = season(date);
	const evenWeek = Math.floor((epochDay(date) + 3) / 7) % 2 === 0;

	const strength = (name: string): Workout => ({
		name,
		type: TYPES.strength,
		startTime: '18:05:00',
		minutes: random(45, 80),
		effort: random(0.2, 0.45)
	});
	const ride = (kind: 'road' | 'gravel' | 'indoor', name: string, minutes: number): Workout => ({
		name,
		type: TYPES[kind],
		startTime: '09:30:00',
		minutes,
		effort: random(0.4, 0.7),
		metersPerSecond:
			{ road: 7.8, gravel: 6.2, indoor: 8.3 }[kind] + summer * 0.4 + random(-0.6, 0.6),
		climbPerKm: { road: random(4, 14), gravel: random(8, 20), indoor: 0 }[kind]
	});
	const run = (kind: 'run' | 'treadmill', name: string, minutes: number): Workout => ({
		name,
		type: TYPES[kind],
		startTime: '07:15:00',
		minutes,
		effort: random(0.5, 0.8),
		metersPerSecond: 2.9 + summer * 0.15 + random(-0.2, 0.3),
		climbPerKm: kind === 'run' ? random(2, 12) : 0
	});

	const weekday = new Date(`${date}T00:00:00Z`).getUTCDay();
	const planned: Workout[][] = [
		evenWeek
			? [run('run', 'Long Run', random(70, 130))]
			: [
					random() < 0.5
						? {
								name: 'Hike',
								type: TYPES.hike,
								startTime: '10:00:00',
								minutes: random(90, 240),
								effort: random(0.15, 0.35),
								metersPerSecond: random(1, 1.4),
								climbPerKm: random(20, 60)
							}
						: {
								name: 'Yoga',
								type: TYPES.yoga,
								startTime: '10:00:00',
								minutes: random(30, 60),
								effort: random(0.05, 0.15)
							}
				],
		[strength('Push')],
		[
			summer < -0.3
				? run('treadmill', 'Treadmill Running', random(25, 45))
				: run('run', 'Morning Run', random(30, 55))
		],
		[strength('Pull')],
		[
			summer < 0
				? ride('indoor', 'Indoor Cycling', random(40, 70))
				: ride('road', 'Evening Ride', random(60, 100))
		],
		[strength('Legs')],
		[
			evenWeek
				? ride('gravel', 'Gravel Ride', random(80, 170) + summer * 25)
				: ride('road', 'Road Cycling', random(90, 210) + summer * 40),
			...(random() < 0.4 ? [strength('Full Body')] : [])
		]
	];

	return isHoliday(date) ? [] : planned[weekday].filter(() => random() > 0.12);
}

function heartRateZones(effort: number, seconds: number) {
	const center = 0.8 + effort * 4.4;
	const weights = [1, 2, 3, 4, 5].map((zone) => Math.exp(-((zone - center) ** 2) / 1.2));
	const total = weights.reduce((sum, weight) => sum + weight, 0);
	const [z1, z2, z3, z4, z5] = weights.map((weight) => Math.round((weight / total) * seconds));

	return {
		hrTimeInZone_1: z1,
		hrTimeInZone_2: z2,
		hrTimeInZone_3: z3,
		hrTimeInZone_4: z4,
		hrTimeInZone_5: z5
	};
}

function heartRateMetrics(workout: Workout, random: ReturnType<typeof randomFor>) {
	const { effort, minutes, type } = workout;
	const averageHR = Math.round(92 + effort * 80);
	const isStrength = type === TYPES.strength;

	return {
		averageHR,
		maxHR: Math.min(188, averageHR + Math.round(random(18, 38))),
		calories: Math.round(minutes * (3 + effort * 11)),
		aerobicTrainingEffect: Math.min(5, 0.6 + effort * 3.4 + minutes / 120),
		anaerobicTrainingEffect: isStrength ? random(0.4, 2.2) : effort > 0.6 ? random(0.5, 2.8) : 0,
		trainingEffectLabel:
			effort < 0.2 ? 'RECOVERY' : isStrength ? 'UNKNOWN' : effort > 0.65 ? 'TEMPO' : 'AEROBIC_BASE',
		activityTrainingLoad: minutes * effort * 2.4,
		moderateIntensityMinutes: Math.round(minutes * (effort > 0.6 ? 0.3 : effort)),
		vigorousIntensityMinutes: effort > 0.45 ? Math.round(minutes * (effort - 0.15)) : 0,
		...heartRateZones(effort, minutes * 60)
	};
}

function fastestSplits(distance: number, metersPerSecond: number) {
	return Object.fromEntries(
		SPLITS.filter(({ meters }) => distance >= meters).map(({ meters, boost }) => [
			`fastestSplit_${meters}`,
			meters / (metersPerSecond * boost)
		])
	);
}

function toActivity(date: IsoDate, workout: Workout, index: number): Activity {
	const random = randomFor(date, `activity-${index}`);
	const { name, type, startTime, minutes, metersPerSecond = 0, climbPerKm = 0 } = workout;
	const duration = minutes * 60;
	const distance = duration * metersPerSecond;
	const isRun = type === TYPES.run || type === TYPES.treadmill;
	const sensorFailed = random() < 0.03;

	return {
		activityId: Number(date.replaceAll('-', '')) * 10 + index,
		activityName: name,
		activityType: type,
		startTimeLocal: `${date} ${startTime}`,
		duration,
		movingDuration: metersPerSecond ? duration * random(0.93, 1) : 0,
		distance,
		averageSpeed: metersPerSecond,
		maxSpeed: metersPerSecond * random(1.25, 1.8),
		elevationGain: (distance / 1000) * climbPerKm,
		...(isRun && {
			averageRunningCadenceInStepsPerMinute: random(162, 176),
			...fastestSplits(distance, metersPerSecond)
		}),
		...(!sensorFailed && heartRateMetrics(workout, random))
	};
}

export const activitiesOn = (date: IsoDate): Activity[] =>
	workoutsOn(date).map((workout, index) => toActivity(date, workout, index));

function vitalsOn(date: IsoDate) {
	const random = randomFor(date, 'vitals');
	const activities = activitiesOn(date);
	const total = (key: 'calories' | 'moderateIntensityMinutes' | 'vigorousIntensityMinutes') =>
		activities.reduce((sum, activity) => sum + (activity[key] ?? 0), 0);

	const vitals = {
		worn: true,
		restingHr: Math.round(53 - season(date) * 2 + random(-2, 3)),
		hrLow: Math.round(random(44, 49)),
		hrHigh: Math.max(Math.round(random(105, 130)), ...activities.map((a) => a.maxHR ?? 0)),
		stressAvg: Math.round(random(22, 42)),
		stressMax: Math.round(random(75, 98)),
		batteryLow: Math.round(random(8, 35)),
		batteryHigh: Math.round(random(68, 100)),
		moderate: total('moderateIntensityMinutes') + Math.round(random(0, 8)),
		vigorous: total('vigorousIntensityMinutes'),
		caloriesActive: Math.round(random(250, 550)) + total('calories'),
		caloriesResting: 1850,
		respirationAvg: Math.round(random(13, 16)),
		respirationLow: Math.round(random(8, 11)),
		respirationHigh: Math.round(random(19, 24))
	};
	if (random() > 0.03) return vitals;

	// Garmin reports levels it couldn't measure as -1 and -2.
	return {
		...vitals,
		worn: false,
		restingHr: undefined,
		hrLow: undefined,
		hrHigh: undefined,
		stressAvg: -1,
		stressMax: -2,
		batteryLow: undefined,
		batteryHigh: undefined,
		respirationAvg: -1,
		respirationLow: -1,
		respirationHigh: -1
	};
}

export function dailySummaryOn(date: IsoDate): Schemas['UserDailySummaryV2DTO'] {
	const vitals = vitalsOn(date);

	return {
		calendarDate: date,
		includesWellnessData: vitals.worn,
		calories: {
			burnedActive: vitals.caloriesActive,
			burnedResting: vitals.caloriesResting,
			burnedTotal: vitals.caloriesActive + vitals.caloriesResting
		},
		heartRate: {
			restingValue: vitals.restingHr,
			minValue: vitals.hrLow,
			maxValue: vitals.hrHigh
		},
		intensityMinutes: {
			goal: WEEKLY_INTENSITY_GOAL,
			moderate: vitals.moderate,
			vigorous: vitals.vigorous
		},
		stress: { avgLevel: vitals.stressAvg, maxLevel: vitals.stressMax },
		bodyBattery: { minValue: vitals.batteryLow, maxValue: vitals.batteryHigh },
		respiration: {
			avgValue: vitals.respirationAvg,
			minValue: vitals.respirationLow,
			maxValue: vitals.respirationHigh
		}
	};
}

export function dailyDetailsOn(date: IsoDate): Schemas['UserDailySummaryDto'] {
	const vitals = vitalsOn(date);
	const { batteryLow, batteryHigh } = vitals;
	const previousLow = vitalsOn(addDays(date, -1)).batteryLow;

	const restingHrs = datesBetween(addDays(date, -6), date).flatMap(
		(day) => vitalsOn(day).restingHr ?? []
	);
	const restingHrAvg = restingHrs.reduce((sum, value) => sum + value, 0) / restingHrs.length;

	return {
		calendarDate: date,
		includesWellnessData: true,
		restingHeartRate: vitals.restingHr,
		lastSevenDaysAvgRestingHeartRate: Math.round(restingHrAvg),
		minHeartRate: vitals.hrLow,
		maxHeartRate: vitals.hrHigh,
		averageStressLevel: vitals.stressAvg,
		maxStressLevel: vitals.stressMax,
		bodyBatteryLowestValue: batteryLow,
		bodyBatteryHighestValue: batteryHigh,
		bodyBatteryMostRecentValue: batteryLow,
		bodyBatteryChargedValue:
			batteryHigh != null && previousLow != null ? batteryHigh - previousLow : undefined,
		bodyBatteryDrainedValue:
			batteryHigh != null && batteryLow != null ? batteryHigh - batteryLow : undefined,
		intensityMinutesGoal: WEEKLY_INTENSITY_GOAL,
		activeKilocalories: vitals.caloriesActive,
		totalKilocalories: vitals.caloriesActive + vitals.caloriesResting,
		avgWakingRespirationValue: vitals.respirationAvg,
		lowestRespirationValue: vitals.respirationLow,
		highestRespirationValue: vitals.respirationHigh
	};
}

export function weightOn(date: IsoDate): Schemas['DailyWeightSummary'] | null {
	const random = randomFor(date, 'weight');
	if (isHoliday(date) || random() < 0.4) return null;

	const weight = Math.round(80_500 - season(date) * 2_200 + random(-500, 500));
	return {
		summaryDate: date,
		latestWeight: { calendarDate: date, weight, bmi: weight / 1000 / HEIGHT_METERS ** 2 }
	};
}

export function fitnessAgeOn(date: IsoDate): Schemas['FitnessAgeDTO'] {
	const { restingHr = 53 } = vitalsOn(date);

	return {
		chronologicalAge: 38,
		fitnessAge: 33.4,
		achievableFitnessAge: 30.1,
		components: {
			vigorousDaysAvg: { value: 2.3, targetValue: 3, potentialAge: 32.2, priority: 1 },
			bmi: { value: 25.6, targetValue: 23.5, potentialAge: 31.9, priority: 2 },
			vigorousMinutesAvg: { value: 96, targetValue: 75, priority: 3 },
			rhr: { value: restingHr, priority: 4 }
		}
	};
}
