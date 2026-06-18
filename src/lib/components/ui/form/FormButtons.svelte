<script lang="ts" generics="T extends RemoteFormInput">
	import type { RemoteForm, RemoteFormInput } from '@sveltejs/kit';
	import type { Snippet } from 'svelte';
	import { Button } from '../button';
	import { Spinner } from '../spinner';
	let { form, children }: { form: Omit<RemoteForm<T, unknown>, 'for'>; children?: Snippet } =
		$props();
</script>

<div class="flex w-full mt-4 col-span-2 justify-between">
	{#if children}
		{@render children()}
	{:else}
		<div></div>
	{/if}

	<Button type="submit" class="">
		{#if form.pending}
			<Spinner />
		{:else}
			Submit
		{/if}
	</Button>
</div>
