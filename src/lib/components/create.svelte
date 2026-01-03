<script lang="ts">
	import { categories } from '$lib/categories';
	import { hanziSchema } from '$lib/schemaz';
	import { getPinyinSound } from '$lib/utils';
	import { superForm } from 'sveltekit-superforms';
	import { zod4Client } from 'sveltekit-superforms/adapters';

	let props = $props();

	const { form, message, enhance, errors } = superForm(props.data, {
		validators: zod4Client(hanziSchema),
		validationMethod: 'oninput'
	});

	function getPinyin(word: string) {
		const result = getPinyinSound(word);
		$form.pinyin = result;
	}
</script>

<div class="mx-auto max-w-lg">
	{#if $message}<h3 class="rounded bg-green-200 p-2">{$message}</h3>{/if}
	<div class="mt-10 space-y-4 sm:mx-auto sm:w-full">
		<h1 class="text-2xl font-bold">New hanzi</h1>
		<form method="post" action="?/create" use:enhance class="space-y-5">
			<div>
				<label for="character" class="block text-sm/6 font-medium text-gray-900">Character(s)</label
				>
				<div class="mt-2">
					<input
						id="character"
						type="text"
						name="character"
						autocomplete="off"
						placeholder="汉字"
						bind:value={$form.character}
						onblur={() => getPinyin($form.character)}
						class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
					/>
					{#if $errors.character}<span class="text-sm text-red-500">{$errors.character}</span>{/if}
				</div>
			</div>

			<div class="grid grid-cols-2 gap-2">
				<div>
					<label for="pinyin" class="block text-sm/6 font-medium text-gray-900">Pinyin</label>
					<input
						type="text"
						name="pinyin"
						id="pinyin"
						placeholder="Pinyin"
						autocomplete="off"
						bind:value={$form.pinyin}
						class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
					/>
					{#if $errors.pinyin}<span class="text-sm text-red-500">{$errors.pinyin}</span>{/if}
				</div>

				<div>
					<label for="category" class="block text-sm/6 font-medium text-gray-900">Category</label>
					<select
						id="category"
						name="category"
						bind:value={$form.category}
						class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
					>
						<option selected disabled value=""> Select the category </option>
						{#each categories as c}
							<option value={c.value}>{c.label}</option>
						{/each}
					</select>
				</div>
			</div>
			<div>
				<label for="Meaning" class="block text-sm/6 font-medium text-gray-900">Meaning</label>
				<textarea
					name="meaning"
					id="meaning"
					placeholder="The meaning of this (these) hanzi(s)"
					autocomplete="off"
					bind:value={$form.meaning}
					class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
				></textarea>
				{#if $errors.meaning}<span class="text-sm text-red-500">{$errors.meaning}</span>{/if}
			</div>

			<div>
				<button
					class="flex w-full justify-center rounded-md bg-blue-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
					>Create</button
				>
			</div>
		</form>
	</div>
</div>
