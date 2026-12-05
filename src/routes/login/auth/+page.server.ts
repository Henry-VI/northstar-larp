// authentication handling
// - Henry

import { CLIENT_SECRET } from "$app/env/private"
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url, cookies }) => {
    console.log("FROGS ARE NEAT AND COOL AND AWESOME AND IF THIS DOESN'T RUN I'M GONNA BE ~~SAD~~ OKAY")
    const code_value = url.searchParams.get("code")
    console.log(code_value)

    const response_object = {
        client_id: "d216f37ef55317cb395926db31f15e68",
        client_secret: CLIENT_SECRET,
        redirect_uri: "http://localhost:5173/login/auth",
        code: code_value,
        grant_type: "authorization_code"
    }
    console.log(response_object)

    const response = await fetch("https://auth.hackclub.com/oauth/token", {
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
    cookies.set("token", String(response_data.access_token), {
        maxAge: 15775866 // spooky magic number I pulled out of my ass
    })

    return {
        response: response_data
    };
}

/*
{
    "client_id": "d216f37ef55317cb395926db31f15e68",
    "client_secret": "96fc2d2ff7f7d7f11f8f3678c06491b42a0d1138c2dc533c705b33f4e0757abc",
    "redirect_uri": "http://localhost:5173/login/auth",
    "code": "jfk-KAcbnpYs36ZdnGs79BCLJZos2IqCj8R4Z_ODJj4",
    "grant_type": "authorization_code"
}
*/

/*
{
  client_id: 'd216f37ef55317cb395926db31f15e68',
  client_secret: '96fc2d2ff7f7d7f11f8f3678c06491b42a0d1138c2dc533c705b33f4e0757abc',
  redirect_uri: 'http://localhost:5173/login/auth',
  code: '8oBd7Pqzes2i4WP_vadOcRDdZ2NRnHcfXeLaLpg4-pw',
  grant_type: 'authorization_code'
}
*/
//console.log(CLIENT_SECRET)
//console.log("hi again")
//console.log(response)