import { getRequestEvent } from '$app/server';
import { redirect } from '@sveltejs/kit';
import pinyin from 'pinyin';

export function getPinyinSound(word: string) {
	/**
	 * 声母数组
	 */
	const shenMu = pinyin(word, {
		style: pinyin.STYLE_TONE, // 设置拼音风格
		segment: true,
		heteronym: false
	}).join(' ');
	return shenMu;
}

//quiz
export function shuffle<T>(array: T[]) {
	return [...array].sort(() => Math.random() - 0.5);
}

export function pickDistractors<T>(pool: T[], correct: T, count = 3) {
	return shuffle(pool.filter((p) => p !== correct)).slice(0, count);
}

//quiz/mastery
export function getStatus(streak: number) {
	if (streak >= 7) return 'mastered';
	if (streak >= 3) return 'review';
	return 'learning';
}

//auth
export function requireAuth() {
	const { locals } = getRequestEvent();

	if (!locals.user) {
		redirect(307, '/sign-in');
	}

	return locals.user;
}
