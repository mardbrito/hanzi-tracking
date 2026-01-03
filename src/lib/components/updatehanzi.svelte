<script lang="ts">
	import { getPinyinSound } from '$lib/utils';
	import { zod4Client } from 'sveltekit-superforms/adapters';
	import { superForm } from 'sveltekit-superforms/client';
	import { hanziSchemaUpdate } from '$lib/schemaz';
	import { categories } from '$lib/categories';

	let props = $props();
	let closed = $state(false);

	const { form, enhance, message, errors } = superForm(props.form, {
		validators: zod4Client(hanziSchemaUpdate),
		validationMethod: 'oninput'
	});

	$form.id = props.result.id;
	$form.character = props.result.character;
	$form.pinyin = props.result.pinyin;
	$form.meaning = props.result.meaning;
	$form.category = props.result.category;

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

{#if $message}
	<p class="rounded bg-green-200 p-2 text-sm">{$message}</p>
{/if}

<form method="post" action="?/update" use:enhance class="space-y-4">
	<input type="hidden" name="id" bind:value={$form.id} />
	<div class="grid grid-cols-2 gap-2">
		<div>
			<input
				name="character"
				bind:value={$form.character}
				onblur={() => getPinyin($form.character)}
				class="input focus:outline-2 focus:-outline-offset-2 focus:outline-primary"
			/>
			{#if $errors.character}<span class="text-sm text-red-500">{$errors.character}</span>{/if}
		</div>
		<div>
			<input
				name="pinyin"
				bind:value={$form.pinyin}
				class="input focus:outline-2 focus:-outline-offset-2 focus:outline-primary"
			/>
			{#if $errors.pinyin}<span class="text-sm text-red-500">{$errors.pinyin}</span>{/if}
		</div>
	</div>

	<div>
		<select
			name="category"
			bind:value={$form.category}
			class="select w-full focus:outline-2 focus:-outline-offset-2 focus:outline-primary"
		>
			{#each categories as c}
				<option value={c.value}>{c.label}</option>
			{/each}
		</select>
	</div>

	<div>
		<textarea
			name="meaning"
			bind:value={$form.meaning}
			class="textarea w-full focus:outline-2 focus:-outline-offset-2 focus:outline-primary"
		></textarea>
		{#if $errors.meaning}<span class="text-sm text-red-500">{$errors.meaning}</span>{/if}
	</div>

	<button class="btn btn-block btn-primary"> Update </button>
</form>
