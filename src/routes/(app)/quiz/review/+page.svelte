<script lang="ts">
	import { type QuizMode } from '$lib/modes';
	import { page } from '$app/stores';
	import Quiz from '$lib/components/quiz.svelte';

	let { data } = $props();

	const mode = $page.url.searchParams.get('mode') as QuizMode;
</script>

{#if data.hanzis.length === 0}
	<p class="p-8 text-center">🎉 Nothing to review</p>
{:else}
	<Quiz hanzis={data.hanzis} {mode} limit={7} />
{/if}
