<script lang="ts">
	import { Button } from '$lib/components/ui/button/index.js';
	import {
		Card,
		CardAction,
		CardContent,
		CardHeader,
		CardTitle
	} from '$lib/components/ui/card/index.js';
	import { EllipsisIcon, FileSpreadsheetIcon } from '@lucide/svelte';
	import { usersAccessGetFlat } from './lib/index.js';
	import { DataTable, DataTableProvider } from '$lib/components/ui/data-table/index.js';
	import { Dialog, DialogContent, dialogContextCreate } from '$lib/components/ui/dialog/index.js';
	import {
		DropdownMenu,
		DropdownMenuContent,
		DropdownMenuGroup,
		DropdownMenuItem,
		DropdownMenuLabel,
		DropdownMenuTrigger
	} from '$lib/components/ui/dropdown-menu/index.js';
	import { exportTable } from '$src/lib/index.js';
	import { getUser } from './lib/state-global/userCtx.svelte.js';
	import { usersAccessTableColumnsCreate } from './lib/components/usersAccessTableColumns.js';
	import { accessTypesSchema } from './lib/schema/index.js';

	let dialog = dialogContextCreate();
	let user = getUser();

	let usersAccessRows = $derived(await usersAccessGetFlat());
	let usersAccessFilters = $derived.by(() => {
		let accessTypeLabels = Array.from(new Set(usersAccessRows.map((row) => row.label))) as string[];
		return {
			accessTypeLabels,
			accessTypes: accessTypesSchema.entries.accessType.options
		};
	});
</script>

<Dialog
	bind:open={dialog.open}
	onOpenChange={(open) => {
		if (!open) dialog.remove();
	}}
>
	<DialogContent>
		{#if dialog.open}
			{@const { component: Form, props } = dialog.getComponentAndProps()}
			<Form {...props} />
		{/if}
	</DialogContent>
</Dialog>

<div class="flex flex-col w-full h-full">
	<DataTableProvider
		data={usersAccessRows}
		columns={usersAccessTableColumnsCreate(usersAccessFilters)}
	>
		{#snippet child({ table })}
			<Card class="lg:max-w-3xl">
				<CardHeader>
					<CardTitle class="text-nowrap text-lg font-bold">
						<h1 class="text-2xl font-bold">User Access</h1>
					</CardTitle>
					<CardAction>
						<DropdownMenu>
							<DropdownMenuTrigger>
								{#snippet child({ props })}
									<Button {...props} variant="ghost" size="icon" class="relative size-8 p-0">
										<span class="sr-only">Open menu</span>
										<EllipsisIcon />
									</Button>
								{/snippet}
							</DropdownMenuTrigger>
							<DropdownMenuContent>
								<DropdownMenuGroup>
									<DropdownMenuLabel>User Access</DropdownMenuLabel>
									<DropdownMenuItem
										onclick={() => {
											exportTable({
												filename: 'Users Access.csv',
												rows: []
											});
											//TODO: fix rows
										}}
									>
										<FileSpreadsheetIcon />
										<span class="">Export Data</span>
									</DropdownMenuItem>
								</DropdownMenuGroup>
							</DropdownMenuContent>
						</DropdownMenu>
					</CardAction>
				</CardHeader>
				<CardContent class="">
					<DataTable {table} />
				</CardContent>
			</Card>
		{/snippet}
	</DataTableProvider>
</div>
