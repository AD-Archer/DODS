<script lang="ts">
  import type { RunbookCommand } from '../runbook/commands'

  export let commands: RunbookCommand[] = []
  export let description = ''
  export let stepNumber = 0
  export let onExplain: (commandId: string) => void = () => {}

  let copiedCommandId = ''
  let copiedAll = false

  function commandBlock() {
    return commands.map((item) => item.command).join('\n\n')
  }

  async function copyCommand(command: string, commandId: string) {
    onExplain(commandId)
    await navigator.clipboard.writeText(command)
    copiedCommandId = commandId
    setTimeout(() => {
      copiedCommandId = ''
    }, 1500)
  }

  async function copyAllCommands() {
    await navigator.clipboard.writeText(commandBlock())
    copiedAll = true
    setTimeout(() => {
      copiedAll = false
    }, 1500)
  }

</script>

<div class="rounded-xl border border-zinc-700/50 bg-zinc-900/80 overflow-hidden mb-6 transition-all hover:border-zinc-500/50 shadow-lg w-full">
  {#if description}
    <div class="px-5 py-4 border-b border-zinc-800 bg-zinc-950/40 flex items-center justify-between gap-3">
      <div class="flex items-center gap-3">
        {#if stepNumber > 0}
          <div class="flex items-center justify-center w-6 h-6 rounded-full bg-[#E50914]/20 text-[#E50914] text-xs font-bold ring-1 ring-[#E50914]/50">
            {stepNumber}
          </div>
        {/if}
        <p class="text-sm font-medium text-zinc-300">{description}</p>
      </div>
      <button
        type="button"
        on:click={copyAllCommands}
        class="text-xs px-3 py-1.5 rounded-md border border-zinc-600 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 transition whitespace-nowrap"
      >
        {copiedAll ? 'Copied all' : 'Copy all'}
      </button>
    </div>
  {/if}

  <div class="grid gap-3 p-4">
    {#each commands as item}
      <div class="rounded-lg border border-zinc-700/60 bg-zinc-950/50 p-4">
        <div class="max-h-52 overflow-y-auto pr-1">
          <pre class="text-sm text-zinc-200 whitespace-pre-wrap break-all"><code>{item.command}</code></pre>
        </div>
        <div class="mt-3 flex gap-2">
          <button
            type="button"
            on:click={() => copyCommand(item.command, item.id)}
            class="text-xs px-3 py-1.5 rounded-md border border-zinc-600 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 transition"
          >
            {copiedCommandId === item.id ? 'Copied' : 'Copy'}
          </button>
          <button
            type="button"
            on:click={() => onExplain(item.id)}
            class="text-xs px-3 py-1.5 rounded-md border border-[#E50914]/60 bg-[#E50914]/20 hover:bg-[#E50914]/30 text-[#ffb6bb] transition"
          >
            Explain
          </button>
        </div>
      </div>
    {/each}
  </div>
</div>
