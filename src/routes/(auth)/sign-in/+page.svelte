<script lang="ts">
	import { signIn } from '$lib/auth-client';
	import { writable } from 'svelte/store';

	const email = writable('');
	const password = writable('');

	const handleSignIn = async () => {
		await signIn.email(
			{
				email: $email,
				password: $password,
				callbackURL: '/'
			},
			{
				onError(context) {
					alert(context.error.message);
				}
			}
		);
	};
</script>

<div class="flex h-screen flex-col items-center justify-center px-4">
	<div class="sm:mx-auto sm:w-xs">
		<h2 class="mt-10 text-2xl/9 font-bold tracking-tight text-gray-900">login</h2>
	</div>
	<form class="my-6 flex w-xs flex-col space-y-4">
		<label for="email" class="block text-sm/6 font-medium text-gray-400">Email</label>
		<input
			type="email"
			placeholder="your@email.com"
			required
			bind:value={$email}
			class="input-bordered input w-full"
		/>

		<label for="password" class="block text-sm/6 font-medium text-gray-400">Password</label>
		<input type="password" required bind:value={$password} class="input" />

		<button onclick={handleSignIn} class="btn mt-2 btn-neutral">Login</button>
		<p class="mt-2 text-center text-sm text-gray-400">
			Don't have an account? <a
				href="/sign-up"
				class="text-sm font-semibold text-gray-500 underline">Sign up</a
			>
		</p>
	</form>
</div>
