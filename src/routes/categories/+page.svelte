<script lang="ts">
  export let data: {
    categories: Array<{ id: string; name: string }>;
  };

  let name = '';
</script>

<div class="max-w-5xl mx-auto p-6 space-y-4">
  <h1 class="text-2xl font-bold">Categories</h1>

  <form method="post" action="?/create" class="flex gap-2">
    <input
      name="name"
      bind:value={name}
      placeholder="New category"
      class="p-2 border rounded flex-1"
      required
    />
    <button class="px-4 py-2 bg-black text-white rounded cursor-pointer hover:bg-black/90 transition">
      Add
    </button>
  </form>


  <div class="overflow-x-auto border rounded">
    <table class="w-full text-sm">
      <thead class="bg-gray-50">
        <tr>
          <th class="text-left p-2">Name</th>
        </tr>
      </thead>
      <tbody>
        {#each data.categories as c}
          <tr class="border-t">
            <td class="p-2">{c.name}</td>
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
