<script lang="ts">
	import { goto } from '$app/navigation';
	import { signUp } from '$lib/auth-client';
	import { writable } from 'svelte/store';

	const firstName = writable('');
	const lastName = writable('');
	const email = writable('');
	const password = writable('');

	const handleSignUp = async () => {
		const user = {
			firstName: $firstName,
			lastName: $lastName,
			email: $email,
			password: $password
		};
		await signUp.email({
			email: user.email,
			password: user.password,
			name: `${user.firstName} ${user.lastName}`,
			callbackURL: '/',
			fetchOptions: {
				onSuccess() {
					alert('Your account has been created.');
					goto('/');
				},
				onError(context) {
					alert(context.error.message);
				}
			}
		});
	};
</script>

<div class="flex h-screen flex-col items-center justify-center px-4">
	<div class="sm:mx-auto sm:w-xs">
		<h2 class="mt-10 text-2xl/9 font-bold tracking-tight text-gray-900">Create your account</h2>
	</div>
	<form class="my-6 flex w-xs flex-col space-y-2">
		<div class="grid grid-cols-2 gap-0.5">
			<div>
				<label for="first-name" class="block text-sm/6 font-medium text-gray-400">First Name</label>
				<input
					id="first-name"
					type="text"
					name="firstname"
					required
					bind:value={$firstName}
					class="input-bordered input w-full"
				/>
			</div>
			<div>
				<label for="last-name" class="block text-sm/6 font-medium text-gray-400">Last Name</label>
				<input
					id="last-name"
					type="text"
					name="lastname"
					required
					bind:value={$lastName}
					class="input-bordered input w-full"
				/>
			</div>
		</div>

		<label for="email" class="block text-sm/6 font-medium text-gray-400">Email</label>
		<input
			id="email"
			type="email"
			name="email"
			required
			autocomplete="email"
			bind:value={$email}
			class="input-bordered input w-full"
		/>

		<label for="password" class="block text-sm/6 font-medium text-gray-400">Password</label>
		<input
			id="password"
			type="password"
			name="password"
			required
			autocomplete="current-password"
			bind:value={$password}
			class="input-bordered input w-full"
		/>

		<button type="submit" onclick={handleSignUp} class="btn mt-2 btn-neutral">Create</button>
	</form>

	<p class="mt-2 text-center text-sm text-gray-400">
		Already has account?
		<a href="/sign-in" class="text-sm font-semibold text-gray-500 underline">Login now</a>
	</p>
</div>
