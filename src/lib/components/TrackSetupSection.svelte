<script lang="ts">
  import {
    cliCards,
    inputPlans,
    outputPlans,
    timewarriorSetup,
    type InputKind,
    type OutputKind
  } from '../content'
  import SectionIntro from './SectionIntro.svelte'
  import SurfaceSection from './SurfaceSection.svelte'
  import TerminalCard from './TerminalCard.svelte'

  export let selectedInput: InputKind = 'none'
  export let selectedOutput: OutputKind = 'usb'
  export let showAdvanced = false

  $: activeInput = inputPlans[selectedInput]
  $: activeOutput = outputPlans[selectedOutput]

  function findHelp(tool: string) {
    const normalized = tool.toLowerCase()
    const match = cliCards.find((card) => card.command.toLowerCase().startsWith(normalized))
    return match?.text ?? 'Use this command in your selected track as shown in the command block above.'
  }
</script>

<SurfaceSection className="p-6 sm:p-8">
  <SectionIntro
    eyebrow="Runbook"
    title="Execute this sequence for your chosen track."
    copy="This is the shortest reliable path to ship. Finish these three steps first; advanced notes stay hidden unless enabled."
  />

  <div class="grid gap-5 lg:grid-cols-[minmax(290px,0.95fr)_minmax(360px,1.05fr)]">
    <div class="grid gap-4">
      <article class="rounded-2xl border border-zinc-400/20 bg-zinc-900/55 p-5">
        <p class="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">Step 1</p>
        <h3 class="mt-2 text-xl font-semibold text-zinc-100 [font-family:'Barlow_Condensed',_'IBM_Plex_Sans',sans-serif]">Prepare workspace and destination</h3>
        <p class="mt-2 text-sm leading-6 text-zinc-300">
          Create `~/dods`, verify device visibility, and mount only when needed. Avoid skipping this because most ingest failures happen here.
        </p>
      </article>

      <article class="rounded-2xl border border-zinc-400/20 bg-zinc-900/55 p-5">
        <p class="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">Step 2</p>
        <h3 class="mt-2 text-xl font-semibold text-zinc-100 [font-family:'Barlow_Condensed',_'IBM_Plex_Sans',sans-serif]">Run ingest for {activeInput.title}</h3>
        <p class="mt-2 text-sm leading-6 text-zinc-300">{activeInput.workflow}</p>
      </article>

      <article class="rounded-2xl border border-zinc-400/20 bg-zinc-900/55 p-5">
        <p class="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">Step 3</p>
        <h3 class="mt-2 text-xl font-semibold text-zinc-100 [font-family:'Barlow_Condensed',_'IBM_Plex_Sans',sans-serif]">Finalize output to {activeOutput.title}</h3>
        <p class="mt-2 text-sm leading-6 text-zinc-300">{activeOutput.workflow}</p>
        <p class="mt-2 text-sm leading-6 text-zinc-400">{activeOutput.formatAdvice}</p>
      </article>
    </div>

    <aside class="grid gap-4">
      {#if showAdvanced}
        <div class="rounded-2xl border border-zinc-400/20 bg-zinc-950/55 p-5">
          <h3 class="text-lg font-semibold text-zinc-100">Command explainers</h3>
          <div class="mt-3 grid gap-3">
            {#each activeInput.tools as tool}
              <article class="rounded-xl border border-zinc-500/25 bg-zinc-900/60 p-4">
                <code class="text-xs text-zinc-200">{tool}</code>
                <p class="mt-2 text-sm leading-6 text-zinc-300">{findHelp(tool)}</p>
              </article>
            {/each}
          </div>
        </div>

        <TerminalCard
          title="Optional: Timewarrior"
          subtitle="Track workshop effort by phase"
          code={timewarriorSetup}
          compact={true}
        />
      {:else}
        <div class="rounded-2xl border border-zinc-400/20 bg-zinc-950/55 p-5">
          <h3 class="text-lg font-semibold text-zinc-100">Focus mode is on</h3>
          <p class="mt-2 text-sm leading-6 text-zinc-300">
            Advanced notes are hidden. Toggle "Show advanced context" above if you want command-by-command explainers and time tracking helpers.
          </p>
        </div>
      {/if}
    </aside>
  </div>
</SurfaceSection>
