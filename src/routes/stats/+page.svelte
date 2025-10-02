<script lang="ts">
  export let data: {
    totalProducts: number;
    perCategory: Array<{ categoryId: string; categoryName: string | null; count: number }>;
  };

  const maxCount = Math.max(1, ...data.perCategory.map((r) => r.count));
  function pct(v: number): string {
    return `${Math.round((v / maxCount) * 100)}%`;
  }
</script>

<div class="max-w-5xl mx-auto p-6 space-y-4">
  <h1 class="text-2xl font-bold">Statistics</h1>

  <div class="grid grid-cols-1 md:grid-cols-3">
    <div class="p-4 border rounded">
      <div class="text-sm text-gray-500">Total products</div>
      <div class="text-3xl font-semibold">{data.totalProducts}</div>
    </div>
  </div>

  <div class="overflow-x-auto border rounded">
    <table class="w-full text-sm">
      <thead class="bg-gray-50">
        <tr>
          <th class="text-left p-2">Category</th>
          <th class="text-right p-2">Count</th>
        </tr>
      </thead>
      <tbody>
        {#each data.perCategory as r}
          <tr class="border-t">
            <td class="p-2">{r.categoryName ?? 'Uncategorized'}</td>
            <td class="p-2 text-right">{r.count}</td>
          </tr>
        {/each}
        {#if data.perCategory.length === 0}
          <tr>
            <td class="p-4 text-center text-gray-500" colspan="2">No data</td>
          </tr>
        {/if}
      </tbody>
    </table>
    </div>
</div>


