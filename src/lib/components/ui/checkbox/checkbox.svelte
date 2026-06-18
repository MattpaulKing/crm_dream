<script lang="ts">
	import { CheckIcon } from '@lucide/svelte';
	import type { RemoteFormField } from '@sveltejs/kit';
	import type { HTMLInputAttributes } from 'svelte/elements';

	let { field, ...restProps }: { field: RemoteFormField<boolean> } & HTMLInputAttributes = $props();
</script>

<div class="relative flex flex-col items-start justify-center w-fit">
	<input
		class="size-5 appearance-none border border-input checked:bg-foreground rounded-sm"
		{...field.as('checkbox')}
		{...restProps}
	/>
	<CheckIcon
		class="{field.value()
			? 'block'
			: 'hidden'} left-0.5 top-0.5 absolute size-4 stroke-4 stroke-black peer-checked:block"
	/>
</div>
