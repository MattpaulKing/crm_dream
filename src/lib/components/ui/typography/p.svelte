<script lang="ts">
	import type { Snippet } from 'svelte';

	let { class: className, children }: { class?: string; children: Snippet } = $props();
</script>

<p class="{className} leading-7 [&:not(:first-child)]:mt-6">
	{@render children()}
</p>
