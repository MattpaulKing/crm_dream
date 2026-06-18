<script lang="ts">
	import type { ComponentProps, Snippet } from 'svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { BookCopyIcon } from '@lucide/svelte';

	let {
		variant = 'ghost',
		children,
		...restProps
	}: ComponentProps<typeof Button> & { children: Snippet } = $props();
</script>

<Button {variant} {...restProps}>
	<BookCopyIcon class="ms-2" />
	{@render children()}
</Button>
