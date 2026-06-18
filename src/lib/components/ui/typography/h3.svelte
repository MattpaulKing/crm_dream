<script lang="ts">
	import type { Snippet } from 'svelte';

	let { class: className, children }: { class?: string; children: Snippet } = $props();
</script>

<h3 class="scroll-m-20 text-2xl font-semibold tracking-tight {className}">
	{@render children()}
</h3>
