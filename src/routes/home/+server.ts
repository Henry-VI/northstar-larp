import { json, type RequestHandler } from '@sveltejs/kit';
import { users } from '#lib/server/db/schema.ts';
import { db } from '#lib/server/db/index.ts';

export const GET: RequestHandler = async () => {
	try {
		const rows = await db.select().from(users);
		return json(rows);
	} catch (err) {
		console.error('GET /api/friends error:', err);
		return json({ error: 'Failed to load friends' }, { status: 500 });
	}
};