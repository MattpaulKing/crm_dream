<script lang="ts">
	import type { Snippet } from 'svelte';

	let { class: className, children }: { class?: string; children: Snippet } = $props();
</script>

<ul class="{className} ms-6 list-disc [&>li]:mt-2">
	{@render children()}
</ul>
