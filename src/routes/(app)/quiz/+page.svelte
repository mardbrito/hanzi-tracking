<script lang="ts">
	import { quizModes } from '$lib/modes';
	import { goto } from '$app/navigation';

	let { data } = $props();

	function start(mode: string) {
		goto(`/quiz/play?mode=${mode}`);
	}
</script>

<div class="mx-auto max-w-2xl space-y-6 p-4">
	<h1 class="text-2xl font-bold">Your Progress</h1>

	<div class="grid grid-cols-3 gap-4 text-center">
		<div class=" rounded bg-base-100 p-4 shadow">
			<p class="text-2xl font-bold">{data.counts.due}</p>
			<p class="text-sm">Review</p>
		</div>

		<div class="rounded bg-base-100 p-4 shadow">
			<p class="text-2xl font-bold">{data.counts.learning}</p>
			<p class="text-sm">Learning</p>
		</div>

		<div class="rounded bg-base-100 p-4 shadow">
			<p class="text-2xl font-bold">{data.counts.mastered}</p>
			<p class="text-sm">Mastered</p>
		</div>
	</div>
</div>

<div class="mx-auto max-w-2xl space-y-4 p-4">
	<h1 class="text-2xl font-bold">Quiz</h1>

	{#each Object.entries(quizModes) as [mode]}
		<button class="btn w-full text-left text-base btn-lg" onclick={() => start(mode)}>
			{mode.replaceAll('-', ' → ')}
		</button>
	{/each}
</div>
