<script lang="ts">
  import type { InfoCard } from '../content'

  export let cards: InfoCard[] = []
</script>

<div class="grid gap-4">
  {#each cards as card}
    <article class="rounded-[22px] border border-slate-900/8 bg-white/75 p-5 shadow-[0_10px_26px_rgba(19,28,39,0.06)]">
      <h3 class="mb-2 text-lg font-semibold text-slate-900">{card.title}</h3>
      <p class="text-sm leading-6 text-slate-600 sm:text-base">{card.text}</p>
    </article>
  {/each}
</div>
