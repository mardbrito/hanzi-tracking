export type CategoriesType = {
	value: string;
	label: string;
	tag: string;
};

export const categories: CategoriesType[] = [
	{ value: 'noun', label: 'noun', tag: 'n.' },
	{ value: 'pronoun', label: 'pronoun', tag: 'pron.' },
	{ value: 'numeral', label: 'numeral', tag: 'num.' },
	{ value: 'measure word', label: 'measure word', tag: 'm.' },
	{ value: 'quantifier', label: 'quantifier', tag: 'q.' },
	{ value: 'verb', label: 'verb', tag: 'v.' },
	{ value: 'auxiliary', label: 'auxiliary', tag: 'aux.' },
	{ value: 'adjective', label: 'adjective', tag: 'adj.' },
	{ value: 'adverb', label: 'adverb', tag: 'adv.' },
	{ value: 'preposition', label: 'preposition', tag: 'prep.' },
	{ value: 'conjunction', label: 'conjunction', tag: 'conj.' },
	{ value: 'particle', label: 'particle', tag: 'part.' },
	{ value: 'onomatopeia', label: 'onomatopeia', tag: 'onom.' },
	{ value: 'interjection', label: 'interjection', tag: 'int.' },
	{ value: 'prefix', label: 'prefix', tag: 'pref.' },
	{ value: 'suffix', label: 'suffix', tag: 'suf.' },
	{ value: 'idiom', label: 'idiom', tag: 'idm.' },
	{ value: 'subject', label: 'subject', tag: 'S' },
	{ value: 'predicate', label: 'predicate', tag: 'P' },
	{ value: 'object', label: 'object', tag: 'O' },
	{ value: 'complement', label: 'complement', tag: 'C' },
	{ value: 'verb-object', label: 'verb-object', tag: 'VO' },
	{
		value: 'verb-complement',
		label: 'verb-complement',
		tag: 'VC'
	},
	{ value: 'verbal phrase', label: 'verbal phrase', tag: 'VP' },
	{
		value: 'adjectival phrase',
		label: 'adjectival phrase',
		tag: 'AP'
	}
];
