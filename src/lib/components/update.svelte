<script lang="ts">
	import { getPinyinSound } from '$lib/utils';
	import { zod4Client } from 'sveltekit-superforms/adapters';
	import { superForm } from 'sveltekit-superforms/client';
	import Delete from './delete.svelte';
	import { hanziSchema } from '$lib/schemaz';
	import { categories } from '$lib/categories';

	let props = $props();

	const { form, message, enhance, errors } = superForm(props.data.form, {
		validators: zod4Client(hanziSchema),
		validationMethod: 'oninput'
	});

	$form.id = props.data.result.id ?? '';
	$form.character = props.data.result.character ?? '';
	$form.pinyin = props.data.result.pinyin ?? '';
	$form.meaning = props.data.result.meaning ?? '';
	$form.category = props.data.result.category ?? '';

	function getPinyin(word: string) {
		const result = getPinyinSound(word);
		$form.pinyin = result;
	}
</script>

{#if $message}<h3 class="rounded bg-green-200 p-2">{$message}</h3>{/if}
<form method="post" action="?/update" use:enhance class="space-y-3">
	<label for="name">Name</label>
	<input
		type="text"
		name="character"
		id="character"
		autocomplete="off"
		bind:value={$form.character}
		onblur={() => getPinyin($form.character)}
		class="rounded border px-2 py-1"
	/>
	{#if $errors.name}<span class="text-sm text-red-500">{$errors.name}</span>{/if}

	<label for="pinyin">pinyin</label>
	<input
		type="text"
		name="pinyin"
		id="pinyin"
		autocomplete="off"
		bind:value={$form.pinyin}
		class="rounded border px-2 py-1"
	/>
	{#if $errors.pinyin}<span class="text-sm text-red-500">{$errors.pinyin}</span>{/if}

	<div>
		<select
			id="category"
			name="category"
			bind:value={$form.category}
			class="rounded border px-2 py-1"
		>
			<option selected disabled value=""> Select the category </option>
			{#each categories as c}
				<option value={c.value}>{c.label}</option>
			{/each}
		</select>
	</div>

	<div>
		<textarea
			name="meaning"
			id="meaning"
			autocomplete="off"
			bind:value={$form.meaning}
			class="rounded border px-2 py-1"
		></textarea>
		{#if $errors.meaning}<span class="text-sm text-red-500">{$errors.meaning}</span>{/if}
	</div>

	<div class="flex items-center justify-between">
		<button class="rounded bg-blue-500 px-2 py-1 text-white">Update</button>
	</div>
</form>
<Delete id={$form.id} />
