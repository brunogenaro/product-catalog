import type { Actions, PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { categories } from '$lib/server/db/schema';
import { fail, redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async function load() {
  const rows = await db.select().from(categories).orderBy(categories.name);

  return { categories: rows };
};

function parseCategory(fd: FormData) {
  const name = String(fd.get('name') ?? '').trim();

  if (!name) return { error: 'Name is required' } as const;

  return { name } as const;
}

export const actions: Actions = {
  create: async ({ request }) => {
    const parsed = parseCategory(await request.formData());

    if ('error' in parsed) return fail(400, parsed);

    await db.insert(categories).values(parsed);

    throw redirect(303, '/categories');
  }
};
