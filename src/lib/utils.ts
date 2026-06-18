import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { KIT_ROUTES } from "./ROUTES";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChild<T> = T extends { child?: any } ? Omit<T, "child"> : T;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChildren<T> = T extends { children?: any } ? Omit<T, "children"> : T;
export type WithoutChildrenOrChild<T> = WithoutChildren<WithoutChild<T>>;
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & { ref?: U | null };
export type Nullable<T> = {
  [P in keyof T]: T[P] | null;
};
export type Lookup = { id: string, label: string }
export type PageRoute = keyof KIT_ROUTES['PAGES']
