<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	let { data } = $props();
</script>

<form
	action="?/login"
	method="POST"
	class="flex flex-col justify-center items-center w-full h-full"
>
	<Button name="next" value={data.next} type="submit" size="lg" class="font-bold">Sign In</Button>
</form>
