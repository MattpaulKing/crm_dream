<script lang="ts">
	import { ChevronDownIcon } from '@lucide/svelte';
	import { CollapsibleTrigger } from '../collapsible';
	import type { Snippet } from 'svelte';
	import { SidebarGroupLabel } from '.';

	let { children }: { children: Snippet } = $props();
</script>

<SidebarGroupLabel>
	{#snippet child({ props })}
		<CollapsibleTrigger {...props}>
			{@render children()}
			<ChevronDownIcon
				class="ms-auto transition-transform group-data-[state=open]/collapsible:rotate-180"
			/>
		</CollapsibleTrigger>
	{/snippet}
</SidebarGroupLabel>
