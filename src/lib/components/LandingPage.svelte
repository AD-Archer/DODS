<script lang="ts">
  import { onMount } from 'svelte';
  
  export let onStart: () => void;

  let observer: IntersectionObserver;
  let sections: HTMLElement[] = [];

  onMount(() => {
    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.2 });

    sections.forEach(sec => sec && observer.observe(sec));

    return () => {
      if (observer) observer.disconnect();
    };
  });
</script>

<main class="bg-[#030303] text-[#e5e5e5] font-sans antialiased overflow-x-hidden selection:bg-white selection:text-black">
  <!-- subtle background light -->
  <div class="fixed top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_50%_50%,rgba(20,20,25,1),rgba(3,3,3,1)_50%)] -z-10 pointer-events-none"></div>

  <!-- Hero -->
  <section bind:this={sections[0]} class="relative min-h-screen flex flex-col items-center justify-center px-6 opacity-0 translate-y-12 transition-all duration-[1.5s] ease-out text-center">
    <p class="uppercase tracking-[0.3em] text-xs text-[#666] mb-8 font-light">DODS Protocol</p>
    
    <h1 class="text-7xl md:text-[10rem] font-light italic mb-8" style="font-family: 'Newsreader', 'Times New Roman', serif;">
      Forever.
    </h1>
    
    <p class="text-lg md:text-2xl text-[#888] font-light max-w-lg leading-relaxed">
      Build your personal media server.<br/>No subscriptions. No internet required.
    </p>

    <div class="absolute bottom-16 left-1/2 -translate-x-1/2 opacity-50 flex flex-col items-center gap-4">
      <span class="text-[10px] tracking-widest uppercase">Scroll</span>
      <div class="w-[1px] h-12 bg-gradient-to-b from-[#e5e5e5] to-transparent"></div>
    </div>
  </section>

  <!-- Statement -->
  <section bind:this={sections[1]} class="min-h-[80vh] flex items-center justify-center px-6 opacity-0 translate-y-12 transition-all duration-[1.5s] ease-out">
    <h2 class="text-4xl md:text-7xl font-light leading-tight text-center max-w-4xl" style="font-family: 'Newsreader', 'Times New Roman', serif;">
      Stop renting <span class="italic text-[#666]">your taste</span> from platforms that <span class="border-b border-[#333] pb-2">delete it</span>.
    </h2>
  </section>

  <!-- Gallery/Options -->
  <section bind:this={sections[2]} class="py-32 px-6 md:px-24 opacity-0 translate-y-12 transition-all duration-[1.5s] ease-out">
    <div class="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 justify-center items-center">
      
      <div class="w-full md:w-1/3 group cursor-default">
        <p class="text-[10px] tracking-[0.2em] text-[#555] mb-4">01</p>
        <div class="h-[45vh] bg-[#0c0c0c] border border-[#1a1a1a] p-8 flex flex-col justify-end transition-all duration-700 group-hover:bg-[#111] group-hover:border-[#444] rounded-sm">
          <h3 class="text-2xl font-light mb-2">The Audio Vault</h3>
          <p class="text-sm text-[#777] font-light">Lossless archives of your CDs.</p>
        </div>
      </div>

      <div class="w-full md:w-1/3 group cursor-default md:translate-y-12">
        <p class="text-[10px] tracking-[0.2em] text-[#555] mb-4">02</p>
        <div class="h-[45vh] bg-[#0c0c0c] border border-[#1a1a1a] p-8 flex flex-col justify-end transition-all duration-700 group-hover:bg-[#111] group-hover:border-[#444] rounded-sm">
          <h3 class="text-2xl font-light mb-2">The Cinema</h3>
          <p class="text-sm text-[#777] font-light">4K streams from your Blu-Rays.</p>
        </div>
      </div>

      <div class="w-full md:w-1/3 group cursor-default md:translate-y-24">
        <p class="text-[10px] tracking-[0.2em] text-[#555] mb-4">03</p>
        <div class="h-[45vh] bg-[#0c0c0c] border border-[#1a1a1a] p-8 flex flex-col justify-end transition-all duration-700 group-hover:bg-[#111] group-hover:border-[#444] rounded-sm">
          <h3 class="text-2xl font-light mb-2">Cold Storage</h3>
          <p class="text-sm text-[#777] font-light">Air-gapped media on USB.</p>
        </div>
      </div>

    </div>
  </section>

  <!-- CTA -->
  <section bind:this={sections[3]} class="min-h-[80vh] flex flex-col items-center justify-center px-6 opacity-0 translate-y-12 transition-all duration-[1.5s] ease-out text-center">
    <h2 class="text-5xl md:text-8xl font-light italic mb-16" style="font-family: 'Newsreader', 'Times New Roman', serif;">
      Ready?
    </h2>
    <div class="relative group">
      <div class="absolute -inset-1 bg-gradient-to-r from-[#333] to-[#555] rounded-full blur opacity-20 group-hover:opacity-60 transition duration-1000"></div>
      <button
        on:click={onStart}
        class="relative border border-[#333] bg-[#030303] px-12 py-5 rounded-full uppercase tracking-widest text-[11px] hover:bg-white hover:text-black transition-all duration-500 hover:scale-105"
      >
        Start Setup
      </button>
    </div>
  </section>
</main>

<style>
  :global(.is-visible) {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
</style>
