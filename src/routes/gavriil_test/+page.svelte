<script lang="ts">
  import type { ActionData, PageData } from './$types';

  let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<form method="POST">
  <label for="name">Name</label>
  <input
    id="name"
    name="name"
    type="text"
    value={form?.name ?? ''}
    placeholder="Enter a name"
    required
  />
  <button type="submit">Send to MySQL</button>
</form>

{#if form?.error}
  <p>{form.error}</p>
{:else if form?.success}
  <p>Saved "{form.name}" to MySQL.</p>
{/if}

<h2>Saved Rows</h2>
<ul>
  {#each data.users as user (user.id)}
    <li>{user.name} — {user.friends} friends</li>
  {/each}
</ul>