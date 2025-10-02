import type { PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { products, categories } from '$lib/server/db/schema';
import { eq, sql } from 'drizzle-orm';

export const load: PageServerLoad = async () => {
  const totalRow = await db.select({ total: sql<number>`count(*)` }).from(products);
  const totalProducts = totalRow[0]?.total ?? 0;

  const perCategory = await db
    .select({
      categoryId: categories.id,
      categoryName: categories.name,
      count: sql<number>`count(${products.id})`
    })
    .from(products)
    .leftJoin(categories, eq(products.categoryId, categories.id))
    .groupBy(categories.id, categories.name)
    .orderBy(categories.name);

  return { totalProducts, perCategory };
};
