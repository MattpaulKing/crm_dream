<script lang="ts" generics="TData, TValue">
	import { ChevronDownIcon, XIcon } from '@lucide/svelte';
	import { Button } from '../button';
	import {
		DropdownMenu,
		DropdownMenuCheckboxGroup,
		DropdownMenuCheckboxItem,
		DropdownMenuContent,
		DropdownMenuGroup,
		DropdownMenuItem,
		DropdownMenuLabel,
		DropdownMenuSeparator,
		DropdownMenuTrigger
	} from '../dropdown-menu';
	import { GroupButton, SortButton, type ColumnFilterFns } from '.';
	import { Input } from '../input';
	import type { ComponentProps } from 'svelte';
	import type { Column } from '@tanstack/table-core';
	import { Field, Label } from '../field';

	let {
		label,
		col,
		filterType,
		filterValues,
		variant = 'ghost',
		...restProps
	}: {
		label: string;
		col: Column<TData, TValue>;
		filterType?: ColumnFilterFns;
		filterValues?: string[];
	} & ComponentProps<typeof Button> = $props();

	let open = $state(false);
	let searchValue = $state('');
	let startDateRange = $state<string>();
	let endDateRange = $state<string>();
	let toggleGrouping = $derived(col.getToggleGroupingHandler());
	let sortHandler = $derived(col.getToggleSortingHandler());
	let toggleSorting = (e: MouseEvent) => {
		sortDir = sortDir === 'Ascending' ? 'Descending' : 'Ascending';
		return sortHandler?.(e);
	};

	let sortDir = $state<'Ascending' | 'Descending'>(
		col.getFirstSortDir() === 'asc' ? 'Ascending' : 'Descending'
	);
	function resetColState() {
		searchValue = '';
		startDateRange = undefined;
		endDateRange = undefined;
		col.setFilterValue([]);
	}
	function setDateRangeFilter() {
		col.setFilterValue([
			startDateRange ? new Date(startDateRange) : undefined,
			endDateRange ? new Date(endDateRange) : undefined
		]);
	}
</script>

<DropdownMenu bind:open>
	<DropdownMenuTrigger>
		{#snippet child({ props })}
			<Button
				class={open || col.getIsSorted() || col.getIsFiltered() || col.getIsGrouped()
					? 'text-blue-500'
					: ''}
				{variant}
				{...props}
				{...restProps}
			>
				{label}
				<ChevronDownIcon class="{open ? 'rotate-90 stroke-blue-500' : ''} transition-all" />
			</Button>
		{/snippet}
	</DropdownMenuTrigger>
	<DropdownMenuContent class="min-w-48">
		<DropdownMenuGroup class="[&>button]:w-full [&>button]:justify-start [&>button]:items-start">
			<DropdownMenuLabel>Actions</DropdownMenuLabel>
			{#if col.getCanGroup()}
				<DropdownMenuItem>
					{#snippet child({ props })}
						<GroupButton class="" variant="ghost" {...props} onclick={toggleGrouping}>
							{!col.getIsGrouped?.() ? 'Enable ' : 'Disable '} Grouping
						</GroupButton>
					{/snippet}
				</DropdownMenuItem>
			{/if}
			{#if col.getCanSort()}
				<DropdownMenuItem>
					{#snippet child({ props })}
						<SortButton class="" variant="ghost" {...props} onclick={toggleSorting}>
							Sort {sortDir}
						</SortButton>
					{/snippet}
				</DropdownMenuItem>
			{/if}
		</DropdownMenuGroup>
		<DropdownMenuSeparator></DropdownMenuSeparator>
		<DropdownMenuGroup class={col.getCanFilter() ? 'block' : 'hidden'}>
			<DropdownMenuLabel class="inline-flex justify-between w-full">Filters</DropdownMenuLabel>
			<div class="m-2">
				{#if filterType === 'includesString'}
					<Input
						bind:value={searchValue}
						placeholder="Search {label}..."
						oninput={() => col.setFilterValue(searchValue)}
					/>
				{:else if filterType === 'arrIncludesSome' && filterValues}
					<DropdownMenuCheckboxGroup
						onValueChange={(values) => {
							col.setFilterValue(values);
						}}
					>
						{#each filterValues as filterValue}
							<DropdownMenuCheckboxItem
								value={filterValue}
								closeOnSelect={false}
								class="capitalize"
							>
								{filterValue}
							</DropdownMenuCheckboxItem>
						{/each}
					</DropdownMenuCheckboxGroup>
				{:else if filterType === 'dateRange'}
					<Field>
						<Label>Start Range</Label>
						<Input type="date" bind:value={startDateRange} oninput={setDateRangeFilter} />
					</Field>

					<Field class="mt-4">
						<Label>End Range</Label>
						<Input type="date" bind:value={endDateRange} oninput={setDateRangeFilter} />
					</Field>
				{/if}
			</div>
		</DropdownMenuGroup>
		<DropdownMenuSeparator />
		<DropdownMenuGroup>
			<DropdownMenuItem closeOnSelect={false} variant="destructive" onclick={resetColState}>
				<XIcon />
				Reset
			</DropdownMenuItem>
		</DropdownMenuGroup>
	</DropdownMenuContent>
</DropdownMenu>
