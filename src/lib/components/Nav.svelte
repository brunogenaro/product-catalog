<script lang="ts">
  import { page } from '$app/stores';

  type NavItem = { href: string; label: string };

  const items: Array<NavItem> = [
    { href: '/products', label: 'Products' },
    { href: '/categories', label: 'Categories' },
    { href: '/stats', label: 'Statistics' }
  ];

  function isActive(href: string): boolean {
    const path = $page.url.pathname;
    return path === href || (href !== '/' && path.startsWith(href));
  }
</script>

<nav class="border-b bg-white/80 backdrop-blur">
  <div class="mx-auto max-w-6xl px-4">
    <div class="flex h-12 items-center gap-4">
      <a href="/products" class="font-semibold tracking-tight">Product Catalog</a>
      <div class="ml-auto flex items-center gap-2">
        {#each items as item}
          <a
            href={item.href}
            class="px-3 py-1 rounded transition hover:bg-black/50"
            class:bg-gray-900={isActive(item.href)}
            class:text-white={isActive(item.href)}
            aria-current={isActive(item.href) ? 'page' : undefined}
          >
            {item.label}
          </a>
        {/each}
      </div>
    </div>
  </div>
</nav>
