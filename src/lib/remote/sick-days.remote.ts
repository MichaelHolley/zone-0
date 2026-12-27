import { command, query } from '$app/server';
import { error } from '@sveltejs/kit';
import { utcDate } from '#lib/format.js';
import { addDays, type IsoDate } from '#lib/server/garmin/dates.js';
import { getToday } from '#lib/server/garmin/settings.js';
import { getStoredSickDays, groupSicknesses, saveSickDay } from '#lib/server/sick-days.js';

function isIsoDate(value: unknown): value is IsoDate {
	if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
	return !Number.isNaN(utcDate(value).getTime()) && addDays(value, 0) === value;
}

export const getSickDays = query(async () => {
	const { today } = await getToday();
	const start = addDays(today, -364);
	const days = getStoredSickDays();

	return {
		days,
		lastYear: {
			sickDays: days.filter((day) => day >= start).length,
			sicknesses: groupSicknesses(days)
				.filter((sickness) => sickness.end >= start)
				.toReversed()
		}
	};
});

export const setSickDay = command('unchecked', async (input: { date: IsoDate; sick: boolean }) => {
	if (!isIsoDate(input?.date) || typeof input.sick !== 'boolean') error(400, 'Invalid sick day');

	const { today } = await getToday();
	if (input.date > today) error(400, 'Sick days cannot be in the future');

	saveSickDay(input.date, input.sick);
	await getSickDays().refresh();
});
