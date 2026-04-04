<script lang="ts">
  import { automationNotes, automationSnippet } from '../content'
  import NotesStack from './NotesStack.svelte'
  import SectionIntro from './SectionIntro.svelte'
  import SurfaceSection from './SurfaceSection.svelte'
  import TerminalCard from './TerminalCard.svelte'
</script>

<SurfaceSection id="automation" className="p-6 sm:p-8">
  <div class="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(320px,1.1fr)]">
    <div class="min-w-0">
      <SectionIntro
        eyebrow="Automation sketch"
        title="Show the idea, then let students wire it up."
        copy="The automation story is the heart of DODS: Linux notices a destination, systemd runs a script, and the script copies the cleaned library into the right place."
        narrow={true}
      />

      <TerminalCard
        title="Minimal udev + systemd shape"
        subtitle="Enough to explain the architecture"
        code={automationSnippet}
      />
    </div>

    <NotesStack cards={automationNotes} />
  </div>
</SurfaceSection>
