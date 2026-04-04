<script lang="ts">
  import { workshopMoments } from '../content'
  import SectionIntro from './SectionIntro.svelte'
  import SurfaceSection from './SurfaceSection.svelte'
</script>

<SurfaceSection id="workflow" className="p-6 sm:p-8">
  <SectionIntro
    eyebrow="Workshop flow"
    title="One path, one pipeline, three hours."
    copy="Students do not need to learn every possible media tool. They just need one ingest path, one export path, and enough Linux understanding to automate the boring part."
    narrow={true}
  />

  <div class="grid gap-4 lg:grid-cols-5">
    {#each workshopMoments as moment}
      <article class="rounded-[22px] border border-slate-900/8 bg-white/70 p-5 shadow-[0_10px_26px_rgba(19,28,39,0.06)]">
        <span class="mb-4 inline-flex size-9 items-center justify-center rounded-full bg-emerald-900/10 text-sm font-bold text-emerald-800">
          {moment.step}
        </span>
        <h3 class="mb-2 text-lg font-semibold text-slate-900">{moment.title}</h3>
        <p class="text-sm leading-6 text-slate-600 sm:text-base">{moment.text}</p>
      </article>
    {/each}
  </div>
</SurfaceSection>
