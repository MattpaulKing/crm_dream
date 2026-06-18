<script lang="ts">
	import { Form, FormButtons, FormFields, FormTitle } from '$lib/components/ui/form';
	import { Field, Label } from '$lib/components/ui/field';
	import { NativeSelect, NativeSelectOption } from '$lib/components/ui/native-select';
	import { Combobox } from '$lib/components/ui/combobox';
	import { Input } from '$lib/components/ui/input';
	import type { groupUserCreate } from '../rpc/groupUserCreate.remote';
	import type { groupUsers, groups as IGroups, users as IUsers } from '$src/lib/schemas';
	import type { Nullable } from '$lib';
	import type { groupUserUpdate } from '../rpc/groupUserUpdate.remote';

	let {
		form,
		initData,
		lookups
	}: {
		form: typeof groupUserCreate | typeof groupUserUpdate;
		initData?: Nullable<Partial<Omit<typeof groupUsers.$inferSelect, 'createdAt'>>>;
		lookups: { groups: (typeof IGroups.$inferSelect)[]; users: (typeof IUsers.$inferSelect)[] };
	} = $props();

	let { fields } = $derived(form);

	let userLookups = $derived.by(() =>
		lookups.users.map((user) => ({
			value: user.id,
			label: `${user.firstName} ${user.lastName}`
		}))
	);
	const roles = [
		{ id: 'manager', label: 'manager' },
		{ id: 'pma', label: 'pma' },
		{ id: 'fls', label: 'fls' }
	];
</script>

<Form {form} successMsg="Success" class="lg:min-w-md w-fit">
	<FormTitle issues={fields.allIssues()}
		>{fields.id.value() ? 'Edit ' : 'Add '} Group Member</FormTitle
	>
	<FormFields class="grid grid-cols-2 gap-x-4">
		<Input {...fields.id.as('hidden', fields.id.value() ?? crypto.randomUUID())} />
		<Field issues={fields.groupId.issues()}>
			<Label>Group</Label>
			<NativeSelect {...fields.groupId.as('select', initData?.groupId ?? lookups.groups[0].id)}>
				{#each lookups.groups as group, i}
					{#if i === 0}
						<NativeSelectOption value={undefined}>Select a Group</NativeSelectOption>
					{/if}
					<NativeSelectOption value={group.id}>{group.label}</NativeSelectOption>
				{/each}
			</NativeSelect>
		</Field>
		<Field issues={fields.role.issues()}>
			<Label>Role</Label>
			<NativeSelect {...fields.role.as('select', initData?.role ?? roles[0].id)}>
				{#each roles as role, i}
					{#if i === 0}
						<NativeSelectOption value={undefined}>Select a Role</NativeSelectOption>
					{/if}
					<NativeSelectOption value={role.id}>{role.label}</NativeSelectOption>
				{/each}
			</NativeSelect>
		</Field>
		<Field issues={fields.userId.issues()} class="col-span-2">
			<Label>User</Label>
			<input {...fields.userId.as('text', initData?.userId ?? '')} hidden />
			<Combobox
				value={form.fields.userId.value()}
				onValueChange={(id) => form.fields.userId.set(id)}
				lookups={userLookups}
				placeholder="Search users..."
				emptyText="User wasn't found"
			/>
		</Field>
	</FormFields>
	<FormButtons {form} />
</Form>
