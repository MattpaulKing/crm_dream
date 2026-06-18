<script lang="ts">
	import type { ComponentProps, Snippet } from 'svelte';
	import ArrowUpDownIcon from '@lucide/svelte/icons/arrow-up-down';
	import { Button } from '$lib/components/ui/button/index.js';

	let {
		variant = 'ghost',
		children,
		...restProps
	}: ComponentProps<typeof Button> & { children: Snippet } = $props();
</script>

<Button {variant} {...restProps}>
	<ArrowUpDownIcon class="ms-2" />
	{@render children()}
</Button>
