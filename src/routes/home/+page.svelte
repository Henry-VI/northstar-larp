<script lang="ts">
	import Chart from "chart.js/auto";
	import type { ActionData, PageData } from "./$types";
	import { enhance } from "$app/forms";
	import bg from "#lib/assets/sam-ferrara-1527pjeb6jg-unsplash.jpg";
	import addfriend from "#lib/assets/addfriend.svg";
	let highest_hrs = 0;
	interface FriendRow {
		id: string | number;
		name: string;
		email: string;
		hrs: string | number;
		friends: string[] | null;
		streak: number;
	}

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let showAddFriend = $state(false);

	let usersList = $derived<FriendRow[]>((data.users ?? []) as FriendRow[]);
	for (const user of usersList) {
		if (parseInt(String(user.hrs), 10) > highest_hrs) {
			highest_hrs = parseInt(String(user.hrs));
		}
	}
	let canvasEl: HTMLCanvasElement;

	$effect(() => {
		if (!canvasEl) return;

		const stats = usersList.map((u) => Number(u.hrs) || 0);
		const chart = new Chart(canvasEl, {
			type: "bar",
			data: {
				labels:
					stats.length > 0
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
							stats.length > 0
								? [...$state.snapshot(stats)]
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

<div class="bg-mist-950 min-h-screen text-fuchsia-50">
	<div
		class="w-screen h-10 p-2.5 pb-7.5 pt-7.5 bg-mist-950 flex flex-row justify-between items-center"
	>
		<p class="text-3xl pl-2.5 text-fuchsia-50 font-extrabold">
			<span class="text-blue-400">Larp</span>atime
		</p>
		<!-- svelte-ignore a11y_consider_explicit_label -->
		<div class="flex items-center gap-5 pr-5">
			<button
				id="toggle-btn"
				type="button"
				onclick={() => (showAddFriend = !showAddFriend)}
				class="px-2 outline-sky-500 outline-2 text-sky-500 rounded-md flex flex-row cursor-pointer hover:outline-sky-700 hover:text-sky-700 group uppercase font-bold text-xs"
			>
				<!--<img
					src={addfriend}
					width="20"
					height="20"
					alt="add friend"
					class="pr-0.5 text-sky-500"
				/>-->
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
				<p class="mt-0.75">Add Friend</p>
			</button>
			<button type="button">
				<span
					class="inline-block w-6 h-6 bg-sky-50 hover:bg-sky-500 mask-[url('src/lib/assets/pfp.svg')] mask-no-repeat mask-center mask-contain"
				></span>
			</button>
		</div>
	</div>

	<hr class="border-blue-400 mx-3 mb-10" />

	<div class="w-full px-6 pb-12 flex flex-col lg:flex-row items-start gap-8">
		<form
			method="POST"
			class="w-screen flex {showAddFriend
				? 'opacity-100'
				: 'opacity-0 pointer-events-none'} flex-row-reverse justify-between absolute -left-2 xl:-left-4 top-18 transition-opacity duration-150"
		>
			<div class="px-3 py-2 bg-blue-400 rounded-md">
				<input
					id="friendEmail"
					name="friendEmail"
					type="email"
					value={form?.friendEmail ?? ""}
					placeholder="friend@example.com"
					required
					class="px-3 py-2 rounded bg-gray-900 text-white border border-gray-700"
				/>

				<button
					type="submit"
					class="bg-green-400 px-4 py-2 rounded-lg hover:bg-green-700 text-black font-medium cursor-pointer"
				>
					Add Friend
				</button>
			</div>
		</form>

		<!-- 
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
				</div>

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
		<div
			class="w-full flex-1 min-w-0 overflow-x-auto rounded-lg border border-blue-400/30 bg-gray-900/60 shadow-lg"
		>
			<table class="w-full text-left border-collapse">
				<thead
					class="divide-gray-900 text-blue-400 uppercase text-xs tracking-wider border-b border-blue-400/30"
				>
					<tr>
						<th scope="col" class="px-6 py-4">Rank</th>
						<th scope="col" class="px-6 py-4">Name</th>
						<th scope="col" class="px-6 py-4 text-right">
							Hours (7 day total)
						</th>
						<th scope="col" class="px-6 py-4">Friends</th>
						<th scope="col" class="px-6 py-4">Streak</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-gray-800 text-sm text-fuchsia-50">
					{#each usersList as user (user.id)}
						<tr class="hover:bg-gray-800/50 transition-colors">
							<td class="px-8">hi</td>
							<td
								class="px-6 py-4 font-medium flex gap-3 flex-col"
							>
								<span class="flex flex-row gap-3">
									<img
										src={bg}
										alt={user.name}
										class="w-8 h-8 rounded-full object-cover"
									/>
									<span class="text-lg">{user.name}</span>
								</span>
								<progress
									id="file"
									value={(parseInt(String(user.hrs)) /
										highest_hrs) *
										100}
									max="100"
									class="rounded-xl h-2 [&::-webkit-progress-bar]:bg-gray-800 [&::-webkit-progress-value]:bg-blue-400 [&::-moz-progress-bar]:bg-blue-400"
								></progress>
							</td>
							<td
								class="px-6 py-4 text-right font-semibold text-green-400"
							>
								{user.hrs} hrs
							</td>
							<td class="px-6 py-4">{user.friends!.length}</td>
							<!-- subtract one because I was being very stupid when I set up db and I don't want to touch it anymore -Henry -->
							<td class="px-6 py-4">{user.streak}</td>
						</tr>
					{:else}
						<tr>
							<td
								colspan="4"
								class="px-6 py-8 text-center text-gray-500"
							>
								No friends added yet.
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<div
			class="p-5 pb-7.5 pt-5 flex flex-row justify-between items-center"
		></div>
		<div class="flex flex-col">
			<div class="flex flex-row justify-between">
				<h2 class="text-start">Your Hours</h2>
				<h2 class="text-gray-500">24hrs 30m</h2>
			</div>
			<canvas bind:this={canvasEl}></canvas>
		</div>
	</div>
</div>
