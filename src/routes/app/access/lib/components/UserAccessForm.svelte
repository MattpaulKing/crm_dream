<script lang="ts">
	import { Form, FormButtons, FormFields, FormTitle } from '$lib/components/ui/form';
	import { Field, Label } from '$lib/components/ui/field';
	import { NativeSelect, NativeSelectOption } from '$lib/components/ui/native-select';
	import { Combobox } from '$lib/components/ui/combobox';
	import { Input } from '$lib/components/ui/input';
	import type { accessTypes, users as IUsers, usersAccess } from '$src/lib/schemas';
	import type { Nullable } from '$lib';
	import type { userAccessCreate } from '../rpc/userAccessCreate.remote';
	import type { userAccessUpdate } from '../rpc/userAccessUpdate.remote';
	import Checkbox from '$src/lib/components/ui/checkbox/checkbox.svelte';

	let {
		form,
		initData,
		lookups
	}: {
		form: typeof userAccessCreate | typeof userAccessUpdate;
		initData?: Nullable<Partial<Omit<typeof usersAccess.$inferSelect, 'createdAt'>>>;
		lookups: {
			accessTypes: (typeof accessTypes.$inferSelect)[];
			users: (typeof IUsers.$inferSelect)[];
		};
	} = $props();

	let { fields } = $derived(form);

	let userLookups = $derived.by(() =>
		lookups.users.map((user) => ({
			value: user.id,
			label: `${user.firstName} ${user.lastName}`
		}))
	);
</script>

<Form {form} successMsg="Success" class="lg:min-w-md w-fit">
	<FormTitle issues={fields.allIssues()}
		>{fields.id.value() ? 'Edit ' : 'Add '} User Access</FormTitle
	>
	<FormFields class="grid grid-cols-2 gap-x-4">
		<Input {...fields.id.as('hidden', fields.id.value() ?? crypto.randomUUID())} />
		<Field issues={fields.accessTypeId.issues()}>
			<Label>Group</Label>
			<NativeSelect {...fields.accessTypeId.as('select', initData?.accessTypeId ?? '')}>
				{#each lookups.accessTypes as accessType, i}
					{#if i === 0}
						<NativeSelectOption value={undefined}
							>Select the entity to add access to</NativeSelectOption
						>
					{/if}
					<NativeSelectOption value={accessType.id}>{accessType.label}</NativeSelectOption>
				{/each}
			</NativeSelect>
		</Field>
		<Field issues={fields.read.issues()}>
			<Label>Read</Label>
			<Checkbox field={fields.read} />
		</Field>
		<Field issues={fields.create.issues()}>
			<Label>Create</Label>
			<Checkbox field={fields.create} />
		</Field>

		<Field issues={fields.update.issues()}>
			<Label>Update</Label>
			<Checkbox field={fields.update} />
		</Field>

		<Field issues={fields.delete.issues()}>
			<Label>Delete</Label>
			<Checkbox field={fields.delete} />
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
