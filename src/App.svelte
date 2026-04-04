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
      
      <footer class="mt-16 pb-8 border-t border-zinc-800/50 pt-8 flex flex-col md:flex-row items-center justify-between text-zinc-500 text-sm">
        <p>© {new Date().getFullYear()} DODS Workshop. Built by <a href="https://antonioarcher.com" target="_blank" rel="noopener noreferrer" class="text-zinc-400 hover:text-white transition-colors">Antonio Archer</a>.</p>
        <div class="flex gap-4 mt-4 md:mt-0">
          <a href="https://github.com/AD-Archer/DODS" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors flex items-center gap-1.5">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            GitHub
          </a>
          <a href="https://antonioarcher.com" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors flex items-center gap-1.5">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
            Portfolio
          </a>
        </div>
      </footer>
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
