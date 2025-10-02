<script lang="ts">
  export let data: {
    products: Array<{ id: string; name: string; price: number; categoryName: string | null }>;
    categories: Array<import('$lib/server/db/schema').CategoryRecord>;
  };

  const fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

  let name = '';
  let price: number | '' = '';
  let categoryId = '';
</script>

<div class="max-w-5xl mx-auto p-6 space-y-4">
  <h1 class="text-2xl font-bold">Products</h1>

  <form method="post" action="?/create" class="grid grid-cols-1 md:grid-cols-4 gap-2 items-start">
    <input
      name="name"
      bind:value={name}
      placeholder="Product name"
      class="p-2 border rounded md:col-span-2"
      required
    />

    <input
      name="price"
      type="number"
      min="0"
      step="0.01"
      bind:value={price}
      placeholder="Price"
      class="p-2 border rounded"
      required
    />

    <select
      name="categoryId"
      bind:value={categoryId}
      class="p-2 border rounded"
      required
    >
      <option value=''>Select category</option>
      {#each data.categories as c}
        <option value={c.id}>{c.name}</option>
      {/each}
    </select>

    <div class="md:col-span-4">
      <button class="px-4 py-2 bg-black text-white rounded">Add product</button>
    </div>
  </form>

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
