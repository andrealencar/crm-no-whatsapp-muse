import type { CrmState } from './types';

const day = (offset: number) => {
  const d = new Date(); d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
};
const now = () => new Date().toISOString();

/** Dados 100% fictícios, marcados como exemplo. Apague os cards quando começar a usar. */
export function seedState(): CrmState {
  return {
    lastPipelineId: 'padrao',
    pipelines: [
      { id: 'padrao', name: 'Pipeline Padrão' },
      { id: 'vendas', name: 'Vendas' },
    ],
    stages: [
      { id: 'backlog', pipelineId: 'padrao', name: 'Backlog', position: 0 },
      { id: 'andamento', pipelineId: 'padrao', name: 'Em andamento', position: 1 },
      { id: 'concluido', pipelineId: 'padrao', name: 'Concluído', position: 2 },
      { id: 'lead', pipelineId: 'vendas', name: 'Novo lead', position: 0 },
      { id: 'negociando', pipelineId: 'vendas', name: 'Negociando', position: 1 },
      { id: 'fechado', pipelineId: 'vendas', name: 'Negócio fechado', position: 2 },
      { id: 'producao', pipelineId: 'vendas', name: 'Em produção', position: 3 },
      { id: 'vendas-concluido', pipelineId: 'vendas', name: 'Concluído', position: 4 },
    ],
    labels: [
      { id: 'campanha', name: 'campanha', color: '#ff6b5e' },
      { id: 'conteudo', name: 'conteúdo', color: '#f5c542' },
      { id: 'exemplo', name: 'exemplo', color: '#5ea8ff' },
      { id: 'lead-l', name: 'lead', color: '#4ade80' },
      { id: 'proposta', name: 'proposta', color: '#c084fc' },
    ],
    cards: [
      { id: 'c1', pipelineId: 'padrao', stageId: 'backlog', title: 'Exemplo: organizar ideias da semana', contact: 'Equipe fictícia', owner: 'Você', value: null, labelIds: ['exemplo', 'conteudo'], position: 0, createdAt: now() },
      { id: 'c2', pipelineId: 'padrao', stageId: 'backlog', title: 'Exemplo: revisar roteiro do próximo vídeo', contact: 'Equipe fictícia', owner: 'Você', value: null, labelIds: ['exemplo'], position: 1, createdAt: now() },
      { id: 'c3', pipelineId: 'padrao', stageId: 'andamento', title: 'Exemplo: montar página de vendas', contact: 'Cliente fictício A', owner: 'Você', value: 1200, labelIds: ['exemplo', 'campanha'], position: 0, createdAt: now() },
      { id: 'c4', pipelineId: 'padrao', stageId: 'concluido', title: 'Exemplo: publicar post da semana', contact: 'Equipe fictícia', owner: 'Você', value: null, labelIds: ['exemplo', 'conteudo'], position: 0, createdAt: now() },
      { id: 'c5', pipelineId: 'vendas', stageId: 'lead', title: 'Exemplo: orçamento para loja fictícia', contact: 'Loja Exemplo', owner: 'Você', value: 2500, labelIds: ['exemplo', 'lead-l'], position: 0, createdAt: now() },
      { id: 'c6', pipelineId: 'vendas', stageId: 'negociando', title: 'Exemplo: proposta de consultoria', contact: 'Empresa Exemplo', owner: 'Você', value: 4800, labelIds: ['exemplo', 'proposta'], position: 0, createdAt: now() },
      { id: 'c7', pipelineId: 'vendas', stageId: 'producao', title: 'Exemplo: entregar material do cliente', contact: 'Cliente fictício B', owner: 'Você', value: 900, labelIds: ['exemplo'], position: 0, createdAt: now() },
    ],
    tasks: [
      { id: 't1', cardId: 'c3', title: 'Escrever chamada principal', due: day(0), done: true },
      { id: 't2', cardId: 'c3', title: 'Revisar preços da página', due: day(0), done: false },
      { id: 't3', cardId: 'c3', title: 'Publicar e testar no celular', due: day(1), done: false },
      { id: 't4', cardId: 'c5', title: 'Ligar para confirmar o pedido', due: day(-1), done: false },
      { id: 't5', cardId: 'c6', title: 'Enviar proposta atualizada', due: day(0), done: false },
      { id: 't6', cardId: 'c6', title: 'Agendar reunião de fechamento', due: day(2), done: false },
    ],
    notes: [
      { id: 'n1', cardId: 'c3', text: 'Nota de exemplo: conferir tudo no celular antes de publicar.', createdAt: now() },
    ],
    history: [
      { id: 'h1', cardId: 'c3', text: 'Card de exemplo criado', createdAt: now() },
      { id: 'h2', cardId: 'c6', text: 'Card de exemplo criado', createdAt: now() },
    ],
  };
}
