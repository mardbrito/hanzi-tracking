<script lang="ts">
	import { categories } from '$lib/categories';
	import { hanziSchema } from '$lib/schemaz';
	import { getPinyinSound } from '$lib/utils';
	import { superForm } from 'sveltekit-superforms';
	import { zod4Client } from 'sveltekit-superforms/adapters';

	let props = $props();
	let closed = $state(false);

	const { form, message, enhance, errors } = superForm(props.data, {
		validators: zod4Client(hanziSchema),
		validationMethod: 'oninput'
	});

	function getPinyin(word: string) {
		$form.pinyin = getPinyinSound(word);
	}
	$effect(() => {
		if ($message && !closed) {
			closed = true;
			props.onSuccess?.();
		}
	});
</script>

<form method="post" action="?/create" use:enhance class="space-y-4">
	<div class="grid grid-cols-2 gap-2">
		<div>
			<input
				name="character"
				placeholder="汉字"
				bind:value={$form.character}
				onblur={() => getPinyin($form.character)}
				class="input"
			/>
			{#if $errors.character}<span class="text-sm text-red-500">{$errors.character}</span>{/if}
		</div>

		<div>
			<input name="pinyin" placeholder="pinyin" bind:value={$form.pinyin} class="input" />
			{#if $errors.pinyin}<span class="text-sm text-red-500">{$errors.pinyin}</span>{/if}
		</div>
	</div>

	<div>
		<select name="category" bind:value={$form.category} class="select w-full">
			<option disabled value="">Select category</option>
			{#each categories as c}
				<option value={c.value}>{c.label}</option>
			{/each}
		</select>
	</div>

	<div>
		<textarea
			name="meaning"
			placeholder="Meaning"
			bind:value={$form.meaning}
			class="textarea-bordered textarea w-full"
		></textarea>
		{#if $errors.meaning}<span class="text-sm text-red-500">{$errors.meaning}</span>{/if}
	</div>
	<button type="submit" class="btn btn-block btn-primary"> Create </button>
</form>
