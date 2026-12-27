import { addDays, type IsoDate } from './garmin/dates.js';
import { database } from './garmin/db.js';

export type Sickness = { start: IsoDate; end: IsoDate; days: number };

export function getStoredSickDays(): IsoDate[] {
	return database()
		.prepare('SELECT date FROM sick_days ORDER BY date')
		.all()
		.map((row) => String(row.date));
}

export function saveSickDay(date: IsoDate, sick: boolean) {
	database()
		.prepare(
			sick
				? 'INSERT INTO sick_days (date) VALUES (?) ON CONFLICT (date) DO NOTHING'
				: 'DELETE FROM sick_days WHERE date = ?'
		)
		.run(date);
}

export function groupSicknesses(sortedDays: IsoDate[]): Sickness[] {
	const sicknesses: Sickness[] = [];

	for (const day of sortedDays) {
		const current = sicknesses.at(-1);

		if (current && addDays(current.end, 1) === day) {
			current.end = day;
			current.days++;
		} else {
			sicknesses.push({ start: day, end: day, days: 1 });
		}
	}

	return sicknesses;
}
