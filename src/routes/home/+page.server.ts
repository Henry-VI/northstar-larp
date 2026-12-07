import { like, eq, sql } from 'drizzle-orm';
import type { Actions, PageServerLoad } from './$types';
import { users } from '#lib/server/db/schema.js';
import { db } from '#lib/server/db/index.js';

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
	default: async ({ request, cookies }) => {
		const userInfo = await fetch("https://hackatime.hackclub.com/api/v1/authenticated/me", {
			method: "GET",
			headers: {
				"Authorization": "Bearer " + cookies.get("hackatime_token")
			}
		})
		const userData = await userInfo.json()
		const formData = await request.formData();
		const friendEmail = String(formData.get('friendEmail') ?? '').trim().toLowerCase();
		//await db.update(users).set({friends: sql`JSON_ARRAY_APPEND(${users.friends}, '$', ${friendEmail})`}).where(eq(users.email, userData.emails[0]))
		/*const output = await db.select({friends: users.friends}).from(users)
		for (let i = 0; i<output.length; i++) {
			console.log(output[i].friends)
		}*/
		await db.update(users).set({requests: sql`JSON_ARRAY_APPEND(${users.requests}, '$', ${userData.emails[0]})`}).where(eq(users.email, friendEmail))

		return {
			success: true
		}
	}
}