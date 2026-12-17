<script lang="ts">
    import { onMount } from "svelte";
    import type { PageData } from "./$types";

    let data: PageData = $props();
    let hasName = true
    onMount(() => {
        if (!data.hasName) {
            hasName = false
        }
    })
</script>

<div class="bg-mist-950 min-h-screen text-fuchsia-50">
    <form class="{(data) ? "hidden" : "block"}">
        <input type="text">
    </form>
</div>