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
  import { ingestSteps } from '../runbook/commands'
  import SectionIntro from './SectionIntro.svelte'
  import SurfaceSection from './SurfaceSection.svelte'
  import TerminalCard from './TerminalCard.svelte'

  export let selectedInput: InputKind = 'none'
  export let selectedOutput: OutputKind = 'directory'
  export let step = 1

  let activeInput: IngestPlan = inputPlans[selectedInput]
  let activeOutput: OutputPlan = outputPlans[selectedOutput]

  const fieldsetClass =
    'rounded-2xl border border-zinc-400/20 bg-zinc-900/55 p-4 shadow-[0_14px_30px_rgba(0,0,0,0.35)]'

  function optionClasses(isSelected: boolean) {
    return [
      'relative flex flex-col items-center text-center gap-1 rounded-xl border p-4 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300/70 group',
      isSelected
        ? 'border-[#E50914]/80 bg-[#E50914]/10 shadow-[0_10px_22px_rgba(229,9,20,0.15)] ring-1 ring-[#E50914]/50'
        : 'border-zinc-500/30 bg-zinc-900/50 hover:border-zinc-300/45 hover:bg-zinc-800/55'
    ].join(' ')
  }

  $: activeInput = inputPlans[selectedInput]
  $: activeOutput = outputPlans[selectedOutput]
  $: commandPreview = ingestSteps[selectedInput].commands.map((item) => item.command).join('\n\n')

  const icons: Record<string, string> = {
    drive: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" class="w-7 h-7 mb-2 opacity-80 group-hover:opacity-100 transition"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 7v10c0 2 1.5 3 3.5 3h9c2 0 3.5-1 3.5-3V7c0-2-1.5-3-3.5-3h-9C5.5 4 4 5 4 7zm0 4h16M8 15h.01M12 15h4"/></svg>',
    dvd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" class="w-7 h-7 mb-2 opacity-80 group-hover:opacity-100 transition"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 21a9 9 0 100-18 9 9 0 000 18zm0-6a3 3 0 100-6 3 3 0 000 6z"/></svg>',
    cd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" class="w-7 h-7 mb-2 opacity-80 group-hover:opacity-100 transition"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 18V5l12-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zm12-2a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',
    bluray: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" class="w-7 h-7 mb-2 opacity-80 group-hover:opacity-100 transition"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 21a9 9 0 100-18 9 9 0 000 18zm0-6a3 3 0 100-6 3 3 0 000 6z"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>', 
    none: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" class="w-7 h-7 mb-2 opacity-80 group-hover:opacity-100 transition"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11l-4-3v6l4-3z"/></svg>', 
    usb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" class="w-7 h-7 mb-2 opacity-80 group-hover:opacity-100 transition"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 4h4v6h3l-5 5-5-5h3V4z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18h12v2H6z"/></svg>', 
    directory: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" class="w-7 h-7 mb-2 opacity-80 group-hover:opacity-100 transition"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 7v10c0 1.1.9 2 2 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"/></svg>', 
    smartphone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" class="w-7 h-7 mb-2 opacity-80 group-hover:opacity-100 transition"><rect x="5" y="2" width="14" height="20" rx="2" ry="2" stroke-width="1.5"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 18h.01"/></svg>', 
    dap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" class="w-7 h-7 mb-2 opacity-80 group-hover:opacity-100 transition"><rect x="4" y="2" width="16" height="20" rx="3" ry="3" stroke-width="1.5"/><circle cx="12" cy="14" r="4" stroke-width="1.5"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 6h8v3H8z"/></svg>'
  }
</script>

<SurfaceSection id="planner" className="p-6 sm:p-8">
  <SectionIntro
    eyebrow="Track selector"
    title="Lock your path before touching commands."
    copy="Choose input and output once. We generate a focused runbook for that exact route."
  />

  <div class="grid gap-5 xl:grid-cols-[minmax(310px,0.95fr)_minmax(380px,1.05fr)] relative">
    <div class="grid gap-4 h-full">
      {#if step === 1}
      <div class="fade-in">
        <fieldset class={fieldsetClass}>
          <legend class="px-1 text-sm font-semibold uppercase tracking-[0.12em] text-zinc-300">Input Source</legend>
          <div class="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {#each inputOptions as option}
              <button
                class={optionClasses(selectedInput === option.id)}
                type="button"
                aria-pressed={selectedInput === option.id}
                on:click={() => (selectedInput = option.id)}
              >
                <div class={selectedInput === option.id ? 'text-[#E50914]' : 'text-zinc-400'}>
                  {@html icons[option.id]}
                </div>
                <strong class="text-sm font-bold text-zinc-100">{option.label}</strong>
                <span class="text-[10px] font-semibold uppercase tracking-[0.1em] text-zinc-500 mt-1">{option.eyebrow}</span>
              </button>
            {/each}
          </div>
        </fieldset>
        
        <button 
          on:click={() => (step = 2)}
          class="mt-6 w-full py-4 bg-zinc-100 hover:bg-white text-zinc-900 font-bold rounded-xl transition duration-300"
        >
          Continue to Output Selection
        </button>
      </div>
      {/if}

      {#if step === 2}
      <div class="fade-in">
        <fieldset class={fieldsetClass}>
          <legend class="px-1 text-sm font-semibold uppercase tracking-[0.12em] text-zinc-300">Output Target</legend>
          <div class="mt-3 grid grid-cols-2 gap-3">
            {#each outputOptions as option}
              <button
                class={optionClasses(selectedOutput === option.id)}
                type="button"
                aria-pressed={selectedOutput === option.id}
                on:click={() => (selectedOutput = option.id)}
              >
                <div class={selectedOutput === option.id ? 'text-[#E50914]' : 'text-zinc-400'}>
                  {@html icons[option.id]}
                </div>
                <strong class="text-sm font-bold text-zinc-100">{option.label}</strong>
                <span class="text-[10px] font-semibold uppercase tracking-[0.1em] text-zinc-500 mt-1">{option.eyebrow}</span>
              </button>
            {/each}
          </div>
        </fieldset>
        
        <button 
          on:click={() => (step = 3)}
          class="mt-6 w-full py-4 bg-[#E50914] hover:bg-[#b80710] text-white font-bold rounded-xl transition duration-300 shadow-[0_0_20px_rgba(229,9,20,0.3)]"
        >
          Generate Runbook
        </button>
      </div>
      {/if}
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

      {#if activeOutput.warning}
        <div class="rounded-xl border border-zinc-300/35 bg-zinc-100/10 px-4 py-3 text-sm leading-6 text-zinc-200">
          <strong class="text-zinc-100">Warning:</strong> {activeOutput.warning}
        </div>
      {/if}

      <TerminalCard title="Track commands" subtitle="Generated route" code={step < 3 ? '...' : commandPreview} compact={true} />
    </aside>
  </div>
</SurfaceSection>

<style>
  @keyframes fadeIn {
    from { opacity: 0; transform: translateX(-10px); }
    to { opacity: 1; transform: translateX(0); }
  }
  .fade-in {
    animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }
</style>
