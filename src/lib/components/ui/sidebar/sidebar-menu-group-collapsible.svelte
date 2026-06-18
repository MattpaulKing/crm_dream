<script lang="ts">
	import { SidebarGroup } from '.';
	import { Collapsible } from '$lib/components/ui/collapsible';
	import type { Snippet } from 'svelte';

	let { children, open = $bindable(true) }: { children: Snippet; open?: boolean } = $props();
</script>

<Collapsible bind:open class="group/collapsible">
	<SidebarGroup>
		{@render children()}
	</SidebarGroup>
</Collapsible>
