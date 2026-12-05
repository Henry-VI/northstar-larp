// authentication handling
// - Henry

import { CLIENT_SECRET } from "$app/env/private"
import type { PageServerLoad } from './$types';

console.log("hii")
let code_value;
console.log("hi")
export const load: PageServerLoad = async ({ url }) => {
    code_value = url.searchParams.get("code")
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
        }
    });
    console.log(response)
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
console.log(CLIENT_SECRET)
console.log("hi again")
//console.log(response)