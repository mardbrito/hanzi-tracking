export type QuizMode =
	| 'hanzi-to-pinyin'
	| 'pinyin-to-hanzi'
	| 'hanzi-to-meaning'
	| 'meaning-to-hanzi';

export const quizModes = {
	'hanzi-to-pinyin': {
		question: 'character',
		answer: 'pinyin'
	},
	'pinyin-to-hanzi': {
		question: 'pinyin',
		answer: 'character'
	},
	'hanzi-to-meaning': {
		question: 'character',
		answer: 'meaning'
	},
	'meaning-to-hanzi': {
		question: 'meaning',
		answer: 'character'
	}
} as const;
