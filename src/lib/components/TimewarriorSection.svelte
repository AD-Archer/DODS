<script lang="ts">
  import { timewarriorNotes, timewarriorSetup } from '../content'
  import NotesStack from './NotesStack.svelte'
  import SectionIntro from './SectionIntro.svelte'
  import SurfaceSection from './SurfaceSection.svelte'
  import TerminalCard from './TerminalCard.svelte'
</script>

<SurfaceSection id="timewarrior" className="p-6 sm:p-8">
  <div class="grid gap-5 lg:grid-cols-[minmax(280px,0.9fr)_minmax(320px,1.1fr)]">
    <div>
      <SectionIntro
        eyebrow="Timewarrior"
        title="Track the build like a real workshop sprint."
        copy="Timewarrior gives students a simple way to log setup, ripping, debugging, and export time. It also helps them notice where the friction actually was."
        narrow={true}
      />

      <TerminalCard
        title="Quick setup"
        subtitle="Minimal first-day workflow"
        code={timewarriorSetup}
      />
    </div>

    <NotesStack cards={timewarriorNotes} />
  </div>
</SurfaceSection>
