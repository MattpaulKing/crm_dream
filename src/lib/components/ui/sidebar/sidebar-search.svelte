<script lang="ts" generics="T extends Record<string, unknown> & { id: string }">
	import { Debounced } from 'runed';
	import { SidebarMenuButton, SidebarMenuItem } from '$src/lib/components/ui/sidebar';
	import { SearchIcon } from '@lucide/svelte';
	import { Command, CommandEmpty, CommandInput, CommandList } from '$src/lib/components/ui/command';
	import { Dialog, DialogContent, DialogTrigger } from '$src/lib/components/ui/dialog';
	import { Skeleton } from '$src/lib/components/ui/skeleton';
	import type { RemoteQueryFunction } from '@sveltejs/kit';
	import type { Snippet } from 'svelte';

	type SearchFn = RemoteQueryFunction<string, T[]>;

	let {
		searchFn,
		child
	}: {
		searchFn: SearchFn;
		child: Snippet<
			[{ item: Awaited<ReturnType<SearchFn>>[number]; props: { onSelect: () => void } }]
		>;
	} = $props();

	let value = $state('');
	const debounced = new Debounced(() => value, 500);
	let result = $derived(debounced.current ? await searchFn(debounced.current) : []);
	let open = $state(false);

	let itemProps = {
		onSelect: () => {
			open = false;
			value = '';
		}
	};
</script>

<SidebarMenuItem>
	<Dialog bind:open>
		<DialogTrigger>
			{#snippet child({ props })}
				<SidebarMenuButton {...props}>
					<SearchIcon size={8} />
					<span class="text-base">Search Referrals</span>
				</SidebarMenuButton>
			{/snippet}
		</DialogTrigger>

		<DialogContent class="min-h-40">
			<Command>
				<CommandInput>
					{#snippet child({ props })}
						<input bind:value {...props} />
					{/snippet}
				</CommandInput>
				<CommandList class="mt-2">
					{#if debounced.pending}
						{#each { length: 2 } as _}
							<Skeleton class="h-6 mb-2"></Skeleton>
						{/each}
					{:else if result.length > 0}
						{#each result as item (item.id)}
							{@render child({ item, props: itemProps })}
						{/each}
					{:else}
						<CommandEmpty>No referrals found</CommandEmpty>
					{/if}
				</CommandList>
			</Command>
		</DialogContent>
	</Dialog>
</SidebarMenuItem>
