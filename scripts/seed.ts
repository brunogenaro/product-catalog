import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { categories, products } from '../src/lib/server/db/schema';

async function main(): Promise<void> {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set');
  const client = postgres(url, { ssl: 'require' });
  const db = drizzle(client);

  // idempotent-ish: clear existing demo rows (optional for local dev)
  await db.delete(products);
  await db.delete(categories);

  const [electronics, apparel] = await db
    .insert(categories)
    .values([{ name: 'Electronics' }, { name: 'Apparel' }])
    .returning();

  await db.insert(products).values([
    { name: 'Headphones', price: 99.9, categoryId: electronics.id },
    { name: 'T-Shirt', price: 19.5, categoryId: apparel.id }
  ]);

  await client.end({ timeout: 5 });

  console.log('Seed complete.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
