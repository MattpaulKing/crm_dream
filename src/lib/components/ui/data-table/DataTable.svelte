<script lang="ts" generics="TData extends Record<string, unknown>, TValue">
	import type { Table as TableState } from '@tanstack/table-core';
	import { FlexRender } from '$lib/components/ui/data-table/index.js';
	import {
		Table,
		TableBody,
		TableCell,
		TableHeader,
		TableHead,
		TableRow
	} from '$lib/components/ui/table';
	import { ChevronRightIcon } from '@lucide/svelte';
	import { Button } from '../button';

	let { table }: { table: TableState<TData> } = $props();

	// svelte-ignore state_referenced_locally
	table.setGrouping(['groupLabel']);
	// svelte-ignore state_referenced_locally
	let columns = table.getAllColumns();
</script>

<div class="rounded-md border">
	<Table>
		<TableHeader>
			{#each table.getHeaderGroups() as headerGroup (headerGroup.id)}
				<TableRow>
					{#each headerGroup.headers as header (header.id)}
						<TableHead colspan={header.colSpan}>
							{#if !header.isPlaceholder}
								<FlexRender
									content={header.column.columnDef.header}
									context={header.getContext()}
								/>
							{/if}
						</TableHead>
					{/each}
				</TableRow>
			{/each}
		</TableHeader>
		<TableBody>
			{#each table.getRowModel().rows as row (row.id)}
				<TableRow data-state={row.getIsSelected() && 'selected'}>
					{#each row.getVisibleCells() as cell (cell.id)}
						<TableCell>
							{#if cell.getIsGrouped()}
								<div class="grid gris-cols-[auto_1fr] gap-x-1 place-items-center justify-start">
									<Button size="icon-sm" variant="ghost" onclick={row.getToggleExpandedHandler()}>
										<ChevronRightIcon class={row.getIsExpanded() ? 'rotate-90' : ''} />
									</Button>
									<FlexRender content={cell.column.columnDef.cell} context={cell.getContext()} />
									<span class="col-start-2 text-xs text-foreground/70 justify-self-start pl-1">
										{row.subRows.length}
										{row.subRows.length === 1 ? 'Row' : 'Rows'}
									</span>
								</div>
							{:else if cell.getIsAggregated()}
								<FlexRender
									content={cell.column.columnDef.aggregatedCell ?? cell.column.columnDef.cell}
									context={cell.getContext()}
								/>
							{:else if cell.getIsPlaceholder()}
								<div class="hidden"></div>
							{:else}
								<FlexRender content={cell.column.columnDef.cell} context={cell.getContext()} />
							{/if}
						</TableCell>
					{/each}
				</TableRow>
			{:else}
				<TableRow>
					<TableCell colspan={columns.length} class="h-24 text-center">No results.</TableCell>
				</TableRow>
			{/each}
		</TableBody>
	</Table>
</div>
