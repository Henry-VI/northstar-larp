<script lang="ts">
	import Chart from "chart.js/auto";
	import type { ActionData, PageData } from "./$types";
	import bg from "#lib/assets/sam-ferrara-1527pjeb6jg-unsplash.jpg";
	import pfp from "#lib/assets/pfp.svg";
	interface FriendRow {
		id: string | number;
		name: string;
		email: string;
		hrs: string | number;
		friends: string[] | null;
		streak: number;
		rank?: number;
		recordingNow?: boolean; // for future implementation
	}
	let { data, form }: { data: PageData; form: ActionData } = $props();
	let displayFriendRequests = false;
	let showAddFriend = $state(false);
	let tab = $state(0);
	let showUserInfo = $state(false);
	let myFriendsList: any[] = [];
	for (let i = 0; i < data.users.length; i++) {
		if (data.friends[0].friends.includes(data.users.at(i)?.email ?? "")) {
			myFriendsList.push(data.users.at(i));
		}
		if (data.users.at(i)?.email == data.userInfo.emails[0]) {
			myFriendsList.push(data.users.at(i));
		}
	}
	let usersList = $derived(
		((myFriendsList ?? []) as FriendRow[])
			.toSorted((a, b) => Number(b.hrs) - Number(a.hrs))
			.map((user, index) => ({
				...user,
				recordingNow: false,
				rank: index + 1,
			})),
	);
	const highest_hrs = $derived(
		usersList.length > 0 ? Number(String(usersList[0].hrs), 10) : 0,
	);

	// svelte-ignore non_reactive_update
	let you:
		| {
				id: number;
				name: string;
				email: string;
				hrs: string;
				friends: string[];
				streak: number;
				requests: string[];
				token: string;
				is_admin: boolean;
		  }
		| undefined;
	for (let i = 0; i < data.users.length; i++) {
		if (data.users.at(i)?.email == data.userInfo.emails[0]) {
			you = data.users.at(i);
		}
	}
	const hours_tailing = $derived(
		usersList.length > 0 && highest_hrs != parseInt(String(you?.hrs))
			? Math.round((highest_hrs - Number(String(you?.hrs))) * 100) / 100
			: 0,
	);
	let canvasEl: HTMLCanvasElement;
	// get user's name
	$effect(() => {
		if (!canvasEl) return;

		const hrs_stats = usersList.map((u) => Number(u.hrs) || 0);
		const chart = new Chart(canvasEl, {
			type: "bar",
			data: {
				labels:
					hrs_stats.length > 0
						? usersList.map((u) => u.name)
						: [
								"Red",
								"Blue",
								"Yellow",
								"Green",
								"Purple",
								"Orange",
							],
				datasets: [
					{
						label: "Hours",
						data:
							hrs_stats.length > 0
								? [...$state.snapshot(hrs_stats)]
								: [12, 19, 3, 5, 2, 3],
						borderWidth: 1,
					},
				],
			},
			options: {
				scales: {
					y: {
						beginAtZero: true,
					},
				},
			},
		});

		return () => chart.destroy();
	});
</script>

{#if data.warningHidden == 0}
	<div
		class="bg-black/50 min-h-screen text-fuchsia-50 absolute top-0 left-0 min-w-screen flex items-center"
	>
		<div
			class="mx-auto bg-mist-950 border-blue-400 border rounded-2xl p-4 w-1/3 text-center"
		>
			<h1 class="font-bold text-3xl mb-4">⚠️ WARNING ⚠️</h1>
			<div>
				This website is currently <em class="font-bold">in beta!</em>
				Here be dragons. If you find any issues, please report them in
				the
				<a
					href="https://hackclub.enterprise.slack.com/archives/C0CQW6BJVFS"
					class="text-blue-400 underline"
				>
					#larpatime
				</a> slack channel.
			</div>
			<form method="POST">
				<button
					formaction="?/hidewarning"
					type="submit"
					class="hover:cursor-pointer border-2 border-blue-400 p-2 mt-2 rounded-xl text-xs uppercase font-bold text-blue-400"
				>
					Understood.
				</button>
			</form>
		</div>
	</div>
{/if}

<div class="bg-mist-950 min-h-screen text-fuchsia-50">
	<!-- chase I'm not even trying go have fun fixing this later lmao, -->

	<!-- Top banner: Logo, Friends, and Profile link.-->
	<div
		class="w-screen h-10 p-2.5 pb-7.5 pt-7.5 bg-mist-950 flex flex-row justify-between items-center"
	>
		<p class="text-3xl pl-2.5 text-fuchsia-50 font-extrabold">
			<span class="text-blue-400">Larp</span>atime {@html you?.is_admin
				? "<span class='text-red-400 font-bold'>ADMIN</span>"
				: ""}
		</p>
		<!-- svelte-ignore a11y_consider_explicit_label -->
		<div class="flex items-center gap-5 pr-5">
			<button
				id="toggle-btn"
				type="button"
				onclick={() => {
					showAddFriend = !showAddFriend;
					showUserInfo = false;
				}}
				class="px-2 relative outline-sky-500 outline-2 text-sky-500 rounded-md flex flex-row cursor-pointer hover:outline-sky-700 hover:text-sky-700 group uppercase font-bold text-xs"
			>
				<!--<img
					src={addfriend}
					width="20"
					height="20"
					alt="add friend"
					class="pr-0.5 text-sky-500"
				/>-->
				{#if you?.requests?.length > 0}
					<span
						class="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-red-500"
					></span>
				{/if}
				<svg
					width="20px"
					height="20px"
					viewBox="0 0 64 64"
					xmlns="http://www.w3.org/2000/svg"
					stroke-width="5"
					stroke="currentColor"
					fill="none"
					class="text-sky-500 pr-0.5 mt-0.5 group-hover:text-sky-700"
				>
					<circle cx="29.22" cy="16.28" r="11.14" /><path
						d="M41.32,35.69c-2.69-1.95-8.34-3.25-12.1-3.25h0A22.55,22.55,0,0,0,6.67,55h29.9"
					/><circle cx="45.38" cy="46.92" r="11.94" /><line
						x1="45.98"
						y1="39.8"
						x2="45.98"
						y2="53.8"
					/><line x1="38.98" y1="46.8" x2="52.98" y2="46.8" />
				</svg>
				<!-- {@html (you?.requests.length > 0) ? "<span class='text-red-400 group-hover:text-red-800'>(!)</span>" : ""} -->
				<p class="mt-0.75">Friends</p>
			</button>
			<button
				type="button"
				onclick={() => {
					showUserInfo = !showUserInfo;
					showAddFriend = false;
				}}
			>
				<span
					style='mask-image: url("{pfp}");'
					class="inline-block w-6 h-6 bg-sky-50 hover:bg-sky-500 mask-no-repeat mask-center mask-contain hover:cursor-pointer"
				></span>
			</button>
		</div>
	</div>

	<hr class="border-blue-400 mx-3 mb-5" />
	<div class="w-full flex flex-row items-start px-10 pb-5">
		<h1 class="text-4xl text-blue-400">
			Hello, {you?.name}! You're
			{#if hours_tailing > 0}
				<span class="font-bold">
					{Math.floor(hours_tailing)}hrs {Math.round(
						(hours_tailing % 1) * 60,
					)}mins <span class="text-red-400">behind</span>
					{usersList[0].name}.
				</span>
			{:else}
				<span class="text-blue-200 font-bold">in the lead</span>!
			{/if}
		</h1>
	</div>
	<div class="ml-16">
		<button
			onclick={() => {location.reload()}}
			class="px-2 outline-sky-500 outline-2 text-sky-500 rounded-md cursor-pointer hover:outline-sky-700 hover:text-sky-700 uppercase font-bold text-xs p-1 mx-auto my-4 inline-block"
		>
			refresh page
		</button>
	</div>
	<div class="w-full px-6 pb-12 flex flex-col lg:flex-row items-start gap-8">
		<div
			class="w-screen flex {showAddFriend
				? 'opacity-100'
				: 'opacity-0 pointer-events-none'} flex-row-reverse justify-between absolute -left-2 xl:-left-4 top-18 transition-opacity duration-150"
		>
			<div
				class="px-3 py-2 bg-black rounded-md flex-col flex border-2 border-blue-400"
			>
				<!-- tabs -->
				<div
					class="w-full **:mx-auto flex mb-4 border-b border-neutral-800 **:transition-all"
				>
					<button onclick={() => (tab = 0)}>
						<div
							class="hover:border-b-2 hover:cursor-pointer {tab ==
							0
								? 'border-b-2 text-blue-400 border-b-blue-400'
								: 'text-neutral-400 border-b-neutral-400'} px-4"
						>
							Friend Requests
						</div>
					</button>
					<button onclick={() => (tab = 1)}>
						<div
							class="hover:border-b-2 hover:cursor-pointer {tab ==
							1
								? 'border-b-2 text-blue-400 border-b-blue-400'
								: 'text-neutral-400 border-b-neutral-400'} px-4"
						>
							Manage Friends
						</div>
					</button>
				</div>
				<div class={tab == 0 ? "block" : "hidden"}>
					<form method="POST" class="px-2" action="?/addfriend">
						<input
							id="friendEmail"
							name="friendEmail"
							value={form?.friendEmail ?? ""}
							placeholder="friend@example.com"
							required
							class="px-3 py-2 rounded bg-gray-900 text-white border border-gray-700 focus:outline-none"
						/>

						<button
							type="submit"
							class="b px-4 py-2 rounded-md text-blue-400 border-2 border-blue-400 cursor-pointer hover:bg-gray-900 uppercase text-md font-bold transition-colors ease-in-out duration-100"
						>
							Add Friend
						</button>
					</form>
					<hr class="border-blue-400 mt-4" />
					<h2 class="text-center text-lg pt-2 text-blue-400">
						Friend Requests:
					</h2>
					<div class="">
						<div
							class="w-full min-w-0 overflow-hidden rounded-lg border border-blue-400/30 bg-gray-900/60 shadow-lg"
						>
							<form method="POST">
								<table class="w-full">
									<tbody class="divide-grey-800 divide-y">
										{#each data.requests[0].requests as request}
											<tr>
												<td
													class="py-2 pl-2 overflow-x-hidden max-w-55"
												>
													{request}
												</td>
												<td>
													<button
														class="p-1.5 rounded-md text-blue-400 border-2 border-blue-400 cursor-pointer hover:bg-gray-900 uppercase text-xs font-bold transition-colors ease-in-out duration-100"
														formaction="?/accept&request={request}"
													>
														Accept
													</button>
												</td>
												<td>
													<button
														class="p-1.5 rounded-md text-blue-600 border-2 border-blue-600 cursor-pointer hover:bg-gray-900 uppercase text-xs font-bold transition-colors ease-in-out duration-100"
														formaction="?/deny&request={request}"
													>
														Deny
													</button>
												</td>
											</tr>
										{:else}
											<tr>
												<td
													colspan="4"
													class="px-6 py-8 text-center text-gray-500"
												>
													No friend requests.
												</td>
											</tr>
										{/each}
									</tbody>
								</table>
							</form>
						</div>
					</div>
				</div>
				<div class="{tab == 1 ? 'block' : 'hidden'} h-full">
					<h2 class="text-center text-lg text-blue-400">Friends</h2>
					<div
						class="w-full min-w-[366.967px] overflow-hidden rounded-lg border border-blue-400/30 bg-gray-900/60 shadow-lg"
					>
						<form method="POST">
							<table class="w-full">
								<tbody class="divide-grey-800 divide-y">
									<!-- Henry please implement the table here! ill format it once doen-->
									{#each usersList as user}
										{#if user.email != data.userInfo.emails[0]}
											<tr class="border-blue-400/30">
												<td
													class="py-2 pl-2 overflow-x-hidden max-w-55"
												>
													{user.name}
												</td>
												<td>
													<button
														class="p-1.5 rounded-md text-blue-400 border-2 border-blue-400 cursor-pointer hover:bg-gray-900 uppercase text-xs font-bold transition-colors ease-in-out duration-100"
														formaction="?/remove&friend={user.email}"
													>
														Unfriend
													</button>
												</td>
											</tr>
										{/if}
									{:else}
										<tr>
											<td
												colspan="4"
												class="px-6 py-8 text-center text-gray-500"
											>
												No friends, lmao!
											</td>
										</tr>
									{/each}
								</tbody>
							</table>
						</form>
					</div>
				</div>
			</div>
		</div>
		<div>
			<div
				class="w-screen flex {showUserInfo
					? 'opacity-100'
					: 'opacity-0 pointer-events-none'} flex-row-reverse justify-between absolute -left-2 xl:-left-4 top-18 transition-opacity duration-150"
			>
				<div
					class="px-3 py-2 bg-black rounded-md flex-col flex border-2 border-blue-400"
				>
					<!-- tabs -->
					<div
						class="w-full **:mx-auto flex-col flex mb-4 border-b border-neutral-800 **:transition-all"
					>
						<span
							class="mx-auto text-blue-400 mb-2 border-b-blue-400 border-b text-lg"
						>
							Change Username
						</span>
						<form method="POST" action="?/changename">
							<input
								type="text"
								placeholder="New Name"
								name="name"
								required
								maxlength="39"
								class="px-3 py-2 rounded bg-gray-900 text-white border border-gray-700 focus:outline-none"
							/>
							<input
								type="submit"
								value="Apply"
								class="b px-4 py-2 rounded-md text-blue-400 border-2 border-blue-400 cursor-pointer hover:bg-gray-900 uppercase text-md font-bold transition-colors ease-in-out duration-100"
							/>
						</form>
					</div>
				</div>
			</div>
		</div>

		<!-- old theme;
	<div class="w-fit flex flex-wrap gap-5 items-stretch flex-row pl-10 pt-7.5">
		{#each usersList as user (user.id)}
			<label
				class="cursor-pointer bg-white dark:bg-gray-800 rounded-lg px-6 py-8 shadow-xl ring-gray-900/5 pt-3 flex flex-row items-start"
			>
				<input type="checkbox" class="peer sr-only" />

				
				<div class="shrink-0">
					<img
						class="w-30 h-30 rounded-md"
						src="/src/lib/assets/sam-ferrara-1527pjeb6jg-unsplash.jpg"
						alt="Default avatar"
					/>
					<h3 class="text-gray-900 dark:text-white mt-5 font-medium tracking-tight text-lg">
						{user.name}
					</h3>
					<h1 class="text-red-600">• recording now</h1>
				<>

				<div
					class="grid grid-cols-[0fr] opacity-0 pl-0 peer-checked:grid-cols-[1fr] peer-checked:opacity-100 peer-checked:pl-6 transition-all duration-300 ease-out"
				>
					<div class="overflow-hidden">
						<div class="w-64 text-gray-600 dark:text-gray-300">
							<p>ID: {user.id}</p>
							<p>Name: {user.name}</p>
							<p>Email: {user.email}</p>
							<p>Hours: {user.hrs}</p>
							<p>Friends: {user.friends ?? ''}</p>
						</div>
					</div>
				</div>
			</label>
		{/each}
	</div> -->

		<!-- Friend Table -->
		<div
			class="w-full min-w-0 overflow-hidden rounded-lg border border-blue-400/30 bg-gray-900/60 shadow-lg"
		>
			<table class="w-full text-left">
				<thead
					class="divide-gray-900 text-blue-400 uppercase text-xs tracking-wider border-b border-blue-400/30"
				>
					<tr>
						<th scope="col" class="px-3 py-4 whitespace-nowrap">
							Rank
						</th>
						<th scope="col" class="px-6 py-4 w-full">Name</th>
						<th
							scope="col"
							class="px-6 py-4 text-center whitespace-nowrap"
						>
							Hours <br />(7 day total)
						</th>
						<th
							scope="col"
							class="px-3 py-4 text-center whitespace-nowrap"
						>
							Friends
						</th>
						<th scope="col" class="px-6 py-4 whitespace-nowrap">
							Streak
						</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-gray-800 text-sm text-fuchsia-50">
					{#if data.friends[0].friends.length > 0}
						{#each usersList as user (user.id)}
							<tr
								class="{user.email == data.userInfo.emails[0]
									? 'bg-gray-700/50 hover:bg-gray-600/50'
									: 'hover:bg-gray-800/50'} transition-colors"
							>
								<td
									class="text-center max-w-5 font-bold text-l {(user.rank ??
										0) == 1
										? 'text-amber-300'
										: (user.rank ?? 0) == 2
											? 'text-zinc-300'
											: (user.rank ?? 0) == 3
												? 'text-amber-800'
												: 'text-white'}"
								>
									{user.rank}
								</td>
								<td
									class="px-3 py-4 font-medium flex gap-3 flex-col"
								>
									<span class="flex flex-row gap-3">
										<!--
										<img
											src={bg}
											alt={user.name}
											class="w-8 h-8 rounded-full object-cover"
										/>-->
										<span
											class="text-lg pl-3 pb-1.5 {user.email ==
											data.userInfo.emails[0]
												? 'text-blue-500'
												: ''} {user.name}"
										>
											{user.name}
											{@html user.email ==
											data.userInfo.emails[0]
												? "<span class='text-gray-600 font-thin'>(you)</span>"
												: ""}
										</span>
										<!-- Recording implementation (for later) -->
										<div
											class="flex-row gap-1 {user.recordingNow ==
											true
												? 'flex'
												: 'hidden'}"
										>
											<div class="pt-1.25">
												<svg
													class="w-5 h-5 text-red-500"
													aria-hidden="true"
													xmlns="http://www.w3.org/2000/svg"
													width="24"
													height="24"
													fill="none"
													viewBox="0 0 24 24"
												>
													<path
														stroke="currentColor"
														stroke-linecap="round"
														stroke-linejoin="round"
														stroke-width="2"
														d="M14 6H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1Zm7 11-6-2V9l6-2v10Z"
													/>
												</svg>
											</div>
											<span class="pt-0.75 text-red-500">
												Making: (insert heartbeat thingy
												here)
											</span>
										</div>
									</span>

									<div
										class="w-full rounded-full h-2 bg-gray-700 ml-3"
									>
										<!-- Progress fill color -->
										<div
											class="bg-blue-400 h-2 rounded-full"
											style="width: {(parseFloat(
												String(user.hrs),
											) /
												highest_hrs) *
												100}%"
										></div>
									</div>
								</td>
								<td
									class="px-6 py-4 text-right font-semibold text-green-400"
								>
									{user.hrs} hrs
								</td>
								<td class="px-6 py-4 text-center">
									{user.friends!.length}
								</td>
								<!-- subtract one because I was being very stupid when I set up db and I don't want to touch it anymore -Henry -->
								<td
									class="pl-6 pb-4 pt-[31px] flex flex-row gap-1"
								>
									<svg
										xmlns="http://www.w3.org/2000/svg"
										style="display:none"
									>
										<symbol
											viewBox="0 0 24 24"
											fill="none"
											id="svgrepo-529592"
										>
											<path
												d="M7.37087 7.99982C8.36197 6.47544 9.34354 4.90951 9.95605 3.37694C10.2157 2.72714 11.0161 2.42181 11.5727 2.84585C14.9439 5.41391 20 10.3781 20 15C20 16.1736 19.8008 17.1655 19.4698 17.9998M5.46561 10.9998C4.61333 12.4537 4 13.8131 4 15C4 18.1069 6.24558 20.3088 8.08142 21.3715C8.50204 21.615 8.91147 21.1071 8.69077 20.6741C8.20479 19.7206 7.73333 18.4893 7.73333 17.5C7.73333 16.1286 8.77825 15.0265 9.52461 14.3198C9.71604 14.1386 10.016 14.1414 10.182 14.3462C10.4901 14.7265 10.7982 15.2079 11.1063 15.5975C11.2872 15.8262 11.6241 15.806 11.7828 15.5614C12.7689 14.0418 12.9976 12.1029 13.0507 10.6537C13.0667 10.2163 13.5786 10.0014 13.8721 10.3261C15.1559 11.7465 16.8 14.0494 16.8 16C16.8 17.8159 15.7823 19.7462 14.9019 21.0115C14.6438 21.3823 14.9274 21.8853 15.3588 21.751C15.8734 21.5909 16.4265 21.3507 16.9653 21.0115"
												stroke="currentColor"
												stroke-width="1.5"
												stroke-linecap="round"
											/>
										</symbol>
									</svg>

									<!-- Visible Icon: Add width and height classes here -->
									<svg
										aria-hidden="true"
										class="w-5 h-5 {user.streak > 0
											? 'text-orange-400'
											: 'text-gray-500'}"
									>
										<use href="#svgrepo-529592" />
									</svg>
									<span
										class="text-md font-bold {user.streak >
										0
											? 'text-orange-400'
											: 'text-gray-500'}"
									>
										{user.streak}
									</span>
								</td>
							</tr>
						{/each}
					{:else}
						<tr>
							<td
								colspan="4"
								class="px-6 py-8 text-center text-gray-500"
							>
								No friends added yet.
							</td>
						</tr>
					{/if}
				</tbody>
			</table>
		</div>
		<!-- Table (Right)-->
		<!-- <div class="flex flex-col">
			<div class="flex flex-row justify-between">
				<h2 class="text-start">Your Hours</h2>
				<h2 class="text-gray-500">24hrs 30m</h2>
			</div>
			<canvas bind:this={canvasEl}></canvas>
		</div> -->
	</div>
	<div
		class="text-center text-gray-500 mt-24 fixed bottom-0 left-0 w-full flex flex-row justify-center pb-1 max-md:static"
	>
		<div>
			This website is free and open source, and uses the <a
				href="https://raw.githubusercontent.com/Henry-VI/northstar-larp/refs/heads/main/LICENSE"
				class="text-blue-400 underline"
			>
				MIT License
			</a>.
			<br />
			Have questions? Just want to chat? Come join our Slack channel at
			<a
				href="https://hackclub.enterprise.slack.com/archives/C0CQW6BJVFS"
				class="text-blue-400 underline"
			>
				#larpatime
			</a>!
		</div>
	</div>
</div>
