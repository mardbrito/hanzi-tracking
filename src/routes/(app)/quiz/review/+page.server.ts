import { db } from '$lib/server/db';
import { hanziProgress, hanzis } from '$lib/server/db/schema';
import { lte, eq } from 'drizzle-orm';

export async function load() {
	const now = Date.now();

	const due = await db
		.select({
			id: hanzis.id,
			character: hanzis.character,
			pinyin: hanzis.pinyin,
			meaning: hanzis.meaning
		})
		.from(hanziProgress)
		.innerJoin(hanzis, eq(hanziProgress.hanziId, hanzis.id))
		.where(lte(hanziProgress.nextReviewAt, now));

	return {
		hanzis: due,
		isReview: true
	};
}
