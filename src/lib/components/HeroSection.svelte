<script lang="ts">
  import { onMount } from 'svelte'

  export let onStart: () => void = () => {}

  const archerImage = 'https://www.antonioarcher.com/images/antonioarcher.webp'
  const rustySoundImage = 'https://antonioarcher.com/images/projects/rustysound/desktop/desktoptheme1.webp'
  const jellyfinImage = 'https://miro.medium.com/v2/resize:fit:720/format:webp/1*2WFPqjDQVnnQgBUsHpQaPw.jpeg'

  let observer: IntersectionObserver
  let elements: HTMLElement[] = []
  let showDemoModal = false

  onMount(() => {
    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, { threshold: 0.15 })

    elements.forEach(el => el && observer.observe(el))

    return () => observer?.disconnect()
  })

  function scrollMoreInfo() {
    const el = document.getElementById('about-me');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function triggerDemoWarning() {
    showDemoModal = true;
  }

  function closeDemoModal() {
    showDemoModal = false;
  }
</script>

{#if showDemoModal}
<div class="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm transition-opacity">
  <button
    type="button"
    class="absolute inset-0"
    aria-label="Close demo modal"
    on:click={closeDemoModal}
  ></button>
  <div class="relative z-10 bg-[#141414] border border-zinc-800 p-8 flex flex-col items-center max-w-sm text-center rounded drop-shadow-2xl">
    <div class="w-16 h-16 rounded-full bg-[#E50914]/20 flex items-center justify-center text-[#E50914] mb-4">
      <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
    </div>
    <h3 class="text-xl font-bold text-white mb-2">This is a Demo</h3>
    <p class="text-zinc-400 text-sm mb-6">DODS is a real workshop, but this Netflix-style interface is purely a showcase. Click "Start Workshop" to start the actual setup.</p>
    <button on:click={closeDemoModal} class="w-full bg-white text-black font-bold py-3 rounded hover:bg-zinc-200 transition">Understood</button>
  </div>
</div>
{/if}

<div class="font-sans antialiased text-white min-h-screen bg-[#141414] overflow-x-hidden selection:bg-[#E50914] selection:text-white" style="font-family: 'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif;">
  
  <nav class="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-8 md:py-6 bg-gradient-to-b from-[#141414]/90 to-transparent flex justify-between items-center opacity-0 visible transition-opacity duration-1000" bind:this={elements[4]}>
    <button type="button" class="text-[#E50914] font-black text-xl md:text-2xl tracking-tighter uppercase cursor-pointer bg-transparent border-0 p-0" on:click={triggerDemoWarning}>DODS.</button>
    <div class="hidden md:flex gap-6 text-sm text-zinc-300 font-medium">
      <button type="button" class="text-white font-bold cursor-pointer bg-transparent border-0 p-0" on:click={triggerDemoWarning}>Home</button>
      <button type="button" class="hover:text-white transition cursor-pointer bg-transparent border-0 p-0" on:click={triggerDemoWarning}>Series</button>
      <button type="button" class="hover:text-white transition cursor-pointer bg-transparent border-0 p-0" on:click={triggerDemoWarning}>Films</button>
      <button type="button" class="hover:text-white transition cursor-pointer bg-transparent border-0 p-0" on:click={triggerDemoWarning}>My List</button>
    </div>
    <button type="button" class="w-8 h-8 rounded bg-zinc-800 border border-zinc-700 cursor-pointer overflow-hidden p-0" on:click={triggerDemoWarning} aria-label="Open demo warning">
      <img src={archerImage} alt="Profile" class="w-full h-full object-cover">
    </button>
  </nav>

  <!-- Section 1: Cinematic Hero -->
  <section bind:this={elements[0]} class="relative min-h-[95vh] flex flex-col justify-end pt-28 pb-20 px-6 md:px-16 reveal">
    <div class="absolute inset-0 z-0 overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-b from-[#141414]/80 via-transparent to-[#141414] z-10 block"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/80 to-transparent z-10 w-full md:w-3/4"></div>
      <img src="https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=2000&auto=format&fit=crop" class="absolute right-0 top-0 w-full h-full object-cover opacity-60 mix-blend-luminosity scale-105" alt="Cinematic background">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(229,9,20,0.15),transparent_50%)] z-10 mix-blend-screen"></div>
    </div>

    <div class="relative z-20 max-w-4xl">
      <div class="flex items-center gap-3 mb-4 md:mb-6 mt-auto">
        <span class="bg-[#E50914] text-white font-black px-2 py-0.5 text-[10px] md:text-xs tracking-widest rounded-sm">N</span>
        <span class="text-zinc-400 text-xs md:text-sm tracking-widest uppercase font-bold letter-spacing-2">DODS Original Series</span>
      </div>
      
      <h1 class="text-5xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-[1.05] mb-4 md:mb-6 uppercase drop-shadow-2xl">
        Build Your Own
        <span class="block text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-500">Streaming Empire.</span>
      </h1>
      
      <div class="flex items-center flex-wrap gap-2 md:gap-4 mb-6 text-zinc-400 font-bold text-xs md:text-sm">
        <span class="text-green-500">98% Match</span>
        <span class="border border-zinc-600 px-1.5 py-0.5 rounded text-xs opacity-80">TV-MA</span>
        <span>2026</span>
        <span>3 Seasons</span>
        <span class="border border-zinc-600 px-1 rounded text-xs opacity-80">HD</span>
      </div>

      <p class="text-lg md:text-2xl text-zinc-100 font-medium max-w-2xl leading-snug mb-10 drop-shadow-lg">
        Stop paying monthly for access. Learn to rip, encode, and serve your own Netflix and Spotify copies from hardware you own. Let's make it permanent.
      </p>
      
      <div class="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
        <button 
          on:click={scrollMoreInfo}
          class="flex items-center justify-center gap-2 bg-white text-black px-8 py-3 rounded text-lg font-bold hover:bg-zinc-200 transition-colors w-full sm:w-auto min-w-[160px]"
        >
          <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          Continue
        </button>
        <button 
          on:click={scrollMoreInfo}
          class="flex items-center justify-center gap-2 bg-[#6d6d6eb3] text-white px-8 py-3 rounded text-lg font-bold hover:bg-[#6d6d6e] transition-colors w-full sm:w-auto min-w-[160px]"
        >
          <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          More Info
        </button>
      </div>
    </div>
  </section>

  <!-- Section 2: About Me (Documentary Style) -->
  <section id="about-me" bind:this={elements[1]} class="relative py-20 px-8 md:px-16 reveal z-20 bg-[#141414]">
    <div class="max-w-[1600px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
      <div class="relative aspect-video bg-black rounded-md overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] group border border-zinc-800">
        <!-- Mock Video Player -->
        <img src={archerImage} alt="Antonio Archer" class="absolute inset-0 w-full h-full object-cover object-center opacity-80" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30"></div>
        <!-- Video Controls overlay -->
        <div class="absolute inset-0 flex items-center justify-center cursor-pointer">
          <div class="w-20 h-20 rounded-full border-2 border-white flex items-center justify-center bg-black/40 backdrop-blur-sm group-hover:bg-white group-hover:text-black transition-all">
             <svg class="w-10 h-10 ml-2" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </div>
        </div>
        <div class="absolute bottom-0 left-0 right-0 p-4">
          <div class="w-full h-1 bg-zinc-600 rounded-full mb-3"><div class="w-1/3 h-full bg-[#E50914] rounded-full relative"><div class="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-[#E50914] rounded-full border-2 border-[#141414]"></div></div></div>
          <div class="flex justify-between text-xs text-white font-medium">
            <span>24:05</span>
            <span>-58:12</span>
          </div>
        </div>
      </div>
      <div>
        <h2 class="text-3xl md:text-5xl font-black uppercase mb-4 tracking-tighter">The Director's Cut</h2>
        <h3 class="text-xl text-[#E50914] font-bold mb-6">Antonio Archer</h3>
        <p class="text-lg text-zinc-300 leading-relaxed font-medium mb-6">
          I grew up seeing my grandfather use a PC with dual disc drives to copy discs from Redbox, Blockbuster, and mailed Netflix DVDs. 
          Since 2024, I have treated my own media server like long-term infrastructure. 
        </p>
        <p class="text-lg text-zinc-300 leading-relaxed font-medium">
          DODS is not about collecting random tooling. It is about learning one durable pipeline: ingest media, normalize folders, and export in a way that still works next year.
        </p>
      </div>
    </div>
  </section>

  <!-- Section 3: End Goals (Jellyfin & Rusty Sound) -->
  <section bind:this={elements[2]} class="relative py-16 px-8 md:px-16 reveal z-20">
    <div class="max-w-[1600px] mx-auto">
      <h2 class="text-2xl font-bold text-[#e5e5e5] mb-6">Blockbusters You Can Build</h2>
      <div class="grid md:grid-cols-2 gap-8">
        <!-- Jellyfin End Goal -->
        <article class="bg-[#0a0a0a] rounded-lg overflow-hidden border border-zinc-800/60 transition hover:border-[#E50914]/50 group">
          <div class="relative aspect-[16/9] bg-black overflow-hidden">
            <img src={jellyfinImage} alt="Jellyfin UI" class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
            <div class="absolute top-2 right-2 bg-black/80 px-2 py-1 rounded text-xs font-bold text-white uppercase border border-zinc-700">The Video Target</div>
          </div>
          <div class="p-8 pb-10">
            <span class="text-[#E50914] font-black uppercase tracking-widest text-xs mb-2 block">DODS Season Finale</span>
            <h3 class="text-3xl font-bold mb-3 uppercase tracking-tight">Your Own Netflix</h3>
            <p class="text-zinc-400 font-medium">Host your own streaming service using Jellyfin. Serve your 4K movies and shows directly to your Smart TV, laptop, or phone without buffering or monthly fees.</p>
          </div>
        </article>

        <!-- Rusty Sound End Goal -->
        <article class="bg-[#0a0a0a] rounded-lg overflow-hidden border border-zinc-800/60 transition hover:border-[#E50914]/50 group">
          <div class="relative aspect-[16/9] bg-black overflow-hidden">
            <img src={rustySoundImage} alt="Rusty Sound UI" class="w-full h-full object-cover object-left-top transform group-hover:scale-105 transition-transform duration-700" />
            <div class="absolute top-2 right-2 bg-black/80 px-2 py-1 rounded text-xs font-bold text-white uppercase border border-zinc-700">The Audio Target</div>
          </div>
          <div class="p-8 pb-10">
            <span class="text-[#E50914] font-black uppercase tracking-widest text-xs mb-2 block">Spin-off Series</span>
            <h3 class="text-3xl font-bold mb-3 uppercase tracking-tight">Rusty Sound</h3>
            <p class="text-zinc-400 font-medium">An app I built to listen to and download music ripped from my CDs. Host a FLAC library and stream it directly to your devices anywhere in the world.</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- Section 4: What You'll Learn -->
  <section bind:this={elements[3]} class="relative py-16 px-8 md:px-16 reveal z-20 bg-[#141414]">
    <div class="max-w-[1600px] mx-auto">
      <div class="flex items-end justify-between mb-8 border-b border-zinc-800 pb-2">
        <h2 class="text-3xl font-bold text-[#e5e5e5]">Episodes: What You'll Learn</h2>
        <span class="text-zinc-500 font-bold mb-1">Season 1</span>
      </div>
      
      <div class="space-y-4">
        <!-- Episode 1 -->
        <div class="group flex flex-col md:flex-row gap-6 p-4 rounded hover:bg-zinc-800/50 transition border-b border-zinc-800/50 pb-6">
          <div class="text-3xl font-black text-zinc-700 md:w-12 group-hover:text-white transition flex items-center justify-center">1</div>
          <div class="relative w-full md:w-48 aspect-video bg-zinc-900/50 rounded overflow-hidden flex-shrink-0 flex items-center justify-center group-hover:bg-zinc-800 transition duration-500">
             <div class="absolute inset-0 border border-zinc-700/50 rounded z-10 pointer-events-none"></div>
             <svg class="w-16 h-16 text-zinc-600 group-hover:text-[#E50914] transition duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
               <circle cx="12" cy="12" r="10" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
               <circle cx="12" cy="12" r="3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
             </svg>
          </div>
          <div class="flex-1 flex flex-col justify-center">
            <h4 class="text-lg font-bold text-white mb-2 group-hover:text-[#E50914] transition">Ingest & Physical Media</h4>
            <p class="text-zinc-400 text-sm md:text-base leading-relaxed">Rip DVDs, Blurays, and CDs. Convert physical discs into pristine digital files using MakeMKV and Exact Audio Copy.</p>
          </div>
          <div class="text-zinc-600 font-bold text-sm md:mt-0 mt-2 flex items-center justify-center">45m</div>
        </div>

        <!-- Episode 2 -->
        <div class="group flex flex-col md:flex-row gap-6 p-4 rounded hover:bg-zinc-800/50 transition border-b border-zinc-800/50 pb-6">
          <div class="text-3xl font-black text-zinc-700 md:w-12 group-hover:text-white transition flex items-center justify-center">2</div>
          <div class="relative w-full md:w-48 aspect-video bg-zinc-900/50 rounded overflow-hidden flex-shrink-0 flex items-center justify-center group-hover:bg-zinc-800 transition duration-500">
             <div class="absolute inset-0 border border-zinc-700/50 rounded z-10 pointer-events-none"></div>
             <span class="text-5xl font-black text-zinc-600 group-hover:text-[#E50914] tracking-tighter transition duration-500">&lt;%</span>
          </div>
          <div class="flex-1 flex flex-col justify-center">
            <h4 class="text-lg font-bold text-white mb-2 group-hover:text-[#E50914] transition">Normalize & Encode</h4>
            <p class="text-zinc-400 text-sm md:text-base leading-relaxed">Compress massive MKV files without losing quality using Handbrake. Learn folder structures (Radarr/Sonarr formats) that media servers understand natively.</p>
          </div>
          <div class="text-zinc-600 font-bold text-sm md:mt-0 mt-2 flex items-center justify-center">60m</div>
        </div>

        <!-- Episode 3 -->
        <div class="group flex flex-col md:flex-row gap-6 p-4 rounded hover:bg-zinc-800/50 transition">
          <div class="text-3xl font-black text-zinc-700 md:w-12 group-hover:text-white transition flex items-center justify-center">3</div>
          <div class="relative w-full md:w-48 aspect-video bg-zinc-900 rounded overflow-hidden flex-shrink-0">
             <div class="absolute inset-0 border border-zinc-700/50 rounded z-10 pointer-events-none"></div>
             <img src="https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=1974&auto=format&fit=crop" class="w-full h-full object-cover opacity-60 mix-blend-luminosity group-hover:mix-blend-normal group-hover:opacity-100 transition duration-500" alt="Automate Export">
          </div>
          <div class="flex-1 flex flex-col justify-center">
            <h4 class="text-lg font-bold text-white mb-2 group-hover:text-[#E50914] transition">Automate & Export</h4>
            <p class="text-zinc-400 text-sm md:text-base leading-relaxed">Use basic scripting and Docker to automate imports. Deploy Jellyfin and navidrome/Rusty Sound to create your personal streaming ecosystem.</p>
          </div>
          <div class="text-zinc-600 font-bold text-sm md:mt-0 mt-2 flex items-center justify-center">90m</div>
        </div>
      </div>
      
      <div class="mt-16 flex justify-center pb-8">
        <button 
          on:click={onStart}
          class="flex items-center justify-center gap-3 bg-[#E50914] text-white px-10 py-4 rounded-md text-xl font-bold uppercase tracking-wide hover:bg-[#b80710] transition-transform hover:scale-105 duration-300 shadow-[0_0_30px_rgba(229,9,20,0.3)]"
        >
          <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          Start Workshop
        </button>
      </div>
    </div>
  </section>

  <footer class="pb-8 pt-8 flex flex-col items-center justify-center text-zinc-500 text-sm gap-2">
    <p>© {new Date().getFullYear()} DODS Workshop. Built by <a href="https://antonioarcher.com" target="_blank" rel="noopener noreferrer" class="text-zinc-400 hover:text-white transition-colors border-b border-transparent hover:border-white">Antonio Archer</a>.</p>
    <div class="flex gap-4 mt-2">
      <a href="https://github.com/AD-Archer/DODS" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors flex items-center gap-1.5 border border-zinc-800 bg-zinc-900/50 px-3 py-1.5 rounded-full">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
        GitHub
      </a>
      <a href="https://antonioarcher.com" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors flex items-center gap-1.5 border border-zinc-800 bg-zinc-900/50 px-3 py-1.5 rounded-full">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
        Portfolio
      </a>
    </div>
  </footer>

</div>

<style>
  .reveal {
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  }
  :global(.visible) {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
</style>
