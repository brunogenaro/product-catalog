<script lang="ts">
  export let data: {
    products: Array<{ id: string; name: string; price: number; categoryName: string | null }>;
  };

  const fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
</script>

<div class="max-w-5xl mx-auto p-6 space-y-4">
  <h1 class="text-2xl font-bold">Products</h1>

  <div class="overflow-x-auto border rounded">
    <table class="w-full text-sm">
      <thead class="bg-gray-50">
        <tr>
          <th class="text-left p-2">Name</th>
          <th class="text-left p-2">Category</th>
          <th class="text-right p-2">Price</th>
        </tr>
      </thead>
      <tbody>
        {#each data.products as p}
          <tr class="border-t">
            <td class="p-2">{p.name}</td>
            <td class="p-2">{p.categoryName ?? 'Uncategorized'}</td>
            <td class="p-2 text-right">{fmt.format(p.price)}</td>
          </tr>
        {/each}
        {#if data.products.length === 0}
          <tr>
            <td class="p-4 text-center text-gray-500" colspan="3">No products found</td>
          </tr>
        {/if}
      </tbody>
    </table>
  </div>
</div>
