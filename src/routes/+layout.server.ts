import type { LayoutServerLoad } from './$types';
import { db } from '$lib/server/db';
import { categories } from '$lib/server/db/schema';

export const load: LayoutServerLoad = async () => {
  const categoryList = await db.select().from(categories).orderBy(categories.name);

  return { categories: categoryList };
};
