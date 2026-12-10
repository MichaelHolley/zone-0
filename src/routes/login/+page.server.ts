import { fail, redirect } from '@sveltejs/kit';
import { AUTH_COOKIE, TOKEN_MAX_AGE, checkPassword, createToken } from '#lib/server/auth.js';
import type { Actions } from './$types';

export const actions = {
	default: async ({ request, cookies }) => {
		const password = (await request.formData()).get('password');
		if (typeof password !== 'string' || !checkPassword(password)) {
			return fail(401, { incorrect: true });
		}

		cookies.set(AUTH_COOKIE, createToken(), {
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			maxAge: TOKEN_MAX_AGE
		});
		redirect(303, '/');
	}
} satisfies Actions;
