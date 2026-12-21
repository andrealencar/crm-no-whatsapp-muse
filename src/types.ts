export interface Pipeline { id: string; name: string; }
export interface Stage { id: string; pipelineId: string; name: string; position: number; }
export interface Label { id: string; name: string; color: string; }
export interface Card {
  id: string; pipelineId: string; stageId: string; title: string;
  contact: string; owner: string; value: number | null;
  labelIds: string[]; position: number; createdAt: string;
}
export interface Task { id: string; cardId: string; title: string; due: string; done: boolean; }
export interface Note { id: string; cardId: string; text: string; createdAt: string; }
export interface HistoryEvent { id: string; cardId: string; text: string; createdAt: string; }
export interface CrmState {
  pipelines: Pipeline[]; stages: Stage[]; labels: Label[]; cards: Card[];
  tasks: Task[]; notes: Note[]; history: HistoryEvent[]; lastPipelineId: string;
}
export const LABEL_COLORS = ['#ff6b5e', '#f5c542', '#5ea8ff', '#4ade80', '#c084fc', '#f472b6', '#2dd4bf', '#fb923c'];
export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
