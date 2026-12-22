import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { parseArgs } from 'node:util';
import { createServer } from 'vite';
import { SCENARIOS, startFakeGarmin } from './fake-garmin/server.ts';

const PASSWORD = 'fake';

const { values } = parseArgs({
	options: {
		scenario: { type: 'string', default: 'default' },
		port: { type: 'string' }
	}
});

const scenario = SCENARIOS.find((name) => name === values.scenario);
if (!scenario) {
	console.error(`Unknown scenario "${values.scenario}". Use one of: ${SCENARIOS.join(', ')}.`);
	process.exit(1);
}

const dataDir = join('data', 'fake', scenario);
const databasePath = join(dataDir, 'zone-0.db');

/** Forces a full sync, so changed fake data shows up while saved workout types are kept. */
if (existsSync(databasePath)) {
	const db = new DatabaseSync(databasePath);
	db.exec('DELETE FROM sync_state');
	db.close();
}

// Process variables take precedence over `.env`, which keeps the real key and store out of reach.
Object.assign(process.env, {
	GARMIN_BASE_URL: await startFakeGarmin(scenario),
	GARMIN_API_KEY: 'fake',
	AUTH_PASSWORD: PASSWORD,
	DATA_DIR: dataDir
});

const server = await createServer({
	server: { port: values.port ? Number(values.port) : undefined }
});
await server.listen();

console.log(`\n  Fake Garmin data, scenario "${scenario}". Sign in with password "${PASSWORD}".\n`);
server.printUrls();
