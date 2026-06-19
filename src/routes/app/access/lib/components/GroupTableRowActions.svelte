<script lang="ts">
	import EllipsisIcon from '@lucide/svelte/icons/ellipsis';
	import { Button } from '$lib/components/ui/button/index.js';
	import {
		DropdownMenu,
		DropdownMenuContent,
		DropdownMenuGroup,
		DropdownMenuItem,
		DropdownMenuLabel,
		DropdownMenuSeparator,
		DropdownMenuTrigger
	} from '$lib/components/ui/dropdown-menu';
	import { UserPenIcon, UserRoundXIcon } from '@lucide/svelte';
	import {
		GroupForm,
		groupUpdate,
		groupTypesGet,
		groupGet,
		GroupUsersForm,
		groupUserCreate,
		usersGet,
		groupsGet,
		isGroupActionPermitted
	} from '..';
	import { dialogContextGet } from '$lib/components/ui/dialog';
	import { page } from '$app/state';
	import { groupDelete } from '../rpc/groupDelete.remote';
	import { getUser } from '../state-global/userCtx.svelte';

	let { id }: { id: string } = $props();
	let dialog = dialogContextGet();
	let user = getUser();

	async function openGroupUpdateDialog() {
		return dialog.add({
			component: GroupForm,
			props: {
				form: groupUpdate,
				initData: await groupGet({ id }),
				lookups: {
					groupType: await groupTypesGet().then((groupTypes) =>
						groupTypes.map(({ groupType }) => ({ id: groupType, label: groupType }))
					)
				}
			},
			href: `${page.url.pathname}?dialog=true`
		});
	}
	async function openGroupUserCreateDialog() {
		dialog.add({
			component: GroupUsersForm,
			props: {
				form: groupUserCreate,
				initData: {
					groupId: id
				},
				lookups: {
					users: await usersGet(),
					groups: await groupsGet({})
				}
			},
			href: `${page.url.pathname}?dialog=true`
		});
	}
</script>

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
			<DropdownMenuLabel>Actions</DropdownMenuLabel>
			{#if isGroupActionPermitted({ user, groupId: id, action: 'groupUpdate' })}
				<DropdownMenuItem onclick={async () => await openGroupUpdateDialog()}>
					<UserPenIcon />
					Edit Group
				</DropdownMenuItem>
			{/if}
			{#if isGroupActionPermitted({ user, groupId: id, action: 'groupUserCreate' })}
				<DropdownMenuItem onclick={async () => await openGroupUserCreateDialog()}>
					<UserPenIcon />
					Add Member
				</DropdownMenuItem>
			{/if}
			{#if isGroupActionPermitted({ user, groupId: id, action: 'groupDelete' })}
				<form {...groupDelete}>
					<DropdownMenuItem variant="destructive">
						{#snippet child({ props })}
							<Button
								{...props}
								{...groupDelete.fields.id.as('button', id)}
								type="submit"
								variant="ghost"
							>
								<UserRoundXIcon />
								Delete Group
							</Button>
						{/snippet}
					</DropdownMenuItem>
				</form>
			{/if}
		</DropdownMenuGroup>
		<DropdownMenuSeparator />
	</DropdownMenuContent>
</DropdownMenu>
