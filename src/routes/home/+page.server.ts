import { like, eq } from 'drizzle-orm';
import type { Actions, PageServerLoad } from './$types';
import { users } from '#lib/server/db/schema.js';
import { db } from '#lib/server/db/index.js';
import { fail } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ url }) => {
	const query = url.searchParams.get('q')?.trim() ?? '';

	try {
		const rows = query
			? await db
					.select()
					.from(users)
					.where(like(users.friends, `%${query}%`))
			: await db.select().from(users);

		return {
			users: rows,
			query
		};
	} catch (err) {
		console.error('DB LOAD ERROR:', err);
		return {
			users: [],
			query
		};
	}
};

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();
		const rawId = String(formData.get('userId') ?? '').trim();
		const newEmail = String(formData.get('friendEmail') ?? '').trim().toLowerCase();

		if (!rawId) {
			return fail(400, { friendEmail: newEmail, error: 'Select a user first.' });
		}

		if (!newEmail || !newEmail.includes('@')) {
			return fail(400, { friendEmail: newEmail, error: 'Enter a valid email address.' });
		}

		const userId = /^\d+$/.test(rawId) ? Number(rawId) : rawId;

		try {
			const existing = await db
				.select({ id: users.id, friends: users.friends })
				.from(users)
				.where(eq(users.id, userId as never))
				.limit(1);

			if (existing.length === 0) {
				return fail(404, { friendEmail: newEmail, error: 'User not found.' });
			}

			const currentList = (existing[0].friends ?? '')
				.split(',')
				.map((item) => item.trim())
				.filter(Boolean);

			const alreadyExists = currentList.some((item) => item.toLowerCase() === newEmail);
			const updatedList = alreadyExists ? currentList : [...currentList, newEmail];
			const updatedFriends = updatedList.join(', ');

			await db
				.update(users)
				.set({ friends: updatedFriends })
				.where(eq(users.id, userId as never));

			return {
				success: true,
				friendEmail: newEmail,
				updatedUserId: rawId,
				friends: updatedFriends
			};
		} catch (err) {
			console.error('DB UPDATE FRIENDS ERROR:', err);
			return fail(500, {
				friendEmail: newEmail,
				error: err instanceof Error ? err.message : 'Failed to update friend list.'
			});
		}
	}
};