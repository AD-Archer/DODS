<script lang="ts">
  import { cliCards } from '../content'
  import SectionIntro from './SectionIntro.svelte'
  import SurfaceSection from './SurfaceSection.svelte'
</script>

<SurfaceSection id="cli" className="p-6 sm:p-8">
  <div class="grid gap-5 lg:grid-cols-[minmax(280px,0.9fr)_minmax(320px,1.1fr)]">
    <div>
      <SectionIntro
        eyebrow="CLI primer"
        title="If you have never used the command line before, start here."
        copy="The goal is not to memorize everything. The goal is to feel comfortable asking Linux simple questions: what device just appeared, where is it mounted, and where should the files go next?"
        narrow={true}
      />

      <div class="rounded-[22px] border border-slate-900/8 bg-white/75 p-5 shadow-[0_10px_26px_rgba(19,28,39,0.06)]">
        <strong class="mb-2 block text-base font-semibold text-slate-900">Package names can vary by distro.</strong>
        <p class="text-sm leading-6 text-slate-600 sm:text-base">
          This docs page assumes a Debian or Ubuntu style environment because it matches the workshop flow.
          If your image uses something else, keep the commands but translate the install step.
        </p>
      </div>
    </div>

    <div class="grid gap-4 sm:grid-cols-2">
      {#each cliCards as card}
        <article class="rounded-[22px] border border-slate-900/8 bg-white/75 p-5 shadow-[0_10px_26px_rgba(19,28,39,0.06)]">
          <code class="mb-4 inline-flex min-h-8 items-center rounded-xl bg-slate-900/8 px-3 py-2 text-sm font-medium text-slate-800">
            {card.command}
          </code>
          <h3 class="mb-2 text-lg font-semibold text-slate-900">{card.title}</h3>
          <p class="text-sm leading-6 text-slate-600 sm:text-base">{card.text}</p>
        </article>
      {/each}
    </div>
  </div>
</SurfaceSection>
