<script lang="ts">
  import { inputPlans, outputPlans, type InputKind, type OutputKind } from '../content'
  import { automationStep, finalizeSteps, ingestSteps, setupStep, setupStepNoMedia, jellyfinSteps, tailscaleStep, type RunbookStep } from '../runbook/commands'
  import SectionIntro from './SectionIntro.svelte'
  import SurfaceSection from './SurfaceSection.svelte'
  import CommandStep from './CommandStep.svelte'

  export let selectedInput: InputKind = 'none'
  export let selectedOutput: OutputKind = 'directory'

  type OperatorTip = {
    id: string
    title: string
    body: string
  }

  const operatorTips: OperatorTip[] = [
    {
      id: 'nano',
      title: 'Using nano quickly',
      body:
        'In nano, press Ctrl+O to write changes, then Enter to confirm filename. Press Ctrl+X to exit. If prompted, press Y to save or N to discard.'
    },
    {
      id: 'lsblk',
      title: 'Confirm device identity before copy',
      body:
        'Use lsblk first to see labels and mountpoints, then blkid to confirm UUIDs. Always verify INPUT_UUID and OUTPUT_UUID are different before rsync.'
    },
    {
      id: 'rsync',
      title: 'Safe sync habits',
      body:
        'Always include trailing slashes intentionally. Source/ to Target/ copies folder contents. Without slash, behavior changes. Run once manually before automation.'
    },
    {
      id: 'ytdlp',
      title: 'yt-dlp config (MP4 vs MP3)',
      body:
        'Your ~/.config/yt-dlp/config sets default quality and output paths. For pure audio, bypass it temporarily with -x --audio-format mp3. Use --yes-playlist for lists.'
    },
    {
      id: 'rss',
      title: 'Playlist RSS automation model',
      body:
        'RSS feed URLs are polled by timers. New items are extracted and downloaded once, while --download-archive prevents duplicates.'
    },
    {
      id: 'systemd',
      title: 'What systemd and systemctl are',
      body:
        'systemd is Linux service orchestration. systemctl is the command tool for starting, stopping, enabling, and checking those services. In this project, the timer schedules your sync service and the service runs your script.'
    },
    {
      id: 'systemctl',
      title: 'Troubleshoot service + timer quickly',
      body:
        'Use systemctl --user status dods-rss-daily.timer dods-rss-output.timer and journalctl --user -u dods-rss-daily.service -n 50 to diagnose failures quickly.'
    },
    {
      id: 'permissions',
      title: 'When command permissions fail',
      body:
        'If a command errors with permission denied, check whether it needs sudo and whether the mountpoint exists. Keep mount and unmount operations explicit.'
    }
  ]

  let trackStep = 1
  let activeCommandId = setupStep.commands[0]?.id ?? ''
  let selectedTip = operatorTips[0]

  $: activeInput = inputPlans[selectedInput]
  $: activeOutput = outputPlans[selectedOutput]
  $: ingestStep = ingestSteps[selectedInput]
  $: finalizeStep = finalizeSteps[selectedOutput]
  $: currentSetupStep = selectedInput === 'none' ? setupStepNoMedia : setupStep
  $: jellyfinStep = jellyfinSteps[selectedInput]

  function tipForCommand(commandId: string): OperatorTip['id'] {
    if (commandId.includes('systemd')) return 'systemd'
    if (commandId.includes('systemctl')) return 'systemctl'
    if (commandId.includes('rss')) return 'rss'
    if (commandId.includes('output-map')) return 'lsblk'
    if (commandId.startsWith('none-')) return 'ytdlp'
    if (commandId.includes('lsblk') || commandId.includes('blkid') || commandId.includes('map-check')) return 'lsblk'
    if (commandId.includes('edit-map') || commandId.includes('template') || commandId.includes('auto-env') || commandId.includes('auto-script') || commandId.includes('compose')) return 'nano'
    if (commandId.includes('sync') || commandId.includes('copy') || commandId.includes('stage-library')) return 'rsync'
    if (commandId.includes('tailscale')) return 'systemd' // Reuse systemd/general networking tip for simplicity or permissions
    return 'permissions'
  }

  function setActiveCommand(commandId: string) {
    activeCommandId = commandId
    const explainer = document.getElementById(`explainer-${commandId}`)
    if (explainer) {
      explainer.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
    }
  }

  let activeStep: RunbookStep = setupStep
  $: {
    if (trackStep === 1) {
      activeStep = currentSetupStep
    } else if (trackStep === 2) {
      activeStep = ingestStep
    } else if (trackStep === 3) {
      activeStep = finalizeStep
    } else if (trackStep === 4) {
      activeStep = automationStep
    } else if (trackStep === 5) {
      activeStep = jellyfinStep
    } else {
      activeStep = tailscaleStep
    }
  }
  $: if (!activeStep.commands.some((command) => command.id === activeCommandId)) {
    activeCommandId = activeStep.commands[0]?.id ?? ''
  }
  $: selectedTip = operatorTips.find((tip) => tip.id === tipForCommand(activeCommandId)) ?? operatorTips[0]
</script>

<SurfaceSection className="p-6 sm:p-8">
  <SectionIntro
    eyebrow="Runbook"
    title="Execute this sequence for your chosen track."
    copy="UUID safety checks and command explainers are always on. Follow these steps and finish with automation and Jellyfin."
  />

  <div class="grid gap-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(300px,1.05fr)]">
    <div class="grid gap-4 fade-in min-w-0">
      {#if trackStep === 1}
        <article class="p-2 fade-in">
          <h3 class="text-xl font-semibold text-zinc-100 [font-family:'Barlow_Condensed',_'IBM_Plex_Sans',sans-serif] mb-2 uppercase tracking-wide text-[#E50914]">
            {currentSetupStep.title}
          </h3>
          <p class="text-sm leading-6 text-zinc-300 mb-4">{currentSetupStep.summary}</p>
          <CommandStep
            commands={currentSetupStep.commands}
            description={selectedInput === 'none'
              ? 'Prepare yt-dlp workspace and format profile'
              : 'Create workspace and lock in INPUT/OUTPUT UUIDs before ingest'}
            stepNumber={1}
            onExplain={setActiveCommand}
          />
          <div class="mt-6 flex justify-end">
            <button
              type="button"
              on:click={() => (trackStep = 2)}
              class="px-5 py-2.5 bg-zinc-100 text-zinc-900 text-sm font-semibold rounded-lg hover:bg-white transition shadow-sm"
            >
              Continue to Ingest
            </button>
          </div>
        </article>
      {/if}

      {#if trackStep === 2}
        <article class="p-2 fade-in">
          <h3 class="text-xl font-semibold text-zinc-100 [font-family:'Barlow_Condensed',_'IBM_Plex_Sans',sans-serif] mb-2 uppercase tracking-wide text-[#E50914]">
            {ingestStep.title}
          </h3>
          <p class="text-sm leading-6 text-zinc-300 mb-4">{ingestStep.summary}</p>
          <CommandStep
            commands={ingestStep.commands}
            description="Run the ingest path for your selected input"
            stepNumber={2}
            onExplain={setActiveCommand}
          />
          <div class="mt-6 flex justify-between">
            <button
              type="button"
              on:click={() => (trackStep = 1)}
              class="px-4 py-2 text-zinc-400 hover:text-zinc-200 transition text-sm"
            >
              Back
            </button>
            <button
              type="button"
              on:click={() => (trackStep = 3)}
              class="px-5 py-2.5 bg-[#E50914] text-white text-sm font-semibold rounded-lg hover:bg-[#E50914]/90 transition shadow-sm"
            >
              Continue to Manual Finalize
            </button>
          </div>
        </article>
      {/if}

      {#if trackStep === 3}
        <article class="p-2 fade-in">
          <h3 class="text-xl font-semibold text-zinc-100 [font-family:'Barlow_Condensed',_'IBM_Plex_Sans',sans-serif] mb-2 uppercase tracking-wide text-[#E50914]">
            {finalizeStep.title}
          </h3>
          <p class="text-sm leading-6 text-zinc-300 mb-2">{finalizeStep.summary}</p>
          <p class="text-sm leading-6 text-zinc-400 mb-4">{activeOutput.formatAdvice}</p>
          <CommandStep
            commands={finalizeStep.commands}
            description="Verify output UUID, then export safely"
            stepNumber={3}
            onExplain={setActiveCommand}
          />
          <div class="mt-6 flex justify-between">
            <button
              type="button"
              on:click={() => (trackStep = 2)}
              class="px-4 py-2 text-zinc-400 hover:text-zinc-200 transition text-sm"
            >
              Back
            </button>
            <button
              type="button"
              on:click={() => (trackStep = 4)}
              class="px-5 py-2.5 bg-[#E50914] text-white text-sm font-semibold rounded-lg hover:bg-[#E50914]/90 transition shadow-sm"
            >
              Continue to Automation
            </button>
          </div>
        </article>
      {/if}

      {#if trackStep === 4}
        <article class="p-2 fade-in min-w-0">
          <h3 class="text-xl font-semibold text-zinc-100 [font-family:'Barlow_Condensed',_'IBM_Plex_Sans',sans-serif] mb-2 uppercase tracking-wide text-[#E50914]">
            {automationStep.title}
          </h3>
          <p class="text-sm leading-6 text-zinc-300 mb-4">{automationStep.summary}</p>
          <CommandStep
            commands={automationStep.commands}
            description="Set up a script + timer so syncing keeps running automatically"
            stepNumber={4}
            onExplain={setActiveCommand}
          />
          <div class="mt-6 flex justify-between">
            <button
              type="button"
              on:click={() => (trackStep = 3)}
              class="px-4 py-2 text-zinc-400 hover:text-zinc-200 transition text-sm"
            >
              Back
            </button>
            <button
              type="button"
              on:click={() => (trackStep = 5)}
              class="px-5 py-2.5 bg-[#E50914] text-white text-sm font-semibold rounded-lg hover:bg-[#E50914]/90 transition shadow-sm"
            >
              Continue to Media Server
            </button>
          </div>
        </article>
      {/if}

      {#if trackStep === 5}
        <article class="p-2 fade-in min-w-0">
          <h3 class="text-xl font-semibold text-zinc-100 [font-family:'Barlow_Condensed',_'IBM_Plex_Sans',sans-serif] mb-2 uppercase tracking-wide text-[#E50914]">
            {jellyfinStep.title}
          </h3>
          <p class="text-sm leading-6 text-zinc-300 mb-4">{jellyfinStep.summary}</p>
          <CommandStep
            commands={jellyfinStep.commands}
            description="Install Docker, wire exactly to your library format, and start Jellyfin."
            stepNumber={5}
            onExplain={setActiveCommand}
          />
          <div class="mt-6 flex justify-between">
            <button
              type="button"
              on:click={() => (trackStep = 4)}
              class="px-4 py-2 text-zinc-400 hover:text-zinc-200 transition text-sm"
            >
              Back
            </button>
            <button
              type="button"
              on:click={() => (trackStep = 6)}
              class="px-5 py-2.5 bg-[#E50914] text-white text-sm font-semibold rounded-lg hover:bg-[#E50914]/90 transition shadow-sm"
            >
              Continue to Remote Access
            </button>
          </div>
        </article>
      {/if}

      {#if trackStep === 6}
        <article class="p-2 fade-in min-w-0">
          <h3 class="text-xl font-semibold text-zinc-100 [font-family:'Barlow_Condensed',_'IBM_Plex_Sans',sans-serif] mb-2 uppercase tracking-wide text-[#E50914]">
            {tailscaleStep.title}
          </h3>
          <p class="text-sm leading-6 text-zinc-300 mb-4">{tailscaleStep.summary}</p>
          <CommandStep
            commands={tailscaleStep.commands}
            description="Install Tailscale on Ubuntu to create a secure mesh network."
            stepNumber={6}
            onExplain={setActiveCommand}
          />
          <div class="mt-6 flex justify-start">
            <button
              type="button"
              on:click={() => (trackStep = 5)}
              class="px-4 py-2 text-zinc-400 hover:text-zinc-200 transition text-sm"
            >
              Back
            </button>
          </div>
        </article>
      {/if}
    </div>

    <aside class="grid gap-4 fade-in min-w-0 h-fit" style="animation-delay: 0.1s">
      <div class="rounded-2xl border border-zinc-400/20 bg-zinc-950/55 p-5">
        <h3 class="text-lg font-semibold text-zinc-100">Selected Route</h3>
        <p class="mt-2 text-sm text-zinc-300">{activeInput.title} to {activeOutput.title}</p>
        <p class="mt-3 text-sm leading-6 text-zinc-400">{activeInput.summary}</p>
      </div>

      <div class="rounded-2xl border border-[#E50914]/35 bg-[#E50914]/10 p-5">
        <h3 class="text-lg font-semibold text-zinc-100">End Goal: Hands-Off Pipeline</h3>
        <p class="mt-2 text-sm leading-6 text-zinc-200">
          Step 3 proves your path manually once. Step 4 turns it into an automated system that runs on a timer and syncs by UUID.
        </p>
      </div>

      {#if activeOutput.warning}
        <div class="rounded-xl border border-zinc-300/35 bg-zinc-100/10 px-4 py-3 text-sm leading-6 text-zinc-200">
          <strong class="text-zinc-100">Warning:</strong> {activeOutput.warning}
        </div>
      {/if}

      <div class="rounded-2xl border border-zinc-400/20 bg-zinc-950/55 p-5">
        <h3 class="text-lg font-semibold text-zinc-100">Operator Tips</h3>
        <p class="mt-2 text-sm leading-6 text-zinc-400">Click `Explain` on a command to load the most relevant tip here.</p>

        <article class="mt-4 rounded-xl border border-[#E50914]/55 bg-zinc-900/60 p-4">
          <h4 class="text-sm font-semibold text-zinc-100">{selectedTip.title}</h4>
          <p class="mt-2 text-sm leading-6 text-zinc-300">{selectedTip.body}</p>
        </article>
      </div>
    </aside>
  </div>

  <section class="mt-8 rounded-2xl border border-zinc-400/20 bg-zinc-950/45 p-5 fade-in" style="animation-delay: 0.2s">
    <h3 class="text-lg font-semibold text-zinc-100">Command explainers (always on)</h3>
    <p class="mt-2 text-sm leading-6 text-zinc-400">Each command has a matching explanation card. Use the `Explain` button beside a command to jump here.</p>

    <div class="mt-4 flex gap-4 overflow-x-auto pb-2">
      {#each activeStep.commands as command, index}
        <article
          id={`explainer-${command.id}`}
          class={`min-w-[260px] max-w-[320px] flex-shrink-0 rounded-xl border bg-zinc-900/60 p-4 transition-all duration-300 ${
            activeCommandId === command.id
              ? 'border-[#E50914]/80 ring-1 ring-[#E50914]/60'
              : 'border-zinc-500/30'
          }`}
        >
          <p class="text-[0.65rem] uppercase tracking-[0.14em] text-zinc-500">Command {index + 1}</p>
          <code class="mt-2 block text-xs text-zinc-200 whitespace-pre-wrap break-words">{command.command}</code>
          <p class="mt-3 text-sm leading-6 text-zinc-300">{command.explain}</p>
        </article>
      {/each}
    </div>
  </section>
</SurfaceSection>

<style>
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .fade-in {
    opacity: 0;
    animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }
</style>
