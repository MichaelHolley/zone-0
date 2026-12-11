import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { AUTH_COOKIE, verifyToken } from '#lib/server/auth.js';

const LOGIN_PATH = '/login';
const PUBLIC_PATHS = new Set(['/food']);

export const handle: Handle = async ({ event, resolve }) => {
	if (PUBLIC_PATHS.has(event.url.pathname) && !event.isRemoteRequest) return resolve(event);

	const bearer = event.request.headers.get('authorization')?.match(/^Bearer (.+)$/i)?.[1];
	const authenticated = verifyToken(bearer ?? event.cookies.get(AUTH_COOKIE));
	const onLogin = event.url.pathname === LOGIN_PATH && !event.isRemoteRequest;

	if (authenticated && onLogin) redirect(303, '/');
	if (authenticated || onLogin) return resolve(event);

	// A redirect thrown here isn't followed by remote function clients, so `hooks.client.ts` handles the 401
	if (event.isRemoteRequest) return new Response('Unauthorized', { status: 401 });
	redirect(303, LOGIN_PATH);
};
