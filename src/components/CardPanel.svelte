<script lang="ts">
  import { matchCards, samplePack, type AnswerCard } from '../lib/cards';
  import type { TranscriptLine } from '../lib/types';

  interface Props {
    liveTranscript: TranscriptLine | null;
    cards?: AnswerCard[];
  }
  let { liveTranscript, cards = samplePack }: Props = $props();

  // Freeze while the user speaks: only match the other speaker's final lines,
  // and keep the last confident card until a new question arrives.
  let shown = $state<{ card: AnswerCard; confidence: number } | null>(null);
  let abstained = $state(false);

  $effect(() => {
    const line = liveTranscript;
    if (!line || !line.isFinal || line.speaker === 'you' || !line.text.trim()) return;
    const result = matchCards(line.text, cards);
    if (result.low) {
      abstained = true;
    } else {
      abstained = false;
      shown = { card: result.ranked[0].card, confidence: result.confidence };
    }
  });
</script>

{#if shown}
  <div class="px-3 py-2 border-b border-emerald-400/20 bg-emerald-950/30 shrink-0 max-h-[45%] overflow-y-auto hud-scroll">
    <div class="flex items-center justify-between gap-2">
      <span class="text-[11px] font-semibold text-emerald-200">{shown.card.title}</span>
      <span class="text-[10px] font-mono text-emerald-300/80">{shown.confidence}% match</span>
    </div>
    <p class="mt-1 text-[13px] leading-relaxed text-slate-100 whitespace-pre-wrap">{shown.card.full}</p>
    {#if shown.card.bullets.length}
      <ul class="mt-1.5 text-[11px] text-slate-400 list-disc pl-4">
        {#each shown.card.bullets as b}<li>{b}</li>{/each}
      </ul>
    {/if}
    {#if shown.card.guardrail}
      <p class="mt-1.5 text-[11px] text-rose-300">⚠ {shown.card.guardrail}</p>
    {/if}
  </div>
{:else if abstained}
  <div class="px-3 py-1.5 border-b border-white/10 bg-white/[0.03] text-[11px] text-slate-400 shrink-0">
    No confident card for that — staying out of the way.
  </div>
{/if}
