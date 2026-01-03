<script lang="ts">
	import { goto } from '$app/navigation';
	import { authClient } from '$lib/auth-client';

	const session = authClient.useSession();
	let isOpen = $state(false);

	function toggleMenu() {
		isOpen = !isOpen;
	}
</script>

<header class=" bg-base-100 px-2 py-4 shadow">
	<nav class="mx-auto flex max-w-4xl items-center justify-between">
		<a class="font-bold" href="/">Hanzi Tracking</a>

		<div
			class={`nav-links fixed 
        left-0 min-h-[40vh] bg-base-100 
        duration-500 md:static md:min-h-fit 
        ${isOpen ? 'top-[8%]' : '-top-full'} 
        z-50 flex w-full items-center px-5 md:w-auto`}
		>
			{#if $session.data}
				<ul class="flex flex-col gap-4 md:flex-row md:items-center md:gap-[4vw]">
					<li>
						<a class="text-base hover:text-gray-500" href="/hanzis" onclick={toggleMenu}>Hanzis</a>
					</li>
					<li><a class="hover:text-gray-500" href="/quiz" onclick={toggleMenu}>Quiz</a></li>
					<li>
						<a
							class="hover:text-gray-500"
							href="/quiz/review?mode=hanzi-to-pinyin"
							onclick={toggleMenu}>Review</a
						>
					</li>
				</ul>
			{/if}
		</div>

		<!-- BUTTON + MOBILE ICON -->
		<div class="flex items-center gap-6">
			<button class="cursor-pointer text-3xl md:hidden" aria-label="menu" onclick={toggleMenu}>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="lucide lucide-menu-icon lucide-menu"
					><path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" /></svg
				>
			</button>

			<button
				type="submit"
				onclick={async () => {
					await authClient.signOut();
					goto('/');
				}}
				aria-label="logout"
				class="btn btn-circle btn-ghost btn-sm"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="size-4"
					><path d="m16 17 5-5-5-5" /><path d="M21 12H9" /><path
						d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
					/></svg
				>
			</button>
		</div>
	</nav>
</header>
