import { createHmac, timingSafeEqual } from 'node:crypto';
import { AUTH_PASSWORD } from '$app/env/private';

export const AUTH_COOKIE = 'zone0_token';
export const TOKEN_MAX_AGE = 60 * 60 * 24 * 30;

/** Creates an HMAC signature keyed with the password, so changing it revokes every issued token. */
function sign(value: string) {
	return createHmac('sha256', AUTH_PASSWORD).update(value).digest('base64url');
}

/** Compares two strings in constant time to avoid leaking matches through timing. */
function safeEqual(a: string, b: string) {
	const left = Buffer.from(a);
	const right = Buffer.from(b);

	return left.length === right.length && timingSafeEqual(left, right);
}

/** Checks a submitted password against `AUTH_PASSWORD`. */
export function checkPassword(password: string) {
	return safeEqual(sign(`password:${password}`), sign(`password:${AUTH_PASSWORD}`));
}

/** Issues a token in the form `<expiresAt>.<signature>`, valid for 30 days. */
export function createToken() {
	const expiresAt = Math.floor(Date.now() / 1000) + TOKEN_MAX_AGE;

	return `${expiresAt}.${sign(`token:${expiresAt}`)}`;
}

/** Returns whether the token is unexpired and carries a valid signature. */
export function verifyToken(token: string | undefined) {
	const [expiresAt, signature] = token?.split('.') ?? [];
	if (!expiresAt || !signature) return false;

	return Number(expiresAt) > Date.now() / 1000 && safeEqual(signature, sign(`token:${expiresAt}`));
}
