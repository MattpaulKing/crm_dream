<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { Toaster } from '$lib/components/ui/sonner/index.js';
	import { ModeWatcher } from 'mode-watcher';
	import { TooltipProvider } from '$lib/components/ui/tooltip/index.js';
	import {
		Sidebar,
		SidebarContent,
		SidebarFooter,
		SidebarGroupCollapsibleContent,
		SidebarGroupCollapsibleHeader,
		SidebarHeader,
		SidebarMenuButton,
		SidebarMenuItem,
		SidebarMenuGroupCollapsible,
		SidebarProvider,
		SidebarSearch,
		SidebarTrigger
	} from '$lib/components/ui/sidebar';
	import {
		CircleQuestionMarkIcon,
		FilePenLineIcon,
		LogOutIcon,
		SettingsIcon,
		TableIcon,
		UserIcon,
		UserPlusIcon,
		UsersIcon
	} from '@lucide/svelte';
	import { page } from '$app/state';
	import { CommandLinkItem } from '$src/lib/components/ui/command/index.js';
	import { setToasts } from '$src/lib/components/ui/toast/toastCtx.svelte.js';
	import { setUser } from './app/groups/lib/state-global/userCtx.svelte.js';

	let { data, children } = $props();

	setToasts([]);
	setUser(() => data.user);

	let sidebarItemGroups = {
		me: {
			label: 'Me',
			items: [
				{ label: 'My Groups', url: '/app/groups', icon: UsersIcon },
				{ label: 'Log Out', url: '/auth/logout', icon: LogOutIcon }
			]
		}
	};
	let sidebarOpen = $state(true);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<ModeWatcher />
<Toaster theme="system" richColors={true} closeButton={true} duration={7000} />
<TooltipProvider>
	<SidebarProvider bind:open={sidebarOpen}>
		{#if !page.route.id?.startsWith('/auth')}
			<Sidebar collapsible="icon" class="group/collapsible">
				<SidebarHeader>
					<div class="flex items-baseline justify-between gap-x-4">
						{#if sidebarOpen}
							<span class="pl-1 font-bold">Menu</span>
						{/if}
						<SidebarTrigger class=""></SidebarTrigger>
					</div>
				</SidebarHeader>
				<SidebarContent>
					<SidebarMenuGroupCollapsible>
						<SidebarGroupCollapsibleHeader>Referrals</SidebarGroupCollapsibleHeader>
						<SidebarGroupCollapsibleContent {sidebarOpen}>
							<!-- <SidebarSearch searchFn={referralSearchByName}> -->
							<!-- 	{#snippet child({ item, props })} -->
							<!-- 		<CommandLinkItem href="/referrals/{item.id}" {...props} -->
							<!-- 			>{item.name}</CommandLinkItem -->
							<!-- 		> -->
							<!-- 	{/snippet} -->
							<!-- </SidebarSearch> -->

							<div></div>

							<!-- {#each sidebarItemGroups.referrals.items as item} -->
							<!-- 	{#if item.canAccess} -->
							<!-- 		<SidebarMenuItem> -->
							<!-- 			<SidebarMenuButton tooltipContent={item.label}> -->
							<!-- 				{#snippet child({ props })} -->
							<!-- 					<a href={item.url} {...props}> -->
							<!-- 						<item.icon class="size-8"></item.icon> -->
							<!-- 						<span class="text-base">{item.label}</span> -->
							<!-- 					</a> -->
							<!-- 				{/snippet} -->
							<!-- 			</SidebarMenuButton> -->
							<!-- 		</SidebarMenuItem> -->
							<!-- 	{/if} -->
							<!-- {/each} -->
						</SidebarGroupCollapsibleContent>
					</SidebarMenuGroupCollapsible>
				</SidebarContent>
				<SidebarFooter>
					<SidebarMenuGroupCollapsible>
						<SidebarGroupCollapsibleHeader>Me</SidebarGroupCollapsibleHeader>
						<SidebarGroupCollapsibleContent {sidebarOpen}>
							{#each sidebarItemGroups.me.items as item}
								<SidebarMenuItem>
									<SidebarMenuButton tooltipContent={item.label}>
										{#snippet child({ props })}
											<a href={item.url} {...props}>
												<item.icon class="size-8"></item.icon>
												<span class="text-base">{item.label}</span>
											</a>
										{/snippet}
									</SidebarMenuButton>
								</SidebarMenuItem>
							{/each}
						</SidebarGroupCollapsibleContent>
					</SidebarMenuGroupCollapsible>
				</SidebarFooter>
			</Sidebar>
		{/if}
		<main class="flex flex-col w-full h-screen p-8 relative">
			{@render children?.()}
		</main>
	</SidebarProvider>
</TooltipProvider>
