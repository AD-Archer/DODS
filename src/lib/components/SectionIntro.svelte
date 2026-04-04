<script lang="ts">
  export let eyebrow = ''
  export let title = ''
  export let copy = ''
  export let narrow = false
</script>

<div class={`mb-6 grid gap-3 ${narrow ? 'max-w-2xl' : 'max-w-4xl'}`}>
  <p class="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-zinc-500">{eyebrow}</p>
  <h2 class="max-w-[18ch] text-4xl leading-none font-semibold tracking-[0.01em] text-zinc-100 [font-family:'Barlow_Condensed',_'IBM_Plex_Sans',sans-serif] sm:text-5xl">
    {title}
  </h2>
  <p class="text-base leading-7 text-zinc-300 sm:text-lg">{copy}</p>
</div>
