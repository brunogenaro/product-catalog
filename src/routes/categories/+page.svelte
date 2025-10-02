<script lang="ts">
  export let data: {
    categories: Array<{ id: string; name: string }>;
  };

  let name = '';
  let editId: string | null = null;

  function startEdit(c: { id: string; name: string }): void {
    editId = c.id;
    name = c.name;
  }

  function resetForm(): void {
    editId = null;
    name = '';
  }
</script>

<div class="max-w-5xl mx-auto p-6 space-y-4">
  <h1 class="text-2xl font-bold">Categories</h1>

  <form method="post" action={editId ? '?/update' : '?/create'} class="flex gap-2">
    {#if editId}
      <input type="hidden" name="id" value={editId} />
    {/if}

    <input
      name="name"
      bind:value={name}
      placeholder="New category"
      class="p-2 border rounded flex-1"
      required
    />
    <button class="px-4 py-2 bg-black text-white rounded cursor-pointer hover:bg-black/90 transition">
      {editId ? 'Edit' : 'Add'} category
    </button>
    {#if editId}
      <button type="button" class="px-4 py-2 border rounded" on:click={resetForm}>Cancel</button>
    {/if}
  </form>


  <div class="overflow-x-auto border rounded">
    <table class="w-full text-sm">
      <thead class="bg-gray-50">
        <tr>
          <th class="text-left p-2">Name</th>
          <th class="text-right p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {#each data.categories as c}
          <tr class="border-t">
            <td class="p-2">{c.name}</td>
            <td class="p-2 text-right">
              <button type="button" class="px-3 py-1 border rounded cursor-pointer" on:click={() => startEdit(c)}>Edit</button>
              <form method="post" action="?/delete" class="inline">
                <input type="hidden" name="id" value={c.id} />
                <button
                  class="px-3 py-1 border rounded text-red-700 cursor-pointer hover:bg-red-50 transition"
                  aria-label="Delete category"
                >
                  Delete
                </button>
              </form>
            </td>
          </tr>
        {/each}
        {#if data.categories.length === 0}
          <tr>
            <td class="p-4 text-center text-gray-500">No categories found</td>
          </tr>
        {/if}
      </tbody>
    </table>
  </div>
</div>
