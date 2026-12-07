<<<<<<< HEAD
<script>

</script>
=======
<script lang="ts">
    import type { PageData } from "./$types";
>>>>>>> 852abd65c5d12d91a3e9d95b7bfc3a94984a4b2f

    let data: PageData = $props();
</script>
<!-- Made by chase (GGX404) with HATE -->
<div class="bg-gray-800 h-screen">
    <div class="mx-auto overflow-hidden relative flex flex-col h-full bg-black">
        <div class="p-24 relative flex flex-col items-center text-center">
            <div class="tilt-card p-10 transform-3d"><h1 class="origin-center tilt-card-content text-8xl text-white transition-transform duration-300 ease-out"><span class="text-blue-400">Larp</span>atime</h1></div>
            <h2 class="text-xl text-white">The easiest way to flex on your friends about how much you code!</h2>
            <a href="https://hackatime.hackclub.com/oauth/authorize?client_id=O9UWO1H8cwLTQYz415i56rjlY2ZTw11brn0nTNDGAG0&amp;redirect_uri=http://localhost:5173/login/auth&amp;response_type=code&amp;scope=profile+read">
            <button class="pt-5 pb-5 pr-10 pl-10 bg-blue-500 hover:bg-blue-600 text-white  transition-colors ease-in-out duration-300 rounded-2xl m-5 cursor-pointer" id="login">{ (!data.tokenDoesExist) ? "Log in with Hackatime" : "Open Larpatime" }</button>
            </a>
            <div class="w-fit flex flex-wrap gap-5 items-stretch flex-row ml-auto mr-auto">
            <div class="bg-white dark:bg-gray-800 rounded-lg px-6 py-8 shadow-xl ring-gray-900/5 max-w-75 pt-3">
                <h3 class="text-gray-900 dark:text-white mt-5 font-medium tracking-tight text-2xl">Compete with friends</h3>
                <p class="text-gray-500 dark:text-gray-400 mt-2 text-sm text-wrap">
                Beat your friends by doing the thing you do every day: <span class="text-xl text-blue-500">coding!</span> <br> What better way to flex then showing that you spend 5 hours making a project in vscode?
                </p>
            </div>
            <div class="bg-white dark:bg-gray-800 rounded-lg px-6 py-8 ring shadow-xl ring-gray-900/5  max-w-75 pt-3">
                <h3 class="text-gray-900 dark:text-white mt-5 font-medium tracking-tight text-2xl ">See cool metrics!</h3>
                <p class="text-gray-500 dark:text-gray-400 mt-2 text-sm ">
                You (maybe) can see what your friends are coding on, how long they have spent, and what they are working on right now!
                </p>
            </div>
            
        </div>
        <script>
        // tilting logo
        const card = document.querySelector('.tilt-card');
        const content = document.querySelector('.tilt-card-content');

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const percentX = (x - centerX) / centerX;
            const percentY = -((y - centerY) / centerY);
            card.style.transition = 'none';
            card.style.transform = `perspective(1000px) rotateY(${percentX * 10}deg) rotateX(${percentY * 10}deg)`;
            content.style.transform = `translateZ(50px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
            card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)';
            content.style.transform = 'translateZ(0px)';
        });
        function getCookie(name) {
            const cookie = document.cookie.match(new RegExp('(^|;\\s*)(' + name + ')=([^;]*)'));
            return cookie ? decodeURIComponent(match[3]) : null;

        }
        // get cookies
        const load: PageLoad = async ({ url }) => {
            
        }
        document.addEventListener("DOMContentLoaded", () => {
            const button = document.getElementById("login");

            const cookie_value = getCookie("hackatime_token");
            let text_value = "Log in with Hackatime";
            let redirect_link = "/login";
            if (cookie_value && cookie_value.trim() !== "") {
                text_value = "Open Larpatime";
                redirect_link = "/home";
            }
            button.textContent = text_value;
            button.addEventListener("click", () => {
                window.location.href = redirectUrl;
            });
        })
    </script>

</div>
</div>
</div>