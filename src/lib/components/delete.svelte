<script lang="ts">
	import { enhance } from '$app/forms';

	let { id } = $props();
</script>

<form method="post" action="?/delete" use:enhance>
	<input type="hidden" name="id" bind:value={id} />
	<button class="btn text-error btn-ghost btn-xs"> Delete </button>
</form>
