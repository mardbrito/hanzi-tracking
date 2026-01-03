<script lang="ts">
	import Create from '$lib/components/create.svelte';

	let props = $props();
</script>

<div class="mx-auto max-w-3xl">
	<Create data={props.data.form} />
</div>
