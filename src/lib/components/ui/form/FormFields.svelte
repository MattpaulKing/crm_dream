<script lang="ts">
	import type { Snippet } from 'svelte';
	import { CardContent } from '../card';

	let { class: classes, children }: { class?: string; children: Snippet } = $props();
</script>

<CardContent class="flex flex-col gap-y-6 group-[.card-content]:px-0 {classes ?? ''}">
	{@render children()}
</CardContent>
