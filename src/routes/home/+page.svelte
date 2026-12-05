<script lang="ts">
    import Chart from 'chart.js/auto';

    let expanded = $state(false);
    let canvasEl: HTMLCanvasElement;

    $effect(() => {
        if (!canvasEl) return;

        const chart = new Chart(canvasEl, {
            type: 'bar',
            data: {
                labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
                datasets: [{
                    label: '# of Votes',
                    data: [12, 19, 3, 5, 2, 3],
                    borderWidth: 1
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });

        // Clean up the chart instance when the component unmounts or updates
        return () => chart.destroy();
    });
</script>

<div class="bg-mist-900 h-screen text-fuchsia-50">
    <div class="w-screen h-10 p-2.5 pb-7.5 pt-5 bg-mist-950 flex flex-row justify-between items-center">
        <p class="text-3xl pl-2.5 text-fuchsia-50 font-extrabold">Larpatime</p>
        <!-- svelte-ignore a11y_consider_explicit_label -->
        <button><span class="inline-block w-6 h-6 bg-sky-50 hover:bg-sky-500 mask-[url('src/lib/assets/pfp.svg')] mask-no-repeat mask-center mask-contain"></span></button>
        
    </div>
    <h1 class="text-xl pl-10 pt-10 pb-2.5">Friends:</h1>
    <div class="w-fit flex flex-wrap gap-5 items-stretch flex-row pl-10">
        <label class="cursor-pointer bg-white dark:bg-gray-800 rounded-lg px-6 py-8 shadow-xl ring-gray-900/5 pt-3 flex flex-row items-start">
    <input type="checkbox" class="peer sr-only" />

    <!-- Left Column: Avatar & Name -->
    <div class="shrink-0">
      <img class="w-30 h-30 rounded-md" src="src/lib/assets/sam-ferrara-1527pjeb6jg-unsplash.jpg" alt="Default avatar" />
      <h3 class="text-gray-900 dark:text-white mt-5 font-medium tracking-tight text-lg">Name here</h3>
    </div>

    <!-- Right Column: Smoothly expands horizontally -->
    <div class="grid grid-cols-[0fr] opacity-0 pl-0 peer-checked:grid-cols-[1fr] peer-checked:opacity-100 peer-checked:pl-6 transition-all duration-300 ease-out">
      <div class="overflow-hidden">
        <p class="w-64 text-gray-600 dark:text-gray-300">
          Expanded text content smoothly slides open on the right.
        </p>
      </div>
    </div>
  </label>
    <label class="cursor-pointer bg-white dark:bg-gray-800 rounded-lg px-6 py-8 shadow-xl ring-gray-900/5 pt-3 flex flex-row items-start">
    <input type="checkbox" class="peer sr-only" />

    <!-- Left Column: Avatar & Name -->
    <div class="shrink-0">
      <img class="w-30 h-30 rounded-md" src="src/lib/assets/sam-ferrara-1527pjeb6jg-unsplash.jpg" alt="Default avatar" />
      <h3 class="text-gray-900 dark:text-white mt-5 font-medium tracking-tight text-lg">Name here</h3>
    </div>

    <!-- Right Column: Smoothly expands horizontally -->
    <div class="grid grid-cols-[0fr] opacity-0 pl-0 peer-checked:grid-cols-[1fr] peer-checked:opacity-100 peer-checked:pl-6 transition-all duration-300 ease-out">
      <div class="overflow-hidden">
        <p class="w-64 text-gray-600 dark:text-gray-300">
          Expanded text content smoothly slides open on the right.
        </p>
      </div>
    </div>
  </label>


</div>
<div class="px-24 py-10 relative flex flex-col items-center text-center">
    <h1 class="text-3xl">My info:</h1>
    <div class="w-fit flex flex-wrap gap-5 items-stretch flex-row pl-10 ml-auto mr-auto">
        <canvas bind:this={canvasEl}></canvas>
    </div>
</div>
</div>