import { db } from '$lib/server/db';
import { hanziProgress } from '$lib/server/db/schema';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const now = Date.now();
	const progress = await db.select().from(hanziProgress);
	const due = progress.filter((p) => p.nextReviewAt !== null && p.nextReviewAt <= now);
	const learning = progress.filter((p) => p.status === 'learning');
	const mastered = progress.filter((p) => p.status === 'mastered');

	return {
		counts: {
			due: due.length,
			learning: learning.length,
			mastered: mastered.length
		}
	};
};
