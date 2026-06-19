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
		groupUserDelete,
		groupsGet,
		usersGet,
		GroupUsersForm,
		groupUserUpdate,
		groupUsersGet
	} from '..';
	import { dialogContextGet } from '$lib/components/ui/dialog';
	import { page } from '$app/state';

	let { groupUserId, groupId, id, create, read, update, delete }: Awaited<ReturnType<typeof groupUsersGet>>[number] =
		$props();
	let dialog = dialogContextGet();
	async function openGroupUserUpdateDialog() {
		return dialog.add({
			component: GroupUsersForm,
			props: {
				form: groupUserUpdate,
				initData: {
					id: groupUserId,
					userId: id,
					groupId,
					create,
          read,
          update,
          delete
				},
				lookups: {
					users: await usersGet(),
					groups: await groupsGet({})
				}
			},
			href: `${page.url.pathname}?dialog=true`
		});
	}
	let groupUserDeleteForm = groupUserDelete.for(crypto.randomUUID());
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
			<DropdownMenuItem onclick={async () => await openGroupUserUpdateDialog()}>
				<UserPenIcon />
				Edit User Permissions
			</DropdownMenuItem>
			<form {...groupUserDeleteForm}>
				<DropdownMenuItem variant="destructive">
					{#snippet child({ props })}
						<Button {...props} name="id" type="submit" variant="ghost" value={groupUserId}>
							<UserRoundXIcon />
							Remove user from group
						</Button>
					{/snippet}
				</DropdownMenuItem>
			</form>
		</DropdownMenuGroup>
		<DropdownMenuSeparator />
	</DropdownMenuContent>
</DropdownMenu>
