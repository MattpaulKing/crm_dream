import { createContext } from "svelte";

export const [getToasts, setToasts] = createContext<string[]>()
