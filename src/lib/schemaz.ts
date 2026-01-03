import z from 'zod';

export const hanziSchema = z.object({
	character: z.string().min(1, { message: 'Character is required' }),
	pinyin: z.string().min(1, { message: 'Pinyin is required' }),
	meaning: z.string().min(1, { message: 'Meaning is required' }),
	category: z.string()
});
export const hanziSchemaUpdate = z.object({
	id: z.string().min(1, { message: 'Id is required' }),
	character: z.string().min(1, { message: 'Character is required' }),
	pinyin: z.string().min(1, { message: 'Pinyin is required' }),
	meaning: z.string().min(1, { message: 'Meaning is required' }),
	category: z.string()
});

export const deleteSchema = z.object({
	id: z.string()
});
