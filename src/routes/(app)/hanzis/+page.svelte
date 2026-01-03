<script lang="ts">
	import Modal from '$lib/components/modal.svelte';
	import Createhanzi from '$lib/components/createhanzi.svelte';
	import Delete from '$lib/components/delete.svelte';

	// interface THanzi {
	// 	id: string;
	// 	character: string;
	// 	pinyin: string;
	// 	meaning: string;
	// 	category: string | null;
	// }

	let { data } = $props();

	let selectedHanzi = $state<any | (typeof data.result)[number]>(null);

	let search = $state('');
	let hanzis = $derived(data.result);
	let hanzisFilter = $derived.by(() =>
		search.toLowerCase()
			? hanzis.filter((hanzi) => {
					return (
						hanzi.character?.match(`${search}.*`) ||
						hanzi.pinyin?.match(`${search}.*`) ||
						hanzi.meaning?.match(`${search}.*`)
					);
				})
			: hanzis
	);

	let showCreate = $state(false);
	// let showUpdate = $state(false);

	function closeModals() {
		showCreate = false;
		selectedHanzi = null;
	}
</script>

<div class="mx-auto max-w-2xl">
	<div class="mt-8 flex-col items-center justify-between px-2 lg:flex lg:flex-row">
		<div class="indicator">
			<span class="indicator-item badge badge-sm badge-primary">{data.count[0].count}</span>
			<h1 class="text-base font-bold lg:text-2xl">Hanzis</h1>
		</div>
		<div class="flex w-full items-center justify-between lg:w-2/3">
			<input
				type="search"
				required
				placeholder="Search your hanzi here"
				bind:value={search}
				class="input"
			/>
			<button onclick={() => (showCreate = true)} class="btn ml-2 btn-neutral">
				+ Add Hanzi
			</button>
		</div>
	</div>

	<div class="mt-8 h-134 space-y-4 overflow-y-scroll lg:h-96">
		{#each hanzisFilter as u}
			<div class="card bg-base-100">
				<div class="card-body">
					<div class="flex space-x-3">
						<div class="avatar w-32">
							<a href="/hanzis/{u.id}">
								<div class="text-3xl">{u.character}</div>
							</a>
						</div>

						<div class="min-w-0 flex-1">
							<div class="flex items-center justify-between">
								<div class="flex items-center space-x-1">
									<p class="text-sm font-semibold">{u.pinyin}</p>
									<span class="text-base-content/60">·</span>
									<p class="text-sm text-base-content/60">{u.category}</p>
								</div>

								<div class="flex gap-1">
									<Delete id={u.id} />
								</div>
							</div>
							<p class="mt-1">{u.meaning}</p>
						</div>
					</div>
				</div>
			</div>
		{:else}
			<div class="hero py-12">
				<div class="hero-content text-center">
					<div>
						<svg
							class="mx-auto h-12 w-12 opacity-30"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
							></path>
						</svg>
						<p class="mt-4 text-base-content/60">No hanzis yet.</p>
					</div>
				</div>
			</div>
		{/each}
	</div>
</div>

<Modal open={showCreate} title="New Hanzi" onClose={closeModals}>
	<Createhanzi data={data.createForm} onSuccess={closeModals} />
</Modal>
