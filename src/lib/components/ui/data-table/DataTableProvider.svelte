<script lang="ts" generics="TData extends Record<string, unknown>, TValue">
	import {
		getCoreRowModel,
		getExpandedRowModel,
		getGroupedRowModel,
		getSortedRowModel,
		getFilteredRowModel,
		type ColumnDef,
		type SortingState,
		type GroupingState,
		type ExpandedState,
		type ColumnFiltersState,
		type Table
	} from '@tanstack/table-core';
	import { createSvelteTable } from '$lib/components/ui/data-table/index.js';
	import type { Snippet } from 'svelte';

	type DataTableProps<TData, TValue> = {
		data: TData[];
		columns: ColumnDef<TData, TValue>[];
		child: Snippet<[{ table: Table<TData> }]>;
	};

	let { data, columns, child }: DataTableProps<TData, TValue> = $props();

	let sorting = $state<SortingState>([]);
	let grouping = $state<GroupingState>([]);
	let expanded = $state<ExpandedState>(true);
	let filtered = $state<ColumnFiltersState>([]);

	let table = createSvelteTable({
		get data() {
			return data;
		},
		//svelte-ignore state_referenced_locally
		columns,
		filterFromLeafRows: true,
		autoResetExpanded: false,
		enableSorting: true,
		enableSortingRemoval: false,
		getFilteredRowModel: getFilteredRowModel(),
		getCoreRowModel: getCoreRowModel(),
		getExpandedRowModel: getExpandedRowModel(),
		getGroupedRowModel: getGroupedRowModel(),
		getSortedRowModel: getSortedRowModel(),
		onSortingChange: (updater) => {
			if (typeof updater === 'function') {
				sorting = updater(sorting);
			} else {
				sorting = updater;
			}
		},
		onGroupingChange: (updater) => {
			if (typeof updater === 'function') {
				grouping = updater(grouping);
			} else {
				grouping = updater;
			}
		},
		onExpandedChange: (updater) => {
			if (typeof updater === 'function') {
				expanded = updater(expanded);
			} else {
				expanded = updater;
			}
		},
		onColumnFiltersChange: (updater) => {
			if (typeof updater === 'function') {
				filtered = updater(filtered);
			} else {
				filtered = updater;
			}
		},
		state: {
			get sorting() {
				return sorting;
			},
			get grouping() {
				return grouping;
			},
			get expanded() {
				return expanded;
			},
			get columnFilters() {
				return filtered;
			}
		}
	});
</script>

{@render child({ table })}
