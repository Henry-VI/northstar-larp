import { HACKATIME_CLIENT_SECRET } from "$app/env/private"
import type { PageServerLoad } from './$types';
import { db } from '#lib/server/db/index.js';
import { users } from '#lib/server/db/schema.js';
import { eq } from "drizzle-orm";
import { redirect } from "@sveltejs/kit";
import type { Actions } from "./$types";

async function doesUserExist(email: string) {
    const result = await db.select()
        .from(users)
        .where(eq(users.email, email))
    console.log(email)
    console.log(result)
    console.log(result.length > 0)
    return result.length > 0;
}

async function createUser(name: string, email: string, hours: string, streak: number, token: string) {
    console.log(name)
    console.log(email)
    console.log(hours)
    const [result] = await db
        .insert(users)
        .values({
            name: name ?? "",
            email: email ?? "",
            hrs: hours ?? "0",
            friends: [],
            streak: streak ?? 0,
            requests: [],
            token: token ?? "",
            is_admin: false
        })
        .$returningId();

    return result;
}

export const load: PageServerLoad = async ({ url, cookies }) => {
    const code_value = url.searchParams.get("code")
    console.log(code_value)

    const response_object = {
        client_id: "O9UWO1H8cwLTQYz415i56rjlY2ZTw11brn0nTNDGAG0",
        client_secret: HACKATIME_CLIENT_SECRET,
        redirect_uri: "https://larpatime.henryvaniersel.ca/login/auth",
        code: code_value,
        grant_type: "authorization_code"
    }
    console.log(response_object)

    const response = await fetch("https://hackatime.hackclub.com/oauth/token", {
        method: "POST",
        body: JSON.stringify(response_object),
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        }
    });
    const response_data = await response.json();
    console.log(response_data)
    console.log(response.status)
    console.log(response_data.access_token)
    if (response_data.access_token) {
        cookies.set("hackatime_token", String(response_data.access_token), {
            maxAge: 504911232 // spooky magic number I pulled out of my ass
        })
    }
    console.log("wowza")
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
    const streakInfo = await fetch("https://hackatime.hackclub.com/api/v1/authenticated/streak", {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + cookies.get("hackatime_token")
        }
    })
    const userData = await userInfo.json()
    const hoursData = await hoursInfo.json()
    const streakData = await streakInfo.json()
    //console.log(userData.identity.first_name)
    console.log(userData)
    console.log(hoursData)
    console.log(streakData)

    if (!(await doesUserExist(userData.emails[0]))) { // bro I'm genuinely gonna kill EVERYONE what the fuck
        console.log("what the fuck????")
        // DEBUG REMOVE REMOVE REMOVE BEFORE COMMITTING
        //userData.github_username = ""
        // DEBUG REMOVE REMOVE REMOVE
        if (userData.github_username) {
            createUser(userData.github_username, userData.emails[0], String((hoursData.total_seconds / 60 / 60).toFixed(2)), streakData.streak_days, String(cookies.get("hackatime_token")))
        }
    }
    // DEBUG REMOVE REMOVE REMOVE BEFORE COMMITTING
    //userData.github_username = ""
    // DEBUG REMOVE REMOVE REMOVE
    if (userData.github_username || await doesUserExist(userData.emails[0])) {
        redirect(308, "/home")
    } else {
        return {
            hasName: false
        }
    }
}


// yeah I'm not finishing this shit right now lmao
export const actions: Actions = {
    default: async ({ cookies, request }) => {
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
        const streakInfo = await fetch("https://hackatime.hackclub.com/api/v1/authenticated/streak", {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + cookies.get("hackatime_token")
            }
        })
        const userData = await userInfo.json()
        const hoursData = await hoursInfo.json()
        const streakData = await streakInfo.json()
		const data = await request.formData();
        const name = data.get('name')
        if (/[a-zA-Z0-9._-]/gm.test(String(name)) && String(name).length < 40) { // hey hey hey what are you tryna pull????
            createUser(String(name), userData.emails[0], String((hoursData.total_seconds / 60 / 60).toFixed(2)), streakData.streak_days, String(cookies.get("hackatime_token")))
            redirect(308, "/home")
        }

    }
}