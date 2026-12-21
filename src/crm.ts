import type { CrmState } from './types';
import { uid } from './types';

/** Move/reordena um card. Sem beforeCardId, entra no fim da coluna destino. */
export function moveCardInState(prev: CrmState, cardId: string, targetStageId: string, beforeCardId: string | null): CrmState {
  const card = prev.cards.find(c => c.id === cardId);
  const stage = prev.stages.find(s => s.id === targetStageId);
  if (!card || !stage) return prev;
  const targetCards = prev.cards
    .filter(c => c.stageId === targetStageId && c.id !== cardId)
    .sort((a, b) => a.position - b.position);
  const idx = beforeCardId ? targetCards.findIndex(c => c.id === beforeCardId) : -1;
  const ordered = idx >= 0
    ? [...targetCards.slice(0, idx), card, ...targetCards.slice(idx)]
    : [...targetCards, card];
  const positions = new Map(ordered.map((c, i) => [c.id, i]));
  let next: CrmState = {
    ...prev,
    cards: prev.cards.map(c => {
      if (c.id === cardId) return { ...c, stageId: targetStageId, pipelineId: stage.pipelineId, position: positions.get(c.id)! };
      if (positions.has(c.id)) return { ...c, position: positions.get(c.id)! };
      return c;
    }),
  };
  if (card.stageId !== targetStageId) {
    next = { ...next, history: [...next.history, { id: uid(), cardId, text: `Movido para ${stage.name}`, createdAt: new Date().toISOString() }] };
  }
  return next;
}
