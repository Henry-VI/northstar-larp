import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	DATABASE_URL: { description: 'The database connection string.' },
	CLIENT_SECRET: { description: 'Hack club auth client secret.' }
});
