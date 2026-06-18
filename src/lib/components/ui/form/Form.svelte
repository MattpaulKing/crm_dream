<script
	lang="ts"
	generics="T extends RemoteFormInput, R extends {
			fields: { id: RemoteFormField<string> };
			result?: { success: boolean, id: string };
		}"
>
	import { Card } from '$lib/components/ui/card';
	import { toast } from 'svelte-sonner';
	import { getToasts } from '../toast/toastCtx.svelte';
	import type { Snippet } from 'svelte';
	import type { RemoteForm, RemoteFormField, RemoteFormInput } from '@sveltejs/kit';
	import type { HTMLFormAttributes } from 'svelte/elements';
	let {
		form,
		successMsg,
		children,
		...formProps
	}: {
		form: Omit<RemoteForm<T, unknown> & R, 'for'>;
		successMsg: string;
		children: Snippet;
	} & HTMLFormAttributes = $props();

	let result = $derived(form.result);
	let toasts = getToasts();
	$effect(() => {
		if (result?.id && !toasts.includes(result.id)) {
			toast.success(successMsg, {
				id: result.id
				// class: 'bg-green-500'
			});
			toasts.push(result.id);
		}
	});
</script>

<form {...form} {...formProps} oninput={() => form.validate()}>
	<!-- NOTE: data-[state=open] creates no border when inside dialog -->
	<Card
		class="max-w-lg gap-y-4 data-[slot=card]:border-none data-[state=open]:border-none group-[.card-content]:border-none group-[.card-content]:px-0"
	>
		{@render children()}
	</Card>
</form>
