<script lang="ts" generics="T extends { value: string, label: string }">
	import { tick } from 'svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { cn } from '$lib/utils.js';
	import { Popover, PopoverTrigger, PopoverContent } from '../popover';
	import {
		Command,
		CommandEmpty,
		CommandGroup,
		CommandInput,
		CommandItem,
		CommandList
	} from '../command';
	import { CheckIcon, ChevronsUpDownIcon } from '@lucide/svelte';

	let {
		value = $bindable(''),
		lookups,
		placeholder,
		emptyText,
		onValueChange
	}: {
		value?: string;
		lookups: T[];
		placeholder: string;
		emptyText: string;
		onValueChange: (id: string) => void;
	} = $props();

	let open = $state(false);
	let triggerRef = $state<HTMLButtonElement>(null!);

	const selectedValue = $derived(lookups.find((lookup) => lookup.value === value)?.label);

	// We want to refocus the trigger button when the user selects
	// an item from the list so users can continue navigating the
	// rest of the form with the keyboard.
	function closeAndFocusTrigger() {
		open = false;
		tick().then(() => {
			triggerRef.focus();
		});
	}
</script>

<Popover bind:open>
	<PopoverTrigger bind:ref={triggerRef}>
		{#snippet child({ props })}
			<Button
				{...props}
				variant="outline"
				class="w-50 justify-between"
				role="combobox"
				aria-expanded={open}
			>
				{selectedValue ?? placeholder}
				<ChevronsUpDownIcon class="opacity-50" />
			</Button>
		{/snippet}
	</PopoverTrigger>
	<PopoverContent class="w-50 p-0">
		<Command>
			<CommandInput {placeholder} />
			<CommandList>
				<CommandEmpty>{emptyText}</CommandEmpty>
				<CommandGroup value="id">
					{#each lookups as lookup (lookup.value)}
						<CommandItem
							value={lookup.label}
							onSelect={() => {
								value = lookup.value;
								onValueChange(lookup.value);
								closeAndFocusTrigger();
							}}
						>
							<CheckIcon class={cn(value !== lookup.value && 'text-transparent')} />
							{lookup.label}
						</CommandItem>
					{/each}
				</CommandGroup>
			</CommandList>
		</Command>
	</PopoverContent>
</Popover>
