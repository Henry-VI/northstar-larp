import { HACKATIME_CLIENT_SECRET } from "$app/env/private"
import type { PageServerLoad } from './$types';
import { db } from '#lib/server/db/index.js';
import { users } from '#lib/server/db/schema.js';

async function doesUserExist(email: string) {
    const result = await db.select({
        db_email: users.email
    })
    .from(users)
    //const db_other_email = result[1];
    for (let i = 0; i < result.length; i++) {
        if (result[i].db_email == email) {
            return true;
        }
    }
    return false;
}

async function createUser(name: string, email: string, hours: string) {
    console.log(name)
    console.log(email)
    console.log(hours)
    const [result] = await db
    .insert(users)
    .values({
        name: name ?? "",
        email: email ?? "",
        hrs: hours ?? "0",
        friends: ""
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
        redirect_uri: "http://localhost:5173/login/auth",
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
    const userData = await userInfo.json()
    const hoursData = await hoursInfo.json()
    //console.log(userData.identity.first_name)
    console.log(userData)
    console.log(hoursData)
    if (await !doesUserExist(userData.emails[0])) {
        createUser(userData.github_username, userData.emails[0], String((hoursData.total_seconds/60/60).toFixed(2)))
    }

    return {
        response: response_data
    };
}