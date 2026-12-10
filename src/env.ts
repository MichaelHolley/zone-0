import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	GARMIN_API_KEY: {
		description: 'Garmin Connect Personal API key, exchanged for short-lived access tokens',
		schema: (value) => value?.trim() || undefined
	},
	AUTH_PASSWORD: {
		description: 'Shared password for signing in to the dashboard; changing it signs everyone out',
		schema: (value) => {
			if (!value) throw new Error('AUTH_PASSWORD must be set');
			return value;
		}
	},
	DATA_DIR: {
		description: 'Directory for the local SQLite store of synced Garmin data',
		schema: (value) => value?.trim() || 'data'
	}
});
