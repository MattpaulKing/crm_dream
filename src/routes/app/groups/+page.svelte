<script lang="ts">
	import { Button } from '$lib/components/ui/button/index.js';
	import {
		Card,
		CardAction,
		CardContent,
		CardHeader,
		CardTitle
	} from '$lib/components/ui/card/index.js';
	import { EllipsisIcon, FileSpreadsheetIcon, PlusIcon } from '@lucide/svelte';
	import {
		groupUsersGet,
		GroupForm,
		groupCreate,
		groupTypesGet,
		groupUsersTableColumnsCreate,
		type GroupUsersTableFilterOptions,
		isGroupActionPermitted
	} from './lib/index.js';
	import { DataTable, DataTableProvider } from '$lib/components/ui/data-table/index.js';
	import { Dialog, DialogContent, dialogContextCreate } from '$lib/components/ui/dialog/index.js';
	import { page } from '$app/state';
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

	let dialog = dialogContextCreate();
	let user = getUser();

	groupCreate.enhance(async (form) => {
		try {
			if ((await form.submit()) && form.result) {
				user.groups.push(form.result.data);
			}
		} catch (e) {
			console.log(e);
		}
	});

	async function openGroupCreateDialog() {
		dialog.add({
			component: GroupForm,
			props: {
				form: groupCreate,
				lookups: {
					groupType: await groupTypesGet().then((groupTypes) =>
						groupTypes.map(({ groupType }) => ({ id: groupType, label: groupType }))
					)
				}
			},
			href: `${page.url.pathname}?dialog=form&form=groupCreate`
		});
	}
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
		{...await groupUsersGet().then((groupUsers) => {
			let filters: GroupUsersTableFilterOptions = {
				groupLabel: Array.from(new Set(groupUsers.map(({ groupLabel }) => groupLabel))),
				role: Array.from(new Set(groupUsers.map(({ role }) => role)))
			};
			return {
				data: groupUsers,
				columns: groupUsersTableColumnsCreate(filters)
			};
		})}
	>
		{#snippet child({ table })}
			<Card class="lg:max-w-3xl">
				<CardHeader>
					<CardTitle class="text-nowrap text-lg font-bold">
						<h1 class="text-2xl font-bold">Groups</h1>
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
									<DropdownMenuLabel>Groups</DropdownMenuLabel>
									{#if isGroupActionPermitted({ user, action: 'groupCreate' })}
										<DropdownMenuItem onclick={async () => openGroupCreateDialog()}>
											<PlusIcon />
											<span class="">Group</span>
										</DropdownMenuItem>
									{/if}
									<DropdownMenuItem
										onclick={() => {
											exportTable({
												filename: 'Group Users.csv',
												rows: table.getGroupedRowModel().rows.map(({ original: row }) => ({
													'Group Label': row.groupLabel,
													'First Name': row.firstName,
													'Last Name': row.lastName,
													Role: row.role
												}))
											});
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
