<script>
    import { page } from "$app/state";
</script>

<style>
@import "tailwindcss";
    :root {
        @apply bg-mist-950 text-fuchsia-50;
    }
</style>
<h1 class="text-9xl font-bold text-center mt-24 font-mono text-red-400">{ page.error?.status }</h1>
<div class="text-center text-gray-500">That's an error.</div>
<div class="text-blue-400 uppercase font-bold text-center">Error {page.error?.status}: {page.error?.message}.</div>
<div class="text-center mt-2">
    <a href="/home" class="border-blue-400 text-blue-400 text-xs uppercase font-bold border-solid border-2 rounded-xl w-min p-2 mx-auto">RETURN TO HOME</a>
</div>