import type { Actions, PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { categories } from '$lib/server/db/schema';
import { fail, redirect } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';

export const load: PageServerLoad = async function load() {
  const rows = await db.select().from(categories).orderBy(categories.name);

  return { categories: rows };
};

function parseCategory(formData: FormData) {
  const name = String(formData.get('name') ?? '').trim();

  if (!name) return { error: 'Name is required' } as const;

  return { name } as const;
}

export const actions: Actions = {
  create: async ({ request }) => {
    const parsed = parseCategory(await request.formData());

    if ('error' in parsed) return fail(400, parsed);

    await db.insert(categories).values(parsed);

    throw redirect(303, '/categories');
  },

  update: async ({ request }) => {
    const formData = await request.formData();
    const id = String(formData.get('id') ?? '').trim();

    if (!id) return fail(400, { error: 'Invalid id' });

    const parsed = parseCategory(formData);

    if ('error' in parsed) return fail(400, parsed);

    await db.update(categories).set(parsed).where(eq(categories.id, id));

    throw redirect(303, '/categories');
  },

  delete: async ({ request }) => {
    const formData = await request.formData();
    const id = String(formData.get('id') ?? '').trim();

    if (!id) return fail(400, { error: 'Invalid id' });

    await db.delete(categories).where(eq(categories.id, id));

    throw redirect(303, '/categories');
  }
};
