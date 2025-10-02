import type { Actions, PageServerLoad } from './$types';
import { products, categories } from '$lib/server/db/schema';
import { db } from '$lib/server/db';

import { fail, redirect } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';

// Load products and categories
export const load: PageServerLoad = async () => {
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
    .orderBy(products.name);

  const categoriesList = await db.select().from(categories).orderBy(categories.name); // NEW

  return { products: rows, categories: categoriesList };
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
