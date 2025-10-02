import 'dotenv/config';
import postgres from 'postgres';

const stmt = `
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname='supabase_realtime' AND schemaname='public' AND tablename='products'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.products;
  END IF;
END $$;`;

async function main(): Promise<void> {
  const url = process.env.DATABASE_URL;

  if (!url) throw new Error('DATABASE_URL not set');

  const sql = postgres(url, { ssl: 'require' });
  await sql.unsafe(stmt);
  await sql.end({ timeout: 5 });

  console.log('Realtime enabled for public.products');
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
