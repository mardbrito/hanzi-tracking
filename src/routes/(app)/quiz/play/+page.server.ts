import { db } from '$lib/server/db';
import { hanziProgress, hanzis } from '$lib/server/db/schema';
import { getStatus } from '$lib/utils';
import { eq } from 'drizzle-orm';

export async function load() {
	const data = await db.select().from(hanzis);

	return { hanzis: data };
}

export const actions = {
	updateProgress: async ({ request }) => {
		const form = await request.formData();
		const hanziId = form.get('hanziId');
		const isCorrect = form.get('isCorrect') === 'true';
		const now = Date.now();

		const [progress] = await db
			.select()
			.from(hanziProgress)
			.where(eq(hanziProgress.hanziId, hanziId as string));

		const correct = (progress?.correct ?? 0) + (isCorrect ? 1 : 0);
		const wrong = (progress?.wrong ?? 0) + (!isCorrect ? 1 : 0);
		const streak = isCorrect ? (progress?.streak ?? 0) + 1 : 0;

		const status = getStatus(streak);

		const nextReviewAt =
			status === 'mastered' ? now + 1000 * 60 * 60 * 24 * 14 : now + 1000 * 60 * 60 * 24;

		if (progress) {
			await db
				.update(hanziProgress)
				.set({
					correct,
					wrong,
					streak,
					status,
					lastReviewedAt: now,
					nextReviewAt
				})
				.where(eq(hanziProgress.hanziId, hanziId as string));
		} else {
			await db.insert(hanziProgress).values({
				hanziId,
				correct,
				wrong,
				streak,
				status,
				lastReviewedAt: now,
				nextReviewAt
			});
		}

		return { success: true };
	}
};
