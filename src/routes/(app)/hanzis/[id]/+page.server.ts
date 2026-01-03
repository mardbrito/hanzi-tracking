import type { PageServerLoad } from './$types';
import { hanzis } from '$lib/server/db/schema';
import { db } from '$lib/server/db';
import { message, superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import { error, fail, redirect, type Actions } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { deleteSchema, hanziSchema } from '$lib/schemaz';

export const load: PageServerLoad = async ({ params }) => {
	const result = await db.select().from(hanzis).where(eq(hanzis.id, params.id));
	const form = await superValidate(zod4(hanziSchema));

	if (!result) {
		throw error(404, 'Hanzi not found');
	}
	return { result: result[0], form };
};

export const actions: Actions = {
	update: async ({ request, params }) => {
		const form = await superValidate(request, zod4(hanziSchema));

		if (!form.valid) return fail(400, { form });

		try {
			await db
				.update(hanzis)
				.set({
					character: form.data.character,
					pinyin: form.data.pinyin,
					meaning: form.data.meaning,
					category: form.data.category
				})
				.where(eq(hanzis.id, params.id as string));
		} catch (err) {
			console.error(err);
			return fail(500, { message: 'Could not update hanzi' });
		}
		return message(form, 'Form updated successfully!');
	},
	delete: async ({ request }) => {
		const form = await superValidate(request, zod4(deleteSchema));
		if (!form.valid) return fail(400, { form });

		await db.delete(hanzis).where(eq(hanzis.id, form.data.id));
		redirect(302, '/hanzis');
	}
};
