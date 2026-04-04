<script lang="ts">
  import type { NavLink } from '../content'
  import SurfaceSection from './SurfaceSection.svelte'

  export let links: NavLink[] = []
</script>

<SurfaceSection className="mb-5 px-4 py-4 sm:px-5">
  <nav aria-label="Section navigation" class="flex flex-wrap gap-3">
    {#each links as link}
      <a
        href={`#${link.id}`}
        class="rounded-full border border-slate-900/10 bg-white/80 px-4 py-2 text-sm font-medium text-slate-800 transition hover:-translate-y-0.5 hover:border-slate-900/25 hover:bg-white"
      >
        {link.label}
      </a>
    {/each}
  </nav>
</SurfaceSection>
