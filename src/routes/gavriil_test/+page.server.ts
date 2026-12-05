import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { users } from '#lib/server/db/schema';
import { db } from '#lib/server/db/index';

export const load: PageServerLoad = async () => {
  try {
    const rows = await db.select().from(users);
    return { users: rows };
  } catch (err) {
    console.error('DB LOAD ERROR:', err);
    return { users: [] };
  }
};

export const actions: Actions = {
  default: async ({ request }) => {
    const formData = await request.formData();
    const name = String(formData.get('name') ?? '').trim();

    if (!name) {
      return fail(400, { name, error: 'Name is required.' });
    }

    const placeholderEmail = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '.')}-${Date.now()}@example.local`;

    try {
      await db.insert(users).values({
        name,
        email: placeholderEmail,
        comments: '',
        hrs: '0',
        friends: ''
      });
      return { success: true, name };
    } catch (err) {
      console.error('DB INSERT ERROR:', err);
      return fail(500, {
        name,
        error: err instanceof Error ? err.message : 'Database insert failed.'
      });
    }
  }
};