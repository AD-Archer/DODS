<script lang="ts">
  import {
    inputOptions,
    inputPlans,
    outputOptions,
    outputPlans,
    type IngestPlan,
    type InputKind,
    type OutputKind,
    type OutputPlan
  } from '../content'
  import SectionIntro from './SectionIntro.svelte'
  import SurfaceSection from './SurfaceSection.svelte'
  import TerminalCard from './TerminalCard.svelte'

  export let selectedInput: InputKind = 'none'
  export let selectedOutput: OutputKind = 'usb'
  export let showAdvanced = false

  let activeInput: IngestPlan = inputPlans[selectedInput]
  let activeOutput: OutputPlan = outputPlans[selectedOutput]

  const fieldsetClass =
    'rounded-2xl border border-zinc-400/20 bg-zinc-900/55 p-4 shadow-[0_14px_30px_rgba(0,0,0,0.35)]'

  function optionClasses(isSelected: boolean) {
    return [
      'grid w-full gap-1 rounded-xl border px-4 py-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300/70',
      isSelected
        ? 'border-zinc-200/70 bg-zinc-200/12 shadow-[0_10px_22px_rgba(0,0,0,0.4)]'
        : 'border-zinc-500/30 bg-zinc-900/50 hover:border-zinc-300/45 hover:bg-zinc-800/55'
    ].join(' ')
  }

  $: activeInput = inputPlans[selectedInput]
  $: activeOutput = outputPlans[selectedOutput]
</script>

<SurfaceSection id="planner" className="p-6 sm:p-8">
  <SectionIntro
    eyebrow="Track selector"
    title="Lock your path before touching commands."
    copy="Choose input and output once. We generate a focused runbook for that exact route and keep advanced context hidden unless you ask for it."
  />

  <div class="grid gap-5 xl:grid-cols-[minmax(310px,0.95fr)_minmax(380px,1.05fr)]">
    <div class="grid gap-4">
      <fieldset class={fieldsetClass}>
        <legend class="px-1 text-sm font-semibold uppercase tracking-[0.12em] text-zinc-300">Input Source</legend>
        <div class="mt-3 grid gap-3">
          {#each inputOptions as option}
            <button
              class={optionClasses(selectedInput === option.id)}
              type="button"
              aria-pressed={selectedInput === option.id}
              on:click={() => (selectedInput = option.id)}
            >
              <span class="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-zinc-500">{option.eyebrow}</span>
              <strong class="text-base font-semibold text-zinc-100">{option.label}</strong>
              <small class="text-sm leading-6 text-zinc-300">{option.detail}</small>
            </button>
          {/each}
        </div>
      </fieldset>

      <fieldset class={fieldsetClass}>
        <legend class="px-1 text-sm font-semibold uppercase tracking-[0.12em] text-zinc-300">Output Target</legend>
        <div class="mt-3 grid gap-3 sm:grid-cols-2">
          {#each outputOptions as option}
            <button
              class={optionClasses(selectedOutput === option.id)}
              type="button"
              aria-pressed={selectedOutput === option.id}
              on:click={() => (selectedOutput = option.id)}
            >
              <span class="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-zinc-500">{option.eyebrow}</span>
              <strong class="text-base font-semibold text-zinc-100">{option.label}</strong>
              <small class="text-sm leading-6 text-zinc-300">{option.detail}</small>
            </button>
          {/each}
        </div>
      </fieldset>
    </div>

    <aside class="grid gap-4 rounded-2xl border border-zinc-300/25 bg-[linear-gradient(170deg,rgba(50,50,53,0.95),rgba(16,16,18,0.96))] p-5">
      <div>
        <p class="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-zinc-500">Selected Route</p>
        <h3 class="mt-2 text-3xl leading-none font-semibold text-zinc-100 [font-family:'Barlow_Condensed',_'IBM_Plex_Sans',sans-serif]">
          {activeInput.title}
        </h3>
        <p class="mt-1 text-sm text-zinc-400">to {activeOutput.title}</p>
        <p class="mt-4 text-sm leading-7 text-zinc-300">{activeInput.summary}</p>
      </div>

      <div class="grid gap-2 rounded-xl border border-zinc-500/25 bg-zinc-950/45 p-4">
        <p class="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">Essential Commands</p>
        <div class="flex flex-wrap gap-2">
          {#each activeInput.tools as tool}
            <code class="rounded-md border border-zinc-500/30 bg-zinc-900/70 px-2 py-1 text-xs text-zinc-200">{tool}</code>
          {/each}
        </div>
      </div>

      <div class="flex items-start justify-between gap-4 rounded-xl border border-zinc-500/25 bg-zinc-950/45 px-4 py-3">
        <div>
          <p class="text-sm font-semibold text-zinc-100">Show advanced context</p>
          <p class="text-xs leading-5 text-zinc-500">Tool explainers and optional setup helpers.</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={showAdvanced}
          aria-label="Toggle advanced context"
          on:click={() => (showAdvanced = !showAdvanced)}
          class={`relative h-7 w-14 rounded-full transition ${showAdvanced ? 'bg-zinc-200' : 'bg-zinc-700'}`}
        >
          <span
            class={`absolute top-1 h-5 w-5 rounded-full bg-zinc-900 transition ${showAdvanced ? 'left-8' : 'left-1'}`}
          ></span>
        </button>
      </div>

      {#if activeOutput.warning}
        <div class="rounded-xl border border-zinc-300/35 bg-zinc-100/10 px-4 py-3 text-sm leading-6 text-zinc-200">
          <strong class="text-zinc-100">Warning:</strong> {activeOutput.warning}
        </div>
      {/if}

      <TerminalCard title="Track commands" subtitle="Copy and run in order" code={activeInput.commands} compact={true} />
    </aside>
  </div>
</SurfaceSection>
