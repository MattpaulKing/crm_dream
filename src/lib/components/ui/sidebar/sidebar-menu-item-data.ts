import { SettingsIcon, UsersIcon } from "@lucide/svelte";
import type { Component } from "svelte"

export type SidebarMenuItemGroup = {
  label: string,
  items: { label: string, url: string, icon: Component }[]
}

export const usersSidebarMenuItems: SidebarMenuItemGroup = {
  label: 'Me',
  items: [
    { label: 'Profile', url: '/me', icon: UsersIcon },
    { label: 'My Access', url: '/access', icon: UsersIcon },
    { label: 'Settings', url: '/me/settings', icon: SettingsIcon }
  ]
}
