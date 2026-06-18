<script lang="ts">
	import { slide } from 'svelte/transition';
	import { SidebarMenu } from '.';
	import { CollapsibleContent } from '../collapsible';
	import type { Snippet } from 'svelte';

	let { sidebarOpen, children }: { sidebarOpen: boolean; children: Snippet } = $props();
</script>

<CollapsibleContent forceMount>
	{#snippet child({ props: _, open })}
		{#if open || !sidebarOpen}
			<div
				data-slot="sidebar-group-content"
				data-sidebar="group-content"
				class="w-full text-sm"
				transition:slide={{ delay: 0 }}
			>
				<SidebarMenu>
					{@render children()}
				</SidebarMenu>
			</div>
		{/if}
	{/snippet}
</CollapsibleContent>
