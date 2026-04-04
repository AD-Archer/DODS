<script lang="ts">
  export let id: string | undefined = undefined
  export let className = ''
</script>

<section
  {id}
  class={`relative overflow-hidden rounded-3xl border border-zinc-300/20 bg-[linear-gradient(165deg,rgba(39,39,42,0.9),rgba(12,12,14,0.96))] shadow-[0_30px_70px_rgba(0,0,0,0.55)] ${className}`}
>
  <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_45%)]"></div>
  <div class="relative">
    <slot />
  </div>
</section>
