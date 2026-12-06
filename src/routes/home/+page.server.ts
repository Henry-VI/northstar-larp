import { like, eq } from 'drizzle-orm';
import type { Actions, PageServerLoad } from './$types';
import { users } from '#lib/server/db/schema.js';
import { db } from '#lib/server/db/index.js';
import { fail } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ url, cookies }) => {
	if (cookies.get("hackatime_token")) {
		const userInfo = await fetch("https://hackatime.hackclub.com/api/v1/authenticated/me", {
			method: "GET",
			headers: {
				"Authorization": "Bearer " + cookies.get("hackatime_token")
			}
		})
		const hoursInfo = await fetch("https://hackatime.hackclub.com/api/v1/authenticated/hours", {
			method: "GET",
			headers: {
				"Authorization": "Bearer " + cookies.get("hackatime_token")
			}
		})
		const userData = await userInfo.json()
		const hoursData = await hoursInfo.json()

		// update data
		await db.update(users).set({ hrs: String((hoursData.total_seconds / 60 / 60).toFixed(2)) }).where(eq(users.email, userData.emails[0]))
	}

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
		const targetEmail = String(formData.get('userEmail') ?? '').trim().toLowerCase();
		const newEmail = String(formData.get('name') ?? '').trim().toLowerCase();

		if (!targetEmail || !targetEmail.includes('@')) {
			return fail(400, {
				userEmail: targetEmail,
				friendEmail: newEmail,
				error: 'Enter a valid user email.'
			});
		}

		if (!newEmail || !newEmail.includes('@')) {
			return fail(400, {
				userEmail: targetEmail,
				friendEmail: newEmail,
				error: 'Enter a valid friend email address.'
			});
		}

		try {
			const existing = await db
				.select({ email: users.email, friends: users.friends })
				.from(users)
				.where(eq(users.email, targetEmail))
				.limit(1);

			if (existing.length === 0) {
				return fail(404, {
					userEmail: targetEmail,
					friendEmail: newEmail,
					error: 'User not found for that email.'
				});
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
				.where(eq(users.email, targetEmail));

			return {
				success: true,
				userEmail: targetEmail,
				friendEmail: newEmail,
				friends: updatedFriends
			};
		} catch (err) {
			console.error('DB UPDATE FRIENDS ERROR:', err);
			return fail(500, {
				userEmail: targetEmail,
				friendEmail: newEmail,
				error: err instanceof Error ? err.message : 'Failed to update friend list.'
			});
		}
	}
};