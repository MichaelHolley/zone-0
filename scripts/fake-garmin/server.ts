import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import type { components, paths } from '../../src/lib/server/garmin/schema.d.ts';
import { addDays, todayIn, type IsoDate } from '../../src/lib/server/garmin/dates.ts';
import {
	activitiesOn,
	dailyDetailsOn,
	dailySummaryOn,
	datesBetween,
	fitnessAgeOn,
	weightOn
} from './data.ts';

type Schemas = components['schemas'];
type Handler = (params: Record<string, string>) => unknown;

export const SCENARIOS = ['default', 'empty'] as const;
export type Scenario = (typeof SCENARIOS)[number];

const TOKEN_PATH = '/personalapitoken-service/personal-api/personal-api-key/token';
const TIME_ZONE = 'Europe/Berlin';

/** The fake watch last synced yesterday, so today is always the empty shell Garmin returns. */
const lastSyncedDay = () => addDays(todayIn(TIME_ZONE), -1);

function syncedDates(start: IsoDate, end: IsoDate) {
	const last = lastSyncedDay();
	return datesBetween(start, end < last ? end : last);
}

const settings = (): Schemas['UserSettingsDTO'] => ({
	measurementSystem: 'metric',
	timeZone: TIME_ZONE,
	firstDayOfWeek: { dayId: 2, dayName: 'monday' }
});

const unsyncedDay = (calendarDate: IsoDate): Schemas['UserDailySummaryDto'] => ({
	calendarDate,
	includesWellnessData: false
});

const DEFAULT_ROUTES = {
	'/userprofile-service/userprofile/settings': settings,

	'/activitylist-service/activities/search/activities': ({ startDate, endDate, start, limit }) =>
		syncedDates(startDate, endDate)
			.flatMap(activitiesOn)
			.toReversed()
			.slice(Number(start), Number(start) + Number(limit)),

	'/usersummary-service/v2/dailysummaries': ({ startDate, endDate }) => ({
		data: syncedDates(startDate, endDate).map(dailySummaryOn)
	}),

	'/usersummary-service/usersummary/daily': ({ calendarDate }) =>
		calendarDate > lastSyncedDay() ? unsyncedDay(calendarDate) : dailyDetailsOn(calendarDate),

	'/weight-service/weight/range/{startDate}/{endDate}': ({
		startDate,
		endDate
	}): Schemas['WeightRangeDTO'] => ({
		dailyWeightSummaries: syncedDates(startDate, endDate).flatMap((date) => weightOn(date) ?? [])
	}),

	// Contrary to the spec, Garmin returns startDate as a plain string.
	'/goal-service/goal/user/effective/weightgoal/{startDate}/{endDate}': ({ startDate }) => ({
		userGoals: [{ startDate, goalValue: 78_000 }]
	}),

	// Contrary to the spec, Garmin returns a single object instead of an array.
	'/fitnessage-service/fitnessage/v2/{calendarDate}': ({ calendarDate }) =>
		fitnessAgeOn(calendarDate)
} satisfies Partial<Record<keyof paths, Handler>>;

const EMPTY_ROUTES: Record<keyof typeof DEFAULT_ROUTES, Handler> = {
	'/userprofile-service/userprofile/settings': settings,
	'/activitylist-service/activities/search/activities': () => [],
	'/usersummary-service/v2/dailysummaries': () => ({ data: [] }),
	'/usersummary-service/usersummary/daily': ({ calendarDate }) => unsyncedDay(calendarDate),
	'/weight-service/weight/range/{startDate}/{endDate}': () => ({ dailyWeightSummaries: [] }),
	'/goal-service/goal/user/effective/weightgoal/{startDate}/{endDate}': () => ({ userGoals: [] }),
	'/fitnessage-service/fitnessage/v2/{calendarDate}': () => ({})
};

const ROUTES: Record<Scenario, Record<string, Handler>> = {
	default: DEFAULT_ROUTES,
	empty: EMPTY_ROUTES
};

function compile(routes: Record<string, Handler>) {
	return Object.entries(routes).map(([path, handler]) => ({
		pattern: new RegExp(`^${path.replaceAll(/\{(\w+)\}/g, '(?<$1>[^/]+)')}$`),
		handler
	}));
}

/** Starts the fake Garmin API on a free local port and resolves to its base URL. */
export async function startFakeGarmin(scenario: Scenario): Promise<string> {
	const routes = compile(ROUTES[scenario]);

	const server = createServer((request, response) => {
		const { pathname, searchParams } = new URL(request.url ?? '/', 'http://localhost');
		if (request.method === 'POST' && pathname === TOKEN_PATH) {
			response.end('fake-token');
			return;
		}

		for (const { pattern, handler } of request.method === 'GET' ? routes : []) {
			const match = pattern.exec(pathname);
			if (!match) continue;

			const body = handler({ ...Object.fromEntries(searchParams), ...match.groups });
			response.setHeader('Content-Type', 'application/json');
			response.end(JSON.stringify(body));
			return;
		}

		const message = `No fake data for ${request.method} ${pathname}. Add it to scripts/fake-garmin/server.ts.`;
		console.error(message);
		response.statusCode = 501;
		response.end(JSON.stringify({ message }));
	});

	await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
	return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
}
