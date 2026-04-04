<script lang="ts">
  export let title = ''
  export let subtitle = ''
  export let code = ''
  export let compact = false
</script>

<div class="overflow-hidden rounded-2xl border border-zinc-400/20 bg-zinc-950 text-zinc-100 shadow-[0_16px_36px_rgba(0,0,0,0.45)]">
  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 px-4 py-3">
    <div class="flex items-center gap-3">
      <div class="flex items-center gap-1.5" aria-hidden="true">
        <span class="size-2.5 rounded-full bg-zinc-400"></span>
        <span class="size-2.5 rounded-full bg-zinc-600"></span>
        <span class="size-2.5 rounded-full bg-zinc-700"></span>
      </div>
      <span class="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-300">{title}</span>
    </div>
    {#if subtitle}
      <small class="text-xs text-zinc-500">{subtitle}</small>
    {/if}
  </div>
  <pre class={`overflow-x-auto font-mono text-[0.86rem] leading-7 text-zinc-100 ${compact ? 'px-4 py-4' : 'px-4 py-5'}`}><code>{code}</code></pre>
</div>
