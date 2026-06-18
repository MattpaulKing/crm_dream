<script lang="ts">
	import { tick } from 'svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { cn, type Lookup } from '$lib/utils.js';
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
		values = $bindable([]),
		lookups,
		placeholder,
		emptyText,
		onValueChange
	}: {
		values?: string[];
		lookups: Lookup[];
		placeholder: string;
		emptyText: string;
		onValueChange: (ids: string[]) => void;
	} = $props();

	let open = $state(false);
	let triggerRef = $state<HTMLButtonElement>(null!);

	// We want to refocus the trigger button when the user selects
	// an item from the list so users can continue navigating the
	// rest of the form with the keyboard.
	function closeAndFocusTrigger() {
		open = false;
		tick().then(() => {
			triggerRef.focus();
		});
	}
	let selectedValues = $derived(
		lookups.filter(({ id }) => values.includes(id)).map(({ label }) => label)
	);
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
				<span class="p-1 truncate">{selectedValues.join(', ') ?? placeholder}</span>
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
					{#each lookups as lookup (lookup.id)}
						<CommandItem
							value={lookup.id}
							onSelect={() => {
								values = values.includes(lookup.id)
									? values.filter((value) => value !== lookup.id)
									: [lookup.id, ...values];
								onValueChange(values);
							}}
						>
							<CheckIcon class={cn(!values.includes(lookup.id) && 'text-transparent')} />
							{lookup.label}
						</CommandItem>
					{/each}
				</CommandGroup>
			</CommandList>
		</Command>
	</PopoverContent>
</Popover>
