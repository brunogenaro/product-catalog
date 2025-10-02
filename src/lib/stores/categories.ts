import { writable, derived } from 'svelte/store';
import type { CategoryRecord } from '$lib/server/db/schema';

const _store = writable<Array<CategoryRecord>>([]);

export const categoriesStore = {
  subscribe: _store.subscribe
};

export function setCategories(list: Array<CategoryRecord>): void {
  _store.set(list);
}

// Handy map if you ever need id → category
export const categoriesById = derived(categoriesStore, (list) => {
  return new Map(list.map((c) => [c.id, c]));
});
