import type { Actions, PageServerLoad } from './$types';
import { products, categories } from '$lib/server/db/schema';
import { db } from '$lib/server/db';

import { fail, redirect } from '@sveltejs/kit';
import { eq, ilike, and } from 'drizzle-orm';

// Load products and categories
export const load: PageServerLoad = async ({ url }) => {
  const search = (url.searchParams.get('search') ?? '').trim();
  // const category = url.searchParams.get('category') ?? '';

  const where = [
    search ? ilike(products.name, `%${search}%`) : undefined
    // category ? eq(products.categoryId, category) : undefined
  ].filter(Boolean);

  const rows = await db
    .select({
      id: products.id,
      name: products.name,
      price: products.price,
      categoryName: categories.name,
      categoryId: products.categoryId
    })
    .from(products)
    .leftJoin(categories, eq(products.categoryId, categories.id))
    .where(where.length ? and(...where) : undefined)
    .orderBy(products.name);

  console.log({
    where
    // products
  });

  return { products: rows };
};

// create action
function parseProductForm(formData: FormData) {
  const name = String(formData.get('name') ?? '').trim();
  const price = Number(formData.get('price'));
  const categoryId = String(formData.get('categoryId') ?? '').trim();

  if (!name || Number.isNaN(price) || !categoryId) {
    return { error: 'Invalid form data' } as const;
  }

  return { name, price, categoryId } as const;
}

async function updateProduct(formData: FormData) {
  const id = String(formData.get('id') ?? '').trim();

  if (!id) return fail(400, { error: 'Missing id' });

  const parsed = parseProductForm(formData);

  if ('error' in parsed) return fail(400, parsed);

  await db.update(products).set(parsed).where(eq(products.id, id));

  return { ok: true } as const;
}

export const actions: Actions = {
  async create({ request }) {
    const formData = await request.formData();
    const parsed = parseProductForm(formData);

    if ('error' in parsed) return fail(400, parsed);

    await db.insert(products).values(parsed);

    throw redirect(303, '/products');
  },

  async update({ request }) {
    const response = await updateProduct(await request.formData());

    if ('status' in response) return response; // in case of fail()

    throw redirect(303, '/products');
  },

  delete: async ({ request }) => {
    const formData = await request.formData();
    const id = String(formData.get('id') ?? '').trim();

    if (!id) return fail(400, { error: 'Missing id' });

    await db.delete(products).where(eq(products.id, id));

    throw redirect(303, '/products');
  }
};
