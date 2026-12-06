<script lang="ts">
    import Chart from 'chart.js/auto';
	import type { ActionData, PageData } from './$types';
	import { enhance } from '$app/forms';

	interface FriendRow {
		id: string | number;
		name: string;
		email: string;
		hrs: string | number;
		friends: string | null;
	}

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let showAddFriend = $state(false);

	let usersList = $derived<FriendRow[]>((data.users ?? []) as FriendRow[]);

	let canvasEl: HTMLCanvasElement;

	$effect(() => {
		if (!canvasEl) return;

		const stats = usersList.map((u) => Number(u.hrs) || 0);
		const chart = new Chart(canvasEl, {
			type: 'bar',
			data: {
				labels: stats.length > 0 ? usersList.map((u) => u.name) : ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
				datasets: [
					{
						label: 'Hours',
						data: stats.length > 0 ? [...$state.snapshot(stats)] : [12, 19, 3, 5, 2, 3],
						borderWidth: 1
					}
				]
			},
			options: {
                
				scales: {
					y: {
						beginAtZero: true
					}
				}
			}
		});

		return () => chart.destroy();
	});
</script>

<div class="bg-mist-950 min-h-screen text-fuchsia-50">
	<div class="w-screen h-10 p-2.5 pb-7.5 pt-7.5 bg-mist-950 flex flex-row justify-between items-center">
		<p class="text-3xl pl-2.5 text-fuchsia-50 font-extrabold">
			<span class="text-blue-400">Larp</span>atime
		</p>
		<!-- svelte-ignore a11y_consider_explicit_label -->
		<div class="flex items-center gap-5 pr-5">
			<button
				id="toggle-btn"
				type="button"
				onclick={() => (showAddFriend = !showAddFriend)}
				class="px-2 text-black bg-green-400 rounded-md flex flex-row cursor-pointer"
			>
				<img src="src/lib/assets/addfriend.svg" width="20" height="20" alt="add friend" class="pr-0.5" />
				Add Friend
			</button>
			<button type="button">
				<span
					class="inline-block w-6 h-6 bg-sky-50 hover:bg-sky-500 mask-[url('src/lib/assets/pfp.svg')] mask-no-repeat mask-center mask-contain"
				></span>
			</button>
		</div>
	</div>
	<hr class="border-blue-400 mx-3 mb-10" />
    <div class="h-10 p-10 pb-7.5 pt-5 flex flex-row justify-between items-center ml-auto mr-auto flex-wrap">
	<div class="h-10 p-5 pb-7.5 pt-5 flex flex-row justify-between items-center">
        
		<h1 class="text-2xl">Friends:</h1>
		<div class="pl-10 pt-5 {showAddFriend ? 'block' : 'hidden'}" id="target-box">
			<form
				method="POST"
				use:enhance
				class="flex flex-wrap gap-3 items-center bg-gray-800 p-4 rounded-lg w-fit"
			>
				<label for="friendEmail" class="sr-only">Friend Email</label>
				<input
					id="friendEmail"
					name="friendEmail"
					type="email"
					value={form?.friendEmail ?? ''}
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
			</form>
		
        </div>

		{#if form?.error}
			<p class="pl-10 pt-4 text-red-400">{form.error}</p>
		{:else if form?.success}
			<p class="pl-10 pt-4 text-green-400">Added {form.friendEmail} to friend list.</p>
		{/if}
	</div>
    <div class="flex flex-col justify-between">
        <div class="flex flex-row justify-between"><h2 class="text-start">Your Hours</h2><h2 class="text-gray-500">24hrs 30m</h2></div>
        <canvas bind:this={canvasEl}></canvas>
    </div>
    </div>

	<div class="w-fit flex flex-wrap gap-5 items-stretch flex-row pl-10 pt-7.5">
		{#each usersList as user (user.id)}
			<label
				class="cursor-pointer bg-white dark:bg-gray-800 rounded-lg px-6 py-8 shadow-xl ring-gray-900/5 pt-3 flex flex-row items-start"
			>
				<input type="checkbox" class="peer sr-only" />

				<!-- Left Column: Avatar & Name -->
				<div class="shrink-0">
					<img
						class="w-30 h-30 rounded-md"
						src="src/lib/assets/sam-ferrara-1527pjeb6jg-unsplash.jpg"
						alt="Default avatar"
					/>
					<h3 class="text-gray-900 dark:text-white mt-5 font-medium tracking-tight text-lg">
						{user.name}
					</h3>
					<h1 class="text-red-600">• recording now</h1>
				</div>

				<!-- Right Column: Smoothly expands horizontally -->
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
	</div>


</div>