<script lang="ts">
	import { Form, FormButtons, FormFields, FormTitle } from '$lib/components/ui/form';
	import { Field, Label } from '$lib/components/ui/field';
	import { Input } from '$lib/components/ui/input';
	import type { Lookup, Nullable } from '$lib';
	import type { groupCreate } from '../rpc/groupCreate.remote';
	import type { groupUpdate } from '../rpc/groupUpdate.remote';
	import type { groups } from '$src/lib/schemas';

	let {
		form,
		initData,
		lookups
	}: {
		form: typeof groupCreate | typeof groupUpdate;
		initData?: Nullable<Partial<Omit<typeof groups.$inferSelect, 'createdAt'>>>;
		lookups: { groupType: Lookup[] };
	} = $props();

	let { fields } = $derived(form);
</script>

<Form {form} successMsg="Success">
	<FormTitle issues={fields.allIssues()}>{fields.id.value() ? 'Edit ' : 'Add '} Group</FormTitle>
	<FormFields>
		<Field issues={fields.label.issues()}>
			<Label>Group Name</Label>
			<Input {...fields.label.as('text', initData?.label ?? '')} />
		</Field>
		<Field issues={fields.groupType.issues()}>
			<Label>Group Type</Label>
			<Input {...fields.groupType.as('text', initData?.groupType ?? '')} />
		</Field>
	</FormFields>
	<FormButtons {form} />
</Form>
