<script lang="ts">
  export let data: {
    categories: Array<{ id: string; name: string }>;
  };
</script>

<div class="max-w-5xl mx-auto p-6 space-y-4">
  <h1 class="text-2xl font-bold">Categories</h1>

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
