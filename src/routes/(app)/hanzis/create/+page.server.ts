import { db } from '$lib/server/db';
import { fail, type Actions } from '@sveltejs/kit';
import { superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import { hanzis } from '$lib/server/db/schema';
import { hanziSchema } from '$lib/schemaz';
import { redirect } from '@sveltejs/kit';

export const load = async () => {
	const form = await superValidate(zod4(hanziSchema));

	return { form };
};

export const actions: Actions = {
	create: async ({ request }) => {
		const form = await superValidate(request, zod4(hanziSchema));

		if (!form.valid) {
			return fail(400, { form });
		}

		await db.insert(hanzis).values({
			character: form.data.character,
			pinyin: form.data.pinyin,
			meaning: form.data.meaning,
			category: form.data.category,
			userId: '1a3236b5-3420-44c6-a99f-e19408c0e839'
		});
		redirect(302, '/hanzis');
	}
};
