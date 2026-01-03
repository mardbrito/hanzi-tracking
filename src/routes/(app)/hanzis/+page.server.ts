import { db } from '$lib/server/db';
import { fail, type Actions } from '@sveltejs/kit';
import { message, superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import { asc, eq, sql } from 'drizzle-orm';
import { hanzis } from '$lib/server/db/schema';
import { deleteSchema, hanziSchema, hanziSchemaUpdate } from '$lib/schemaz';
import { requireAuth } from '$lib/utils';

export const load = async () => {
	const user = requireAuth();

	const createForm = await superValidate(zod4(hanziSchema));
	const updateForm = await superValidate(zod4(hanziSchemaUpdate));
	const result = await db
		.select()
		.from(hanzis)
		.where(eq(hanzis.userId, user.id))
		.orderBy(asc(hanzis.pinyin));
	const count = await db.select({ count: sql<number>`count(*)` }).from(hanzis);

	return { createForm, result, count, updateForm };
};

export const actions: Actions = {
	create: async ({ request }) => {
		const form = await superValidate(request, zod4(hanziSchema));
		const user = requireAuth();

		if (!form.valid) {
			return fail(400, { form });
		}

		await db.insert(hanzis).values({
			character: form.data.character,
			pinyin: form.data.pinyin,
			meaning: form.data.meaning,
			category: form.data.category,
			userId: user.id
		});
		return message(form, 'Form posted successfully!');
	},
	update: async ({ request }) => {
		const form = await superValidate(request, zod4(hanziSchemaUpdate));
		const user = requireAuth();

		if (!form.valid) return fail(400, { form });

		try {
			await db
				.update(hanzis)
				.set({
					character: form.data.character,
					pinyin: form.data.pinyin,
					meaning: form.data.meaning,
					category: form.data.category,
					userId: user.id
				})
				.where(eq(hanzis.id, form.data.id as string));
			return message(form, 'Form updated successfully!');
		} catch (err) {
			console.error(err);
			return fail(500, { message: 'Could not update hanzi' });
		}
	},
	delete: async ({ request }) => {
		const form = await superValidate(request, zod4(deleteSchema));
		if (!form.valid) return fail(400, { form });

		await db.delete(hanzis).where(eq(hanzis.id, form.data.id));
		return message(form, 'Deleted successfully!');
	}
};
