<script lang="ts">
  // Wire real-time Supabase capabilities
  import { onMount } from 'svelte';
  import { invalidateAll } from '$app/navigation';
  import { createBrowserSupabaseClient } from '$lib/supabase/client';

  import { categoriesStore } from '$lib/stores/categories';

  export let data: {
    products: Array<{ id: string; name: string; price: number; categoryName: string | null }>;
    search: string;
    filter: string;
  };
  let products: typeof data.products = [];
  $: products = data.products;

  // Real-time Supabase
  onMount(() => {
    const supabase = createBrowserSupabaseClient();

    const channel = supabase
      .channel('realtime:products')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'products' },
        async () => {
          await invalidateAll();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  });

  const fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

  let name = '';
  let price: number | '' = '';
  let categoryId = '';

  let editId: string | null = null;

  function startEdit(p: { id: string; name: string; price: number; categoryId: string }): void {
    editId = p.id;
    name = p.name;
    price = p.price;
    categoryId = p.categoryId;
  }
1

  function resetForm(): void {
    editId = null;
    name = '';
    price = '';
    categoryId = '';
  }
</script>

<div class="max-w-5xl mx-auto p-6 space-y-4">
  <form method="get" class="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-2 mb-4">
    <input
      name="search"
      value={data.search}
      placeholder="Search by name"
      class="p-2 border rounded"
      aria-label="Search products by name"
    />

    <select name="category" class="p-2 border rounded" aria-label="Filter by category">
      <option value=''>All categories</option>
      {#each $categoriesStore as c}
        <option value={c.id} selected={data.filter === c.id ? true : false}>{c.name}</option>
      {/each}
    </select>

    <div class="md:col-span-4">
      <button class="px-4 py-2 bg-black text-white rounded">Search/Filter Product</button>
    </div>
  </form>

  <h1 class="text-2xl font-bold">Products</h1>

  <form method="post" action={editId ? '?/update' : '?/create'} class="grid grid-cols-1 md:grid-cols-4 gap-2 items-start">
    {#if editId}
      <input type="hidden" name="id" value={editId} />
    {/if}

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
      {#each $categoriesStore as c}
        <option value={c.id}>{c.name}</option>
      {/each}
    </select>

    <div class="md:col-span-4">
      <button class="px-4 py-2 bg-black text-white rounded">
        {editId ? 'Edit' : 'Add'} product
      </button>
      {#if editId}
        <button type="button" class="px-4 py-2 border rounded" on:click={resetForm}>Cancel</button>
      {/if}
    </div>
  </form>

  <div class="overflow-x-auto border rounded">
    <table class="w-full text-sm">
      <thead class="bg-gray-50">
        <tr>
          <th class="text-left p-2">Name</th>
          <th class="text-left p-2">Category</th>
          <th class="text-right p-2">Price</th>
          <th class="text-right p-2">Action</th>
        </tr>
      </thead>
      <tbody>
        {#each products as p (p.id)}
          <tr class="border-t">
            <td class="p-2">{p.name}</td>
            <td class="p-2">{p.categoryName ?? 'Uncategorized'}</td>
            <td class="p-2 text-right">{fmt.format(p.price)}</td>
            <td class="p-2 text-right">
              <button type="button" class="px-3 py-1 border rounded cursor-pointer" on:click={() => startEdit(p)}>Edit</button>
              <form method="post" action="?/delete" class="inline">
                <input type="hidden" name="id" value={p.id} />
                <button class="px-3 py-1 border rounded text-red-600 cursor-pointer hover:bg-red-50 transition">
                  Delete
                </button>
              </form>
            </td>
          </tr>
        {/each}
        {#if products.length === 0}
          <tr>
            <td class="p-4 text-center text-gray-500" colspan="3">No products found</td>
          </tr>
        {/if}
      </tbody>
    </table>
  </div>
</div>
