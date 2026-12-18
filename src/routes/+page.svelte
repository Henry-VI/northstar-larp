<script>
    import bg from "#lib/assets/sam-ferrara-1527pjeb6jg-unsplash.jpg";
</script>
<!-- Made by chase (GGX404) with HATE -->
<div class="bg-gray-800 min-h-screen xl:h-screen text-white">
    <div class="mx-auto min-h-screen relative flex flex-col h-full bg-black p-10 items-center">
    <div class="flex flex-row ml-auto gap-10 mr-auto mt-20 flex-wrap">
        <div class="relative flex flex-col text-center">
            <div class="tilt-card p-10 transform-3d"><h1 class="origin-center tilt-card-content text-8xl text-white transition-transform duration-300 ease-out"><span class="text-blue-400">Larp</span>atime</h1></div>
            <h2 class="text-xl text-blue-400 pb-5">Hackatime plugin for competition!</h2>
            
            <div class="text-white text-left text-2xl text-wrap max-w-[580px]">Compete with your friends to get the most hours in hackatime, create custom leagues, and a lot more!</div>
        <a href="https://hackatime.hackclub.com/oauth/authorize?client_id=O9UWO1H8cwLTQYz415i56rjlY2ZTw11brn0nTNDGAG0&amp;redirect_uri=https://larpatime.henryvaniersel.ca/login/auth&amp;response_type=code&amp;scope=profile+read">
        <button class="inline-flex items-center gap-1 py-5 px-10 bg-blue-500 hover:bg-blue-600 text-white transition-colors ease-in-out duration-300 rounded-2xl mt-5 cursor-pointer" id="login">
            <span class="pb-1">Log in with Hackatime</span>
            <svg class="w-8 h-8 text-white" aria-hidden="true" xmlns="http://w3.org" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M19 12H5m14 0-4 4m4-4-4-4"/>
            </svg>
        </button>
        </a>
        </div>
        <div class="min-w-112.5 flex-1 overflow-hidden rounded-lg border border-blue-400/30 bg-gray-900/60 shadow-lg h-min mt-15">
            <table class="text-left lg:min-w-150 max-sm:max-w-150 p-5 ">
				
				<thead class="divide-gray-900 text-blue-400 uppercase text-xs tracking-wider border-b border-blue-400/30">
				<tr>
					<th scope="col" class="px-6 py-4 whitespace-nowrap">Rank</th>
					<th scope="col" class="px-6 py-4 w-full">Name</th>
					<th scope="col" class="px-6 py-4 text-center whitespace-nowrap">
					Hours <br>(7 day total)
					</th>
					<th scope="col" class="px-6 py-4 whitespace-nowrap">Streak</th>
				</tr>
				</thead>
				<tbody class="divide-y divide-gray-800 text-sm text-fuchsia-50">
						<tr class="hover:bg-gray-800/50 transition-colors">
							<td class="pl-8 max-w-5 text-amber-300">1</td>
							<td
								class="px-6 py-4 font-medium flex gap-3 flex-col"
							>
								<span class="flex flex-row gap-3">
									<img
										src={bg}
										class="w-8 h-8 rounded-full object-cover"
                                        alt="profile"
									/>
									<span class="text-lg">Chase</span>
									<!-- Recording implementation (for later) -->
									<div class="flex-row gap-1 hidden"><div class="pt-1.25"><svg class="w-5 h-5 text-red-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
  									<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 6H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1Zm7 11-6-2V9l6-2v10Z"/>
									</svg></div><span class="pt-0.75 text-red-500">Making: (insert heartbeat thingy here)</span></div>

								</span>
								
								<div class="w-full rounded-full h-2 bg-gray-700">
									<!-- Progress fill color -->
									<div class="bg-blue-400 h-2 rounded-full" style="width: 100%"></div>
								</div>
							</td>
							<td
								class="px-6 py-4 text-right font-semibold text-green-400"
							>
								37 hrs
							</td>
							<!-- subtract one because I was being very stupid when I set up db and I don't want to touch it anymore -Henry -->
							<td class="pl-6 pb-4 pt-[31px] flex flex-row gap-1">
								<svg xmlns="http://www.w3.org/2000/svg" style="display:none">
									<symbol viewBox="0 0 24 24" fill="none" id="svgrepo-529592">
										<path d="M7.37087 7.99982C8.36197 6.47544 9.34354 4.90951 9.95605 3.37694C10.2157 2.72714 11.0161 2.42181 11.5727 2.84585C14.9439 5.41391 20 10.3781 20 15C20 16.1736 19.8008 17.1655 19.4698 17.9998M5.46561 10.9998C4.61333 12.4537 4 13.8131 4 15C4 18.1069 6.24558 20.3088 8.08142 21.3715C8.50204 21.615 8.91147 21.1071 8.69077 20.6741C8.20479 19.7206 7.73333 18.4893 7.73333 17.5C7.73333 16.1286 8.77825 15.0265 9.52461 14.3198C9.71604 14.1386 10.016 14.1414 10.182 14.3462C10.4901 14.7265 10.7982 15.2079 11.1063 15.5975C11.2872 15.8262 11.6241 15.806 11.7828 15.5614C12.7689 14.0418 12.9976 12.1029 13.0507 10.6537C13.0667 10.2163 13.5786 10.0014 13.8721 10.3261C15.1559 11.7465 16.8 14.0494 16.8 16C16.8 17.8159 15.7823 19.7462 14.9019 21.0115C14.6438 21.3823 14.9274 21.8853 15.3588 21.751C15.8734 21.5909 16.4265 21.3507 16.9653 21.0115" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
									</symbol>
									</svg>

									<!-- Visible Icon: Add width and height classes here -->
									<svg aria-hidden="true" class="w-5 h-5 text-orange-400">
									<use href="#svgrepo-529592" />
									</svg>
									<span class="text-md text-orange-400">7</span></td>
						</tr>
                        <tr class="hover:bg-gray-800/50 transition-colors">
                        <td class="pl-8 max-w-5 text-zinc-300">2</td>
							<td
								class="px-6 py-4 font-medium flex gap-3 flex-col"
							>
								<span class="flex flex-row gap-3">
									<img
										src={bg}
										class="w-8 h-8 rounded-full object-cover"
                                        alt="profile"
									/>
									<span class="text-lg">Henry</span>
									<!-- Recording implementation (for later) -->
									<div class="flex-row gap-1 hidden"><div class="pt-1.25"><svg class="w-5 h-5 text-red-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
  									<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 6H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1Zm7 11-6-2V9l6-2v10Z"/>
									</svg></div><span class="pt-0.75 text-red-500">Making: (insert heartbeat thingy here)</span></div>

								</span>
								
								<div class="w-full rounded-full h-2 bg-gray-700">
									<!-- Progress fill color -->
									<div class="bg-blue-400 h-2 rounded-full" style="width: 73%"></div>
								</div>
							</td>
							<td
								class="px-6 py-4 text-right font-semibold text-green-400"
							>
								27 hrs
							</td>
							<!-- subtract one because I was being very stupid when I set up db and I don't want to touch it anymore -Henry -->
							<td class="pl-6 pb-4 pt-[31px] flex flex-row gap-1">
								<svg xmlns="http://www.w3.org/2000/svg" style="display:none">
									<symbol viewBox="0 0 24 24" fill="none" id="svgrepo-529592">
										<path d="M7.37087 7.99982C8.36197 6.47544 9.34354 4.90951 9.95605 3.37694C10.2157 2.72714 11.0161 2.42181 11.5727 2.84585C14.9439 5.41391 20 10.3781 20 15C20 16.1736 19.8008 17.1655 19.4698 17.9998M5.46561 10.9998C4.61333 12.4537 4 13.8131 4 15C4 18.1069 6.24558 20.3088 8.08142 21.3715C8.50204 21.615 8.91147 21.1071 8.69077 20.6741C8.20479 19.7206 7.73333 18.4893 7.73333 17.5C7.73333 16.1286 8.77825 15.0265 9.52461 14.3198C9.71604 14.1386 10.016 14.1414 10.182 14.3462C10.4901 14.7265 10.7982 15.2079 11.1063 15.5975C11.2872 15.8262 11.6241 15.806 11.7828 15.5614C12.7689 14.0418 12.9976 12.1029 13.0507 10.6537C13.0667 10.2163 13.5786 10.0014 13.8721 10.3261C15.1559 11.7465 16.8 14.0494 16.8 16C16.8 17.8159 15.7823 19.7462 14.9019 21.0115C14.6438 21.3823 14.9274 21.8853 15.3588 21.751C15.8734 21.5909 16.4265 21.3507 16.9653 21.0115" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
									</symbol>
									</svg>

									<!-- Visible Icon: Add width and height classes here -->
									<svg aria-hidden="true" class="w-5 h-5 text-orange-400">
									<use href="#svgrepo-529592" />
									</svg>
									<span class="text-md text-orange-400">9</span></td>
                        </tr>
                        <tr class="hover:bg-gray-800/50 transition-colors">
                        <td class="pl-8 max-w-5 text-amber-800">3</td>
							<td
								class="px-6 py-4 font-medium flex gap-3 flex-col"
							>
								<span class="flex flex-row gap-3">
									<img
										src={bg}
										class="w-8 h-8 rounded-full object-cover"
                                        alt="profile"
									/>
									<span class="text-lg">Gavriil</span>
									<!-- Recording implementation (for later) -->
									<div class="flex-row gap-1 hidden"><div class="pt-1.25"><svg class="w-5 h-5 text-red-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
  									<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 6H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1Zm7 11-6-2V9l6-2v10Z"/>
									</svg></div><span class="pt-0.75 text-red-500">Making: (insert heartbeat thingy here)</span></div>

								</span>
								
								<div class="w-full rounded-full h-2 bg-gray-700">
									<!-- Progress fill color -->
									<div class="bg-blue-400 h-2 rounded-full" style="width: 48%"></div>
								</div>
							</td>
							<td
								class="px-6 py-4 text-right font-semibold text-green-400"
							>
								18 hrs
							</td>
							<!-- subtract one because I was being very stupid when I set up db and I don't want to touch it anymore -Henry -->
							<td class="pl-6 pb-4 pt-[31px] flex flex-row gap-1">
								<svg xmlns="http://www.w3.org/2000/svg" style="display:none">
									<symbol viewBox="0 0 24 24" fill="none" id="svgrepo-529592">
										<path d="M7.37087 7.99982C8.36197 6.47544 9.34354 4.90951 9.95605 3.37694C10.2157 2.72714 11.0161 2.42181 11.5727 2.84585C14.9439 5.41391 20 10.3781 20 15C20 16.1736 19.8008 17.1655 19.4698 17.9998M5.46561 10.9998C4.61333 12.4537 4 13.8131 4 15C4 18.1069 6.24558 20.3088 8.08142 21.3715C8.50204 21.615 8.91147 21.1071 8.69077 20.6741C8.20479 19.7206 7.73333 18.4893 7.73333 17.5C7.73333 16.1286 8.77825 15.0265 9.52461 14.3198C9.71604 14.1386 10.016 14.1414 10.182 14.3462C10.4901 14.7265 10.7982 15.2079 11.1063 15.5975C11.2872 15.8262 11.6241 15.806 11.7828 15.5614C12.7689 14.0418 12.9976 12.1029 13.0507 10.6537C13.0667 10.2163 13.5786 10.0014 13.8721 10.3261C15.1559 11.7465 16.8 14.0494 16.8 16C16.8 17.8159 15.7823 19.7462 14.9019 21.0115C14.6438 21.3823 14.9274 21.8853 15.3588 21.751C15.8734 21.5909 16.4265 21.3507 16.9653 21.0115" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
									</symbol>
									</svg>

									<!-- Visible Icon: Add width and height classes here -->
									<svg aria-hidden="true" class="w-5 h-5 text-gray-500">
									<use href="#svgrepo-529592" />
									</svg>
									<span class="text-md text-gray-500">0</span></td>
                        </tr>
				</tbody>
			</table></div>   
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
    <hr class="border-blue-400/60 w-[50%] border-t-2 my-10">
    <div class="flex flex-row gap-20 text-gray-500/90"><div>1. Connect your <span class="text-blue-400">hackatime</span></div><div>2. <span class="text-blue-400">Join</span> a league or create your own</div><div>3. <span class="text-blue-400">Compete</span> with your friends!</div></div>
</div>
</div>