<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import Nav from '$lib/components/Nav.svelte';
	import { setCategories } from '$lib/stores/categories';

  export let data: {
    categories: Array<import('$lib/server/db/schema').CategoryRecord>;
  };

  // keep the store in sync with layout data
  $: setCategories(data.categories);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Nav />

<slot />
