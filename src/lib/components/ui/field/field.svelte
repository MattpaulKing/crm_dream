<script lang="ts" module>
	import { tv, type VariantProps } from 'tailwind-variants';

	export const fieldVariants = tv({
		base: 'group/field data-[invalid=true]:text-destructive flex w-full gap-3',
		variants: {
			orientation: {
				vertical: 'flex-col [&>*]:w-full [&>.sr-only]:w-auto',
				horizontal: [
					'flex-row items-center',
					'[&>[data-slot=field-label]]:flex-auto',
					'has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px'
				],
				responsive: [
					'flex-col @md/field-group:flex-row @md/field-group:items-center [&>*]:w-full @md/field-group:[&>*]:w-auto [&>.sr-only]:w-auto',
					'@md/field-group:[&>[data-slot=field-label]]:flex-auto',
					'@md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px'
				]
			}
		},
		defaultVariants: {
			orientation: 'vertical'
		}
	});

	export type FieldOrientation = VariantProps<typeof fieldVariants>['orientation'];
</script>

<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils.js';
	import type { HTMLAttributes } from 'svelte/elements';
	import { Tooltip, TooltipContent, TooltipTrigger } from '../tooltip';
	import type { RemoteFormIssue } from '@sveltejs/kit';

	let {
		ref = $bindable(null),
		issues,
		class: className,
		orientation = 'vertical',
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		issues?: RemoteFormIssue[] | undefined;
		orientation?: FieldOrientation;
	} = $props();
</script>

<Tooltip delayDuration={200}>
	<TooltipTrigger>
		{#snippet child({ props })}
			<div
				bind:this={ref}
				role="group"
				data-slot="field"
				data-orientation={orientation}
				class={cn(fieldVariants({ orientation }), className)}
				{...restProps}
				{...props}
			>
				{@render children?.()}
				{#if issues}
					<TooltipContent
						side="bottom"
						class="border border-destructive text-sm bg-card text-foreground"
						arrowClasses="border-r border-b border-destructive bg-card"
					>
						{issues?.map(({ message }) => message).join(', ')}
					</TooltipContent>
				{/if}
			</div>
		{/snippet}
	</TooltipTrigger>
</Tooltip>
