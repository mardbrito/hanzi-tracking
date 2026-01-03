<script lang="ts">
	import Navbar from '$lib/components/navbar.svelte';

	let { children } = $props();
</script>

<div class="bg-base-200 font-sans">
	<Navbar />
	{@render children()}
</div>
