<script lang="ts">
	let { open, title, onClose, children } = $props<{
		open: boolean;
		title: string;
		onClose: () => void;
		children: () => any;
	}>();
</script>

<dialog class="modal modal-bottom sm:modal-middle" class:modal-open={open}>
	<div class="modal-box">
		<form method="dialog">
			<button class="btn absolute top-2 right-2 btn-circle btn-ghost btn-sm" onclick={onClose}
				>✕</button
			>
		</form>
		<h3 class="mb-4 text-lg font-bold">{title}</h3>
		{@render children()}
	</div>
</dialog>
