<script lang="ts">
    import { onMount } from "svelte";
    import type { PageData } from "./$types";

    let data: PageData = $props();
    /*let hasName = true
    onMount(() => {
        if (!data.hasName) {
            hasName = false
        }
    })*/
</script>

<div class="bg-mist-950 text-fuchsia-50 min-h-screen w-full inline-block">
    <div class="{data.hasName ? 'hidden' : 'block'} w-full text-center mt-[30vh]">
        <div class="font-bold text-8xl mb-5">Hold on!</div>
        <form method="POST">
            <label
                for="name"
                class="bg-mist-800 mx-auto p-4 rounded-xl w-1/4 block"
            >
                Your Hackatime account does not have a GitHub username
                associated with it, so you'll have to create a new username.
            </label>
            <input
                type="text"
                id="name"
                name="name"
                class="bg-mist-800 focus:outline-none p-4 m-0 rounded-xl"
                placeholder="Enter a username here..."
                maxlength="39"
            />
            <button type="submit" class="bg-mist-800 p-4 rounded-xl inline-block hover:cursor-pointer group hover:bg-mist-900 transition-all duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="w-6 fill-white group-hover:fill-sky-400 transition-all duration-200">
                    <!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path
                    fill="inherit"
                        d="M568.4 37.7C578.2 34.2 589 36.7 596.4 44C603.8 51.3 606.2 62.2 602.7 72L424.7 568.9C419.7 582.8 406.6 592 391.9 592C377.7 592 364.9 583.4 359.6 570.3L295.4 412.3C290.9 401.3 292.9 388.7 300.6 379.7L395.1 267.3C400.2 261.2 399.8 252.3 394.2 246.7C388.6 241.1 379.6 240.7 373.6 245.8L261.2 340.1C252.1 347.7 239.6 349.7 228.6 345.3L70.1 280.8C57 275.5 48.4 262.7 48.4 248.5C48.4 233.8 57.6 220.7 71.5 215.7L568.4 37.7z"
                    />
                </svg>
            </button>
        </form>
    </div>
</div>
