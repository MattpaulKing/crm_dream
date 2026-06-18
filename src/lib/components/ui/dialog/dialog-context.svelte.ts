import { pushState } from "$app/navigation"
import { page } from "$app/state"
import { getContext, setContext, type Component, type ComponentProps } from "svelte"

const KEY = Symbol()

type DialogQueueItem<T extends Component> = { component: T, props: ComponentProps<T> }

class DialogContext {
  private queue = $state<{ component: Component, props: object }[]>([])
  open = $derived(this.queue.length > 0)

  add<T extends Component<any>>({ component, props, href }: { component: T, props: ComponentProps<T>, href: string }) {
    this.queue.push({ component, props })
    if (href) {
      pushState(href, page.state)
    }
  }
  remove() {
    this.queue.shift()
    history.back()
  }
  getComponentAndProps() {
    return this.queue[0]
  }
}

export function dialogContextCreate() {
  return setContext(KEY, new DialogContext())
}
export function dialogContextGet() {
  return getContext<DialogContext>(KEY)
}
