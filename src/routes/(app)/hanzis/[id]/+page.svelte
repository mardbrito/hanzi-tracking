<script lang="ts">
	import Modal from '$lib/components/modal.svelte';
	import Updatehanzi from '$lib/components/updatehanzi.svelte';

	interface THanzi {
		id: string;
		character: string;
		pinyin: string;
		meaning: string;
		category: string | null;
	}

	let { data } = $props();
	let selectedHanzi = $state<any | typeof data.result>(null);
	let showUpdate = $state(false);

	function openUpdate(hanzi: THanzi) {
		selectedHanzi = hanzi;
		showUpdate = true;
	}

	function closeModals() {
		showUpdate = false;
		selectedHanzi = null;
	}
</script>

<div class="mx-auto max-w-2xl">
	<div class="flex items-center justify-between">
		<a href="/hanzis" class="btn btn-link">Go back </a>
		<button class="btn btn-link" onclick={() => openUpdate(data.result)}>Edit</button>
	</div>
	<div class="hero -mt-20 h-screen">
		<div class="hero-content text-center">
			<div class="max-w-md space-y-3">
				{#if data.result.category}
					<div class="badge badge-outline badge-primary">{data.result.category}</div>
				{/if}
				<h1 class="text-9xl">{data.result.character}</h1>
				<p class="text-2xl">
					{data.result.pinyin}
				</p>
				<p class="text-2xl font-bold text-pretty text-primary">
					{data.result.meaning}
				</p>
			</div>
		</div>
	</div>
</div>

<!-- UPDATE MODAL -->
<Modal open={showUpdate} title="Edit Hanzi" onClose={closeModals}>
	{#if selectedHanzi}
		<Updatehanzi form={data.result} result={selectedHanzi} onSuccess={closeModals} />
	{/if}
</Modal>
