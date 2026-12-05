import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { users } from '#lib/server/db/schema';
import { db } from '#lib/server/db/index';

export const load: PageServerLoad = async () => {
  const rows = await db.select().from(users);
  return { users: rows };
};

export const actions: Actions = {
  default: async ({ request }) => {
    const formData = await request.formData();
    const name = String(formData.get('name') ?? '').trim();

    if (!name) {
      return fail(400, { name, error: 'Name is required.' });
    }

    const placeholderEmail = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '.')}-${Date.now()}@example.local`;

    await db.insert(users).values({
      name,
      email: placeholderEmail,
      comments: '',
      hrs: '0'
    });

    return { success: true, name };
  }
};