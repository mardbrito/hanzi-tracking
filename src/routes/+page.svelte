<script lang="ts">
	import { authClient } from '$lib/auth-client';

	const session = authClient.useSession();
</script>

<div class="hero min-h-screen bg-base-100">
	<div class="hero-content">
		<div class="max-w-md text-center">
			<h1 class="text-4xl font-bold">Welcome to Hanzi Tracking</h1>
			<p class="py-6 text-gray-400">Your hanzi learning way!</p>
			{#if $session.data}
				<a href="/hanzis" class="btn btn-wide btn-primary">Go to your hanzis</a>
			{:else}
				<a href="/sign-in" class="btn btn-wide btn-primary">Login</a>
			{/if}
		</div>
	</div>
</div>
