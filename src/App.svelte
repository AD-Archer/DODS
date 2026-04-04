<script lang="ts">
  import type { InputKind, OutputKind } from './lib/content'
  import HeroSection from './lib/components/HeroSection.svelte'
  import PlannerSection from './lib/components/PlannerSection.svelte'
  import TrackSetupSection from './lib/components/TrackSetupSection.svelte'

  let selectedInput: InputKind = 'none'
  let selectedOutput: OutputKind = 'directory'
  let hasStarted = false
  let plannerStep = 1
</script>

<svelte:head>
  <title>DODS Workshop Docs</title>
  <meta
    name="description"
    content="Operator-first DODS docs: choose a media track and follow a focused runbook."
  />
</svelte:head>

{#if !hasStarted}
  <HeroSection onStart={() => {
    hasStarted = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }} />
{:else}
  <div class="min-h-screen bg-[radial-gradient(circle_at_15%_0%,rgba(250,250,250,0.1),transparent_20%),radial-gradient(circle_at_80%_5%,rgba(161,161,170,0.12),transparent_24%),linear-gradient(180deg,#070708_0%,#101013_40%,#040405_100%)] text-zinc-100 [font-family:'IBM_Plex_Sans',_'Avenir_Next',sans-serif]">
    <div class="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:linear-gradient(180deg,rgba(0,0,0,0.6),transparent_78%)]"></div>

    <div class="relative mx-auto w-[min(1160px,calc(100%-1rem))] py-3 sm:w-[min(1160px,calc(100%-2rem))] sm:py-6">
      <main class="grid gap-5 fade-in">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-2xl font-bold tracking-tight">System Configuration</h2>
          <button 
            on:click={() => {
              if (plannerStep > 1) {
                plannerStep -= 1;
              } else {
                hasStarted = false;
              }
            }}
            class="text-sm text-zinc-500 hover:text-zinc-300 transition"
          >
            ← {plannerStep > 1 ? 'Back directly' : 'Back to Overview'}
          </button>
        </div>
        {#if plannerStep < 3}
          <PlannerSection
            bind:selectedInput
            bind:selectedOutput
            bind:step={plannerStep}
          />
        {:else}
          <TrackSetupSection {selectedInput} {selectedOutput} />
        {/if}
      </main>
    </div>
  </div>
{/if}

<style>
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .fade-in {
    animation: fadeIn 0.5s ease-out forwards;
  }
</style>
