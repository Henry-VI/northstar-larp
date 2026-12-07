import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ cookies }) => {
    return {
        tokenDoesExist: cookies.get("hackclub_token")
    }
}