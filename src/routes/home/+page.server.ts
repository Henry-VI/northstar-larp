import { like, eq, sql } from 'drizzle-orm';
import type { Actions, PageServerLoad } from './$types';
import { users } from '#lib/server/db/schema.js';
import { db } from '#lib/server/db/index.js';
import { redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ url, cookies }) => {
    let warningHidden = 0
	if (cookies.get("warning")) {
		warningHidden = Number(cookies.get("warning"))
	}
	if (cookies.get("hackatime_token")) {
		//const tokens = await db.select({ token: users.token }).from(users);
		//tokens.forEach(async (token) => {
		const userInfo = await fetch("https://hackatime.hackclub.com/api/v1/authenticated/me", {
			method: "GET",
			headers: {
				//"Authorization": "Bearer " + token.token
				"Authorization": "Bearer " + cookies.get("hackatime_token")
			}
		})
		const hoursInfo = await fetch("https://hackatime.hackclub.com/api/v1/authenticated/hours", {
			method: "GET",
			headers: {
				//"Authorization": "Bearer " + token.token
				"Authorization": "Bearer " + cookies.get("hackatime_token")
			}
		})
		const streakInfo = await fetch("https://hackatime.hackclub.com/api/v1/authenticated/streak", {
			method: "GET",
			headers: {
				//"Authorization": "Bearer " + token.token
				"Authorization": "Bearer " + cookies.get("hackatime_token")
			}
		})
		const userData = await userInfo.json()
		const hoursData = await hoursInfo.json()
		const streakData = await streakInfo.json()

		// update data
		await db.update(users).set({ hrs: String((hoursData.total_seconds / 60 / 60).toFixed(2)) }).where(eq(users.email, userData.emails[0]))
		await db.update(users).set({ streak: streakData.streak_days }).where(eq(users.email, userData.emails[0]))
		//})
	} else {
		redirect(307, "/login")
	}

	const userInfo = await fetch("https://hackatime.hackclub.com/api/v1/authenticated/me", {
		method: "GET",
		headers: {
			//"Authorization": "Bearer " + token.token
			"Authorization": "Bearer " + cookies.get("hackatime_token")
		}
	})
	const userData = await userInfo.json()
	const requests = await db.select({ requests: users.requests }).from(users).where(eq(users.email, userData.emails[0]))


	const query = url.searchParams.get('q')?.trim() ?? '';

	const friends = await db.select({friends: users.friends}).from(users).where(eq(users.email, userData.emails[0]))

	try {
		const rows = query
			? await db
				.select()
				.from(users)
				.where(like(users.name, `%${query}%`))
			: await db.select().from(users);

		return {
			requests: requests,
			users: rows,
			friends: friends,
			query,
            userInfo: userData,
			warningHidden: warningHidden
		};
	} catch (err) {
		console.error('DB LOAD ERROR:', err);
		return {
			requests: [],
			users: [],
			friends: [],
			query,
            userInfo: "hi",
			warningHidden: warningHidden
		};
	}
};

export const actions: Actions = {
	addfriend: async ({ request, cookies }) => {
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
		await db.update(users).set({ requests: sql`JSON_ARRAY_APPEND(${users.requests}, '$', ${userData.emails[0]})` }).where(eq(users.email, friendEmail))

		return {
			success: true
		}
	},
	accept: async ({ url, cookies }) => {
		const userInfo = await fetch("https://hackatime.hackclub.com/api/v1/authenticated/me", {
			method: "GET",
			headers: {
				"Authorization": "Bearer " + cookies.get("hackatime_token")
			}
		})
		const userData = await userInfo.json()
		const request = url.searchParams.get('request')
		await db.update(users).set({ friends: sql`JSON_ARRAY_APPEND(${users.friends}, '$', ${request})` }).where(eq(users.email, userData.emails[0]))
		await db.update(users).set({ friends: sql`JSON_ARRAY_APPEND(${users.friends}, '$', ${userData.emails[0]})` }).where(eq(users.email, String(request)))
		// I HATE SQL I HATE SEQUEL I HATE SQL ADLHFKJFHWKKSDJHF
		await db.update(users).set({ requests: sql`JSON_REMOVE(${users.requests},JSON_UNQUOTE(JSON_SEARCH(${users.requests}, 'one', ${request})))`}).where(eq(users.email, userData.emails[0]))
	},

	deny: async ({ url, cookies }) => {
		const userInfo = await fetch("https://hackatime.hackclub.com/api/v1/authenticated/me", {
			method: "GET",
			headers: {
				"Authorization": "Bearer " + cookies.get("hackatime_token")
			}
		})
		const userData = await userInfo.json()
		const request = url.searchParams.get('request')
		// I HATE SQL I HATE SEQUEL I HATE SQL ADLHFKJFHWKKSDJHF
		await db.update(users).set({ requests: sql`JSON_REMOVE(${users.requests},JSON_UNQUOTE(JSON_SEARCH(${users.requests}, 'one', ${request})))`}).where(eq(users.email, userData.emails[0]))
	},

	remove: async ({ url, cookies }) => {
		const userInfo = await fetch("https://hackatime.hackclub.com/api/v1/authenticated/me", {
			method: "GET",
			headers: {
				"Authorization": "Bearer " + cookies.get("hackatime_token")
			}
		})
		const userData = await userInfo.json()
		const friend = url.searchParams.get('friend')
		// I HATE SQL I HATE SEQUEL I HATE SQL ADLHFKJFHWKKSDJHF
		await db.update(users).set({ friends: sql`JSON_REMOVE(${users.friends},JSON_UNQUOTE(JSON_SEARCH(${users.friends}, 'one', ${String(friend)})))`}).where(eq(users.email, userData.emails[0]))
		await db.update(users).set({ friends: sql`JSON_REMOVE(${users.friends},JSON_UNQUOTE(JSON_SEARCH(${users.friends}, 'one', ${userData.emails[0]})))`}).where(eq(users.email, String(friend)))
	},

	changename: async ({ cookies, request }) => {
		const userInfo = await fetch("https://hackatime.hackclub.com/api/v1/authenticated/me", {
			method: "GET",
			headers: {
				"Authorization": "Bearer " + cookies.get("hackatime_token")
			}
		})
		const userData = await userInfo.json()
		const data = await request.formData();
		const newName = data.get('name')
		//console.log(new_name)
		await db.update(users).set({ name: String(newName) }).where(eq(userData.emails[0], users.email))
	},

	hidewarning: async ({ cookies }) => {
		cookies.set("warning", String(1))
	}
	
}