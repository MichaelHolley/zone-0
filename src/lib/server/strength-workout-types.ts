import { error } from '@sveltejs/kit';
import { sportOf, type Activity } from './garmin/data.js';
import { database } from './garmin/db.js';

export function getStrengthWorkoutTypes() {
	return database()
		.prepare('SELECT id, name FROM strength_workout_types ORDER BY name COLLATE NOCASE')
		.all()
		.map((row) => ({ id: Number(row.id), name: String(row.name) }));
}

export function getStrengthSessionTypes() {
	return new Map(
		database()
			.prepare('SELECT activityId, workoutTypeId FROM strength_session_types')
			.all()
			.map((row) => [Number(row.activityId), Number(row.workoutTypeId)])
	);
}

export function saveStrengthWorkoutType(activityId: number, workoutType: number | string | null) {
	const db = database();
	const row = db.prepare('SELECT json FROM activities WHERE activityId = ?').get(activityId);
	if (!row || sportOf(JSON.parse(String(row.json)) as Activity) !== 'strength') {
		error(404, 'Strength session not found');
	}

	if (workoutType === null) {
		db.prepare('DELETE FROM strength_session_types WHERE activityId = ?').run(activityId);
		return;
	}

	db.exec('BEGIN');
	try {
		let typeId: number;
		if (typeof workoutType === 'string') {
			const nameKey = workoutType.normalize('NFKC').toLowerCase();
			db.prepare(
				'INSERT INTO strength_workout_types (name, nameKey) VALUES (?, ?) ON CONFLICT (nameKey) DO NOTHING'
			).run(workoutType, nameKey);
			const type = db
				.prepare('SELECT id FROM strength_workout_types WHERE nameKey = ?')
				.get(nameKey)!;
			typeId = Number(type.id);
		} else {
			const type = db
				.prepare('SELECT id FROM strength_workout_types WHERE id = ?')
				.get(workoutType);
			if (!type) error(400, 'Workout type not found');
			typeId = Number(type.id);
		}

		db.prepare(
			'INSERT INTO strength_session_types (activityId, workoutTypeId) VALUES (?, ?) ON CONFLICT (activityId) DO UPDATE SET workoutTypeId = excluded.workoutTypeId'
		).run(activityId, typeId);
		db.exec('COMMIT');
	} catch (cause) {
		db.exec('ROLLBACK');
		throw cause;
	}
}
