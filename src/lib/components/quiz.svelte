<script lang="ts">
	import { shuffle, pickDistractors } from '$lib/utils';
	import { quizModes, type QuizMode } from '$lib/modes';
	import { enhance } from '$app/forms';

	export let hanzis: any[];
	export let mode: QuizMode;
	export let limit = 10; // 👈 default quiz size

	const config = quizModes[mode];

	let quizPool = shuffle(hanzis).slice(0, Math.min(limit, hanzis.length));
	let index = 0;

	let correct = 0;
	let wrong = 0;

	let selected: string | null = null;
	let showResult = false;

	$: current = quizPool[index];

	$: options = current
		? shuffle([
				current[config.answer],
				...pickDistractors(
					quizPool.map((h) => h[config.answer]),
					current[config.answer],
					3
				)
			])
		: [];

	function restart() {
		quizPool = shuffle(hanzis).slice(0, Math.min(limit, hanzis.length));
		index = 0;
		correct = 0;
		wrong = 0;
	}
</script>

<div class="mx-auto max-w-xl space-y-6 p-4">
	{#if current}
		<div class="space-y-6">
			<div class="text-center text-4xl font-bold">
				{current[config.question]}
			</div>

			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
				{#each options as option}
					<form method="POST" action="?/updateProgress" use:enhance>
						<input type="hidden" name="hanziId" value={current.id} />
						<input type="hidden" name="isCorrect" value={option === current[config.answer]} />

						<button
							type="submit"
							disabled={showResult}
							class="btn w-full p-4 transition btn-lg
            {showResult
								? option === current[config.answer]
									? 'border-green-500 bg-green-100'
									: option === selected
										? 'border-red-500 bg-red-100'
										: 'opacity-60'
								: 'hover:bg-gray-100'}"
							onclick={() => {
								selected = option;
								showResult = true;
								option === current[config.answer] ? correct++ : wrong++;
							}}
						>
							{option}
						</button>
					</form>
				{/each}
			</div>

			{#if showResult}
				<button
					class="w-full rounded bg-green-500 px-3 py-2 text-white"
					onclick={() => {
						selected = null;
						showResult = false;
						index++;
					}}
				>
					Next
				</button>
			{/if}

			<div class="text-center text-sm opacity-70">
				✅ {correct} | ❌ {wrong}
			</div>
		</div>
		<p class="text-center text-sm opacity-70">
			Question {index + 1} / {quizPool.length}
		</p>
	{:else}
		<p class="p-8 text-center">Quiz finished 🎉</p>
		<div class="flex items-center justify-center gap-4">
			<button onclick={restart} class="btn btn-outline btn-lg btn-success">Restart</button>
			<a href="/quiz" class="btn btn-outline btn-lg btn-info">Go back</a>
		</div>
	{/if}
</div>
