<script lang="ts">
  import { projectTree, shipChecklist } from '../content'
  import SectionIntro from './SectionIntro.svelte'
  import SurfaceSection from './SurfaceSection.svelte'
  import TerminalCard from './TerminalCard.svelte'
</script>

<SurfaceSection className="p-6 sm:p-8">
  <div class="grid gap-5 lg:grid-cols-[minmax(280px,0.9fr)_minmax(320px,1.1fr)]">
    <div>
      <SectionIntro
        eyebrow="Folder layout"
        title="Keep the pipeline boring on purpose."
        copy="Every student should use the same top-level layout. That makes debugging easier, automation easier, and later Jellyfin import much less fragile."
        narrow={true}
      />

      <TerminalCard title="Suggested project tree" code={projectTree} compact={true} />
    </div>

    <div class="rounded-[22px] border border-slate-900/8 bg-white/75 p-6 shadow-[0_10px_26px_rgba(19,28,39,0.06)]">
      <span class="text-[0.74rem] font-bold uppercase tracking-[0.18em] text-orange-700">What students ship</span>
      <h3 class="mt-3 text-2xl leading-tight font-semibold tracking-[-0.03em] text-slate-900 [font-family:Fraunces,_Georgia,_serif]">
        A finished build still counts even if Jellyfin never appears.
      </h3>
      <ul class="mt-5 space-y-3 pl-5 text-sm leading-6 text-slate-600 sm:text-base">
        {#each shipChecklist as item}
          <li>{item}</li>
        {/each}
      </ul>
    </div>
  </div>
</SurfaceSection>
