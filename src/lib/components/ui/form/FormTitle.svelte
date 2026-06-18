<script lang="ts">
	import { Popover, PopoverContent, PopoverTrigger } from '$lib/components/ui/popover';
	import { Button } from '$lib/components/ui/button';
	import { CardHeader, CardTitle } from '../card';
	import type { Snippet } from 'svelte';
	import type { RemoteFormIssue } from '@sveltejs/kit';
	let { issues, children }: { issues: RemoteFormIssue[] | undefined; children: Snippet } = $props();
</script>

<CardHeader class="group-[.card-content]:px-0 flex justify-between items-center h-10 ">
	<CardTitle class="text-lg">
		{@render children()}
	</CardTitle>
	<Popover>
		<PopoverTrigger>
			{#snippet child({ props })}
				<Button
					{...props}
					size="sm"
					variant="ghost"
					class="border border-destructive {issues ? 'block' : 'hidden'}"
				>
					{issues?.length} Errors
				</Button>
			{/snippet}
		</PopoverTrigger>
		<PopoverContent class="w-fit">
			<span class="font-bold text-lg">Errors</span>
			<ul class="space-y-2 mt-3">
				{#each issues as issue}
					<li class="flex gap-x-2">
						<SquareX class="stroke-destructive" />
						<span>{issue.message}</span>
					</li>
				{/each}
			</ul>
		</PopoverContent>
	</Popover>
</CardHeader>
