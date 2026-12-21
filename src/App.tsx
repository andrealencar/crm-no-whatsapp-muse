import { useEffect, useMemo, useRef, useState } from 'react';
import type { Card, CrmState, Label } from './types';
import { LABEL_COLORS, uid } from './types';
import { seedState } from './seed';
import { moveCardInState } from './crm';

const STORAGE_KEY = 'crm-no-whatsapp-muse-v1';

function loadState(): CrmState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as CrmState;
  } catch { /* usa seed */ }
  return seedState();
}

const money = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const todayStr = () => new Date().toISOString().slice(0, 10);
const fmtDate = (iso: string) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
};

interface DragInfo {
  cardId: string; title: string; x: number; y: number; w: number;
  targetStageId: string | null; beforeCardId: string | null; active: boolean;
}

export default function App() {
  const [state, setState] = useState<CrmState>(loadState);
  const [pipelineId, setPipelineId] = useState(state.lastPipelineId || state.pipelines[0]?.id);
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [ownerFilter, setOwnerFilter] = useState('');
  const [labelFilter, setLabelFilter] = useState('');
  const [newCardStage, setNewCardStage] = useState<string | null>(null);
  const [detailCardId, setDetailCardId] = useState<string | null>(null);
  const [moveCardId, setMoveCardId] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [activeStageChip, setActiveStageChip] = useState<string | null>(null);
  const [drag, setDrag] = useState<DragInfo | null>(null);

  const boardRef = useRef<HTMLDivElement>(null);
  const columnRefs = useRef(new Map<string, HTMLElement>());
  const dragRef = useRef<{ cardId: string; startX: number; startY: number; info: DragInfo } | null>(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, lastPipelineId: pipelineId }));
  }, [state, pipelineId]);

  const pipeline = state.pipelines.find(p => p.id === pipelineId) ?? state.pipelines[0];
  const stages = useMemo(
    () => state.stages.filter(s => s.pipelineId === pipeline?.id).sort((a, b) => a.position - b.position),
    [state.stages, pipeline],
  );
  const owners = useMemo(() => [...new Set(state.cards.map(c => c.owner).filter(Boolean))], [state.cards]);
  const filtersActive = Boolean(search || ownerFilter || labelFilter);

  const visibleCards = (stageId: string): Card[] => state.cards
    .filter(c => c.stageId === stageId)
    .filter(c => !search || `${c.title} ${c.contact} ${c.owner}`.toLowerCase().includes(search.toLowerCase()))
    .filter(c => !ownerFilter || c.owner === ownerFilter)
    .filter(c => !labelFilter || c.labelIds.includes(labelFilter))
    .sort((a, b) => a.position - b.position);

  const pipelineCards = state.cards.filter(c => c.pipelineId === pipeline?.id);
  const totals = {
    cards: pipelineCards.length,
    value: pipelineCards.reduce((sum, c) => sum + (c.value ?? 0), 0),
    today: state.tasks.filter(t => !t.done && t.due === todayStr()).length,
    overdue: state.tasks.filter(t => !t.done && t.due && t.due < todayStr()).length,
  };

  const addHistory = (s: CrmState, cardId: string, text: string): CrmState => ({
    ...s, history: [...s.history, { id: uid(), cardId, text, createdAt: new Date().toISOString() }],
  });

  function switchPipeline(id: string) {
    setPipelineId(id); setSearch(''); setOwnerFilter(''); setLabelFilter(''); setActiveStageChip(null);
    boardRef.current?.scrollTo({ left: 0 });
  }

  function moveCard(cardId: string, targetStageId: string, beforeCardId: string | null) {
    setState(prev => moveCardInState(prev, cardId, targetStageId, beforeCardId));
  }

  // ---------- Arrastar (tela maior, mouse) ----------
  function onCardPointerDown(e: React.PointerEvent, card: Card) {
    if (e.pointerType === 'touch' || window.innerWidth <= 768) return;
    if ((e.target as HTMLElement).closest('button,input,select,textarea,a,label')) return;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    dragRef.current = {
      cardId: card.id, startX: e.clientX, startY: e.clientY,
      info: { cardId: card.id, title: card.title, x: e.clientX, y: e.clientY, w: rect.width, targetStageId: card.stageId, beforeCardId: null, active: false },
    };
  }

  useEffect(() => {
    function onMove(e: PointerEvent) {
      const d = dragRef.current;
      if (!d) return;
      if (!d.info.active && Math.hypot(e.clientX - d.startX, e.clientY - d.startY) < 6) return;
      d.info.active = true;
      d.info.x = e.clientX; d.info.y = e.clientY;
      // coluna destino: a que contém o ponteiro, ou a mais próxima
      let best: { stageId: string; dist: number } | null = null;
      columnRefs.current.forEach((el, stageId) => {
        const r = el.getBoundingClientRect();
        const dist = e.clientX < r.left ? r.left - e.clientX : e.clientX > r.right ? e.clientX - r.right : 0;
        if (!best || dist < best.dist) best = { stageId, dist };
      });
      if (best) {
        const stageId = (best as { stageId: string }).stageId;
        d.info.targetStageId = stageId;
        const els = [...document.querySelectorAll<HTMLElement>(`[data-column="${stageId}"] [data-card-id]`)];
        let before: string | null = null;
        for (const el of els) {
          if (el.dataset.cardId === d.cardId) continue;
          const r = el.getBoundingClientRect();
          if (e.clientY < r.top + r.height / 2) { before = el.dataset.cardId!; break; }
        }
        d.info.beforeCardId = before;
      }
      // rolagem automática nas bordas do quadro
      const board = boardRef.current;
      if (board) {
        const r = board.getBoundingClientRect();
        if (e.clientX > r.right - 48) board.scrollLeft += 14;
        if (e.clientX < r.left + 48) board.scrollLeft -= 14;
      }
      setDrag({ ...d.info });
    }
    function onUp() {
      const d = dragRef.current;
      dragRef.current = null;
      setDrag(null);
      if (d?.info.active && d.info.targetStageId) {
        suppressClick.current = true;
        moveCard(d.cardId, d.info.targetStageId, d.info.beforeCardId);
        setTimeout(() => { suppressClick.current = false; }, 50);
      }
    }
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); };
  }, [state]);

  function onBoardScroll() {
    const board = boardRef.current;
    if (!board || window.innerWidth > 768) return;
    let best: { id: string; dist: number } | null = null;
    columnRefs.current.forEach((el, id) => {
      const dist = Math.abs(el.offsetLeft - board.scrollLeft - 12);
      if (!best || dist < best.dist) best = { id, dist };
    });
    if (best) setActiveStageChip((best as { id: string }).id);
  }

  const labelById = (id: string) => state.labels.find(l => l.id === id);
  const detailCard = state.cards.find(c => c.id === detailCardId) ?? null;
  const moveCardObj = state.cards.find(c => c.id === moveCardId) ?? null;

  return (
    <div className="app">
      <header className="topbar">
        <select className="pipeline-select" value={pipeline?.id} onChange={e => switchPipeline(e.target.value)} aria-label="Pipeline">
          {state.pipelines.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <div className="topbar-actions">
          <button className="btn-ghost" onClick={() => setSettingsOpen(true)} aria-label="Configurações" title="Configurações">⚙</button>
          <button className="btn-ghost chevron" onClick={() => setMenuOpen(o => !o)} aria-label={menuOpen ? 'Fechar filtros' : 'Abrir filtros'}>
            {menuOpen ? '⌃' : '⌄'}{filtersActive && <span className="filter-dot" />}
          </button>
          <button className="btn-new" onClick={() => setNewCardStage(stages[0]?.id ?? '')}>+ Nova</button>
        </div>
      </header>

      {menuOpen && (
        <section className="retractable">
          <div className="filters">
            <input placeholder="Buscar card, contato ou responsável…" value={search} onChange={e => setSearch(e.target.value)} />
            <select value={ownerFilter} onChange={e => setOwnerFilter(e.target.value)}>
              <option value="">Todos os responsáveis</option>
              {owners.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
            <select value={labelFilter} onChange={e => setLabelFilter(e.target.value)}>
              <option value="">Todas as labels</option>
              {state.labels.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
            {filtersActive && <button className="btn-ghost" onClick={() => { setSearch(''); setOwnerFilter(''); setLabelFilter(''); }}>Limpar</button>}
          </div>
          <div className="totals">
            <div className="total"><strong>{totals.cards}</strong><span>cards</span></div>
            <div className="total"><strong>{money(totals.value)}</strong><span>valor total</span></div>
            <div className="total"><strong>{totals.today}</strong><span>vencem hoje</span></div>
            <div className="total"><strong>{totals.overdue}</strong><span>atrasadas</span></div>
          </div>
        </section>
      )}

      <nav className="stage-chips" aria-label="Etapas">
        <button className={!activeStageChip ? 'chip active' : 'chip'} onClick={() => { setActiveStageChip(null); boardRef.current?.scrollTo({ left: 0, behavior: 'smooth' }); }}>Todas</button>
        {stages.map(s => (
          <button key={s.id} className={activeStageChip === s.id ? 'chip active' : 'chip'}
            onClick={() => columnRefs.current.get(s.id)?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' })}>
            {s.name}
          </button>
        ))}
        <button className="chip" onClick={() => setSettingsOpen(true)}>Etapas</button>
      </nav>

      <main className="board" ref={boardRef} onScroll={onBoardScroll}>
        {stages.map(stage => {
          const cards = visibleCards(stage.id);
          const isTarget = drag?.active && drag.targetStageId === stage.id;
          return (
            <section key={stage.id} data-column={stage.id}
              ref={el => { if (el) columnRefs.current.set(stage.id, el); else columnRefs.current.delete(stage.id); }}
              className={`column${isTarget ? ' drop-target' : ''}`}>
              <header className="column-head">
                <h2>{stage.name}</h2>
                <span className="count">{state.cards.filter(c => c.stageId === stage.id).length}</span>
                <button className="btn-ghost small" onClick={() => setNewCardStage(stage.id)} aria-label={`Nova demanda em ${stage.name}`}>+</button>
              </header>
              <div className="column-cards">
                {cards.map(card => (
                  <div key={card.id}>
                    {isTarget && drag.beforeCardId === card.id && <div className="insert-line" />}
                    <article data-card-id={card.id}
                      className={`card${drag?.active && drag.cardId === card.id ? ' dragging' : ''}`}
                      onPointerDown={e => onCardPointerDown(e, card)}
                      onClick={() => { if (!suppressClick.current) setDetailCardId(card.id); }}>
                      <div className="card-top">
                        <span className="card-owner"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" /></svg>{card.owner}</span>
                        <span className="card-date">{new Date(card.createdAt).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <h3>{card.title}</h3>
                      {card.contact && <p className="meta">{card.contact}</p>}
                      {card.value != null && <p className="meta"><span className="value">{money(card.value)}</span></p>}
                      {card.labelIds.length > 0 && (
                        <div className="card-labels">
                          {card.labelIds.map(id => { const l = labelById(id); return l ? <span key={id} className="label-chip" style={{ borderColor: l.color, color: l.color }}><i style={{ background: l.color }} />{l.name}</span> : null; })}
                        </div>
                      )}
                      <TaskSummary state={state} cardId={card.id} />
                      <div className="card-actions">
                        <button className="btn-ghost small move-btn" onClick={e => { e.stopPropagation(); setMoveCardId(card.id); }}>Mover</button>
                        <button className="btn-ghost small" onClick={e => { e.stopPropagation(); setDetailCardId(card.id); }}>Detalhes</button>
                      </div>
                    </article>
                  </div>
                ))}
                {isTarget && drag.beforeCardId === null && <div className="insert-line" />}
                {cards.length === 0 && <p className="empty">Nenhum card aqui</p>}
              </div>
            </section>
          );
        })}
      </main>

      {drag?.active && (
        <div className="drag-ghost" style={{ left: drag.x - drag.w / 2, top: drag.y - 24, width: drag.w }}>{drag.title}</div>
      )}

      {newCardStage !== null && (
        <NewCardModal state={state} setState={setState} pipelineId={pipeline.id} stageId={newCardStage}
          onClose={() => setNewCardStage(null)} addHistory={addHistory} />
      )}
      {detailCard && (
        <DetailModal state={state} setState={setState} card={detailCard} addHistory={addHistory}
          onClose={() => setDetailCardId(null)} />
      )}
      {moveCardObj && (
        <Modal title="Mover card" onClose={() => setMoveCardId(null)}>
          <p className="meta">{moveCardObj.title}</p>
          <div className="move-list">
            {stages.map(s => (
              <button key={s.id} className="btn-secondary" disabled={s.id === moveCardObj.stageId}
                onClick={() => { moveCard(moveCardObj.id, s.id, null); setMoveCardId(null); }}>
                {s.name}{s.id === moveCardObj.stageId ? ' (atual)' : ''}
              </button>
            ))}
          </div>
        </Modal>
      )}
      {settingsOpen && (
        <SettingsModal state={state} setState={setState} pipelineId={pipeline.id}
          onClose={() => setSettingsOpen(false)}
          onPipelineDeleted={id => { if (id === pipelineId) { const other = state.pipelines.find(p => p.id !== id); if (other) switchPipeline(other.id); } }} />
      )}
    </div>
  );
}

function TaskSummary({ state, cardId }: { state: CrmState; cardId: string }) {
  const tasks = state.tasks.filter(t => t.cardId === cardId);
  if (tasks.length === 0) return null;
  const done = tasks.filter(t => t.done).length;
  const next = tasks.filter(t => !t.done).sort((a, b) => a.due.localeCompare(b.due))[0];
  return (
    <div className="task-summary">
      <div className="progress"><i style={{ width: `${(done / tasks.length) * 100}%` }} /></div>
      <span>{done}/{tasks.length} tarefas{next && <> · {next.title} ({fmtDate(next.due)})</>}</span>
    </div>
  );
}

function Modal({ title, onClose, children, footer }: {
  title: string; onClose: () => void; children: React.ReactNode; footer?: React.ReactNode;
}) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-label={title} onClick={e => e.stopPropagation()}>
        <header className="modal-head">
          <h2>{title}</h2>
          <button className="btn-ghost" onClick={onClose} aria-label="Fechar">✕</button>
        </header>
        <div className="modal-body">{children}</div>
        {footer && <footer className="modal-footer">{footer}</footer>}
      </div>
    </div>
  );
}

/** Seleção de labels por chips + criação rápida (nome e cor) dentro do formulário. */
function LabelPicker({ state, setState, selected, onToggle }: {
  state: CrmState; setState: React.Dispatch<React.SetStateAction<CrmState>>;
  selected: string[]; onToggle: (id: string) => void;
}) {
  const [name, setName] = useState('');
  const [color, setColor] = useState(LABEL_COLORS[2]);
  const [error, setError] = useState('');
  function create() {
    const trimmed = name.trim();
    if (!trimmed) { setError('Dê um nome para a label.'); return; }
    if (state.labels.some(l => l.name.toLowerCase() === trimmed.toLowerCase())) { setError('Já existe uma label com esse nome.'); return; }
    const label: Label = { id: uid(), name: trimmed, color };
    setState(s => ({ ...s, labels: [...s.labels, label] }));
    onToggle(label.id); setName(''); setError('');
  }
  return (
    <div className="field">
      <span className="field-label">Labels</span>
      <div className="label-picker">
        {state.labels.map(l => (
          <button type="button" key={l.id} onClick={() => onToggle(l.id)}
            className={`label-chip toggle${selected.includes(l.id) ? ' selected' : ''}`}
            style={{ borderColor: l.color, color: l.color }}>
            <i style={{ background: l.color }} />{l.name}
          </button>
        ))}
      </div>
      <div className="new-label-row">
        <input placeholder="Nova label… ex.: urgente" value={name} onChange={e => setName(e.target.value)} />
        <button type="button" className="btn-secondary" onClick={create}>+ Criar label</button>
      </div>
      <div className="swatches">
        {LABEL_COLORS.map(c => (
          <button type="button" key={c} aria-label={`Cor ${c}`} onClick={() => setColor(c)}
            className={`swatch${color === c ? ' selected' : ''}`} style={{ background: c }}>
            {color === c ? '✓' : ''}
          </button>
        ))}
      </div>
      {error && <p className="error">{error}</p>}
    </div>
  );
}

type SetState = React.Dispatch<React.SetStateAction<CrmState>>;
type AddHistory = (s: CrmState, cardId: string, text: string) => CrmState;

function NewCardModal({ state, setState, pipelineId, stageId, onClose, addHistory }: {
  state: CrmState; setState: SetState; pipelineId: string; stageId: string;
  onClose: () => void; addHistory: AddHistory;
}) {
  const [title, setTitle] = useState('');
  const [contact, setContact] = useState('');
  const [owner, setOwner] = useState('Você');
  const [value, setValue] = useState('');
  const [note, setNote] = useState('');
  const [labelIds, setLabelIds] = useState<string[]>([]);
  const [pipe, setPipe] = useState(pipelineId);
  const [stage, setStage] = useState(stageId);
  const pipeStages = state.stages.filter(s => s.pipelineId === pipe).sort((a, b) => a.position - b.position);

  function create() {
    if (!title.trim()) return;
    const id = uid();
    setState(prev => {
      const position = prev.cards.filter(c => c.stageId === stage).length;
      let next: CrmState = {
        ...prev,
        cards: [...prev.cards, {
          id, pipelineId: pipe, stageId: stage, title: title.trim(), contact: contact.trim(),
          owner: owner.trim(), value: value ? Number(value.replace(',', '.')) : null,
          labelIds, position, createdAt: new Date().toISOString(),
        }],
        notes: note.trim() ? [...prev.notes, { id: uid(), cardId: id, text: note.trim(), createdAt: new Date().toISOString() }] : prev.notes,
      };
      next = addHistory(next, id, 'Card criado');
      return next;
    });
    onClose();
  }

  return (
    <Modal title="Nova demanda" onClose={onClose} footer={<>
      <button className="btn-primary grow" onClick={create} disabled={!title.trim()}>Criar demanda</button>
      <button className="btn-secondary" onClick={onClose}>Cancelar</button>
    </>}>
      <label className="field"><span className="field-label">Título</span>
        <input autoFocus value={title} onChange={e => setTitle(e.target.value)} placeholder="O que precisa ser feito?" /></label>
      <div className="field-row">
        <label className="field"><span className="field-label">Pipeline</span>
          <select value={pipe} onChange={e => { setPipe(e.target.value); const first = state.stages.filter(s => s.pipelineId === e.target.value).sort((a, b) => a.position - b.position)[0]; if (first) setStage(first.id); }}>
            {state.pipelines.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select></label>
        <label className="field"><span className="field-label">Etapa</span>
          <select value={stage} onChange={e => setStage(e.target.value)}>
            {pipeStages.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select></label>
      </div>
      <label className="field"><span className="field-label">Contato</span>
        <input value={contact} onChange={e => setContact(e.target.value)} placeholder="Nome ou empresa" /></label>
      <label className="field"><span className="field-label">Responsável</span>
        <input value={owner} onChange={e => setOwner(e.target.value)} /></label>
      <LabelPicker state={state} setState={setState} selected={labelIds}
        onToggle={id => setLabelIds(ids => ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id])} />
      <label className="field"><span className="field-label">Valor (R$, opcional)</span>
        <input inputMode="decimal" value={value} onChange={e => setValue(e.target.value)} placeholder="0,00" /></label>
      <label className="field"><span className="field-label">Nota inicial (opcional)</span>
        <textarea rows={3} value={note} onChange={e => setNote(e.target.value)} placeholder="Algo importante sobre esta demanda…" /></label>
    </Modal>
  );
}

function DetailModal({ state, setState, card, onClose, addHistory }: {
  state: CrmState; setState: SetState; card: Card; onClose: () => void; addHistory: AddHistory;
}) {
  const [title, setTitle] = useState(card.title);
  const [contact, setContact] = useState(card.contact);
  const [owner, setOwner] = useState(card.owner);
  const [value, setValue] = useState(card.value != null ? String(card.value) : '');
  const [labelIds, setLabelIds] = useState(card.labelIds);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDue, setTaskDue] = useState(todayStr());
  const [noteText, setNoteText] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const tasks = state.tasks.filter(t => t.cardId === card.id);
  const notes = state.notes.filter(n => n.cardId === card.id).slice().reverse();
  const history = state.history.filter(h => h.cardId === card.id).slice().reverse();
  const done = tasks.filter(t => t.done).length;

  function save() {
    setState(prev => addHistory({
      ...prev,
      cards: prev.cards.map(c => c.id === card.id ? {
        ...c, title: title.trim() || c.title, contact: contact.trim(), owner: owner.trim(),
        value: value ? Number(value.replace(',', '.')) : null, labelIds,
      } : c),
    }, card.id, 'Card editado'));
    onClose();
  }
  function deleteCard() {
    setState(prev => ({
      ...prev,
      cards: prev.cards.filter(c => c.id !== card.id),
      tasks: prev.tasks.filter(t => t.cardId !== card.id),
      notes: prev.notes.filter(n => n.cardId !== card.id),
      history: prev.history.filter(h => h.cardId !== card.id),
    }));
    onClose();
  }

  return (
    <Modal title="Detalhes" onClose={onClose} footer={<>
      <button className="btn-primary grow" onClick={save}>Salvar</button>
      <button className="btn-secondary" onClick={onClose}>Fechar</button>
    </>}>
      <label className="field"><span className="field-label">Título</span>
        <input value={title} onChange={e => setTitle(e.target.value)} /></label>
      <div className="field-row">
        <label className="field"><span className="field-label">Contato</span>
          <input value={contact} onChange={e => setContact(e.target.value)} /></label>
        <label className="field"><span className="field-label">Responsável</span>
          <input value={owner} onChange={e => setOwner(e.target.value)} /></label>
      </div>
      <label className="field"><span className="field-label">Valor (R$, opcional)</span>
        <input inputMode="decimal" value={value} onChange={e => setValue(e.target.value)} placeholder="0,00" /></label>
      <LabelPicker state={state} setState={setState} selected={labelIds}
        onToggle={id => setLabelIds(ids => ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id])} />

      <div className="field">
        <span className="field-label">Tarefas {tasks.length > 0 && `(${done}/${tasks.length})`}</span>
        {tasks.length > 0 && <div className="progress big"><i style={{ width: `${(done / tasks.length) * 100}%` }} /></div>}
        <ul className="task-list">
          {tasks.map(t => (
            <li key={t.id}>
              <label>
                <input type="checkbox" checked={t.done}
                  onChange={() => setState(s => addHistory({ ...s, tasks: s.tasks.map(x => x.id === t.id ? { ...x, done: !x.done } : x) }, card.id, t.done ? `Tarefa reaberta: ${t.title}` : `Tarefa concluída: ${t.title}`))} />
                <span className={t.done ? 'done' : ''}>{t.title}</span>
              </label>
              <span className={`due${!t.done && t.due < todayStr() ? ' overdue' : ''}`}>{fmtDate(t.due)}</span>
              <button className="btn-ghost small" aria-label="Excluir tarefa"
                onClick={() => setState(s => ({ ...s, tasks: s.tasks.filter(x => x.id !== t.id) }))}>✕</button>
            </li>
          ))}
        </ul>
        <div className="new-task-row">
          <input placeholder="Nova tarefa…" value={taskTitle} onChange={e => setTaskTitle(e.target.value)} />
          <input type="date" value={taskDue} onChange={e => setTaskDue(e.target.value)} />
          <button className="btn-secondary" disabled={!taskTitle.trim()} onClick={() => {
            setState(s => addHistory({ ...s, tasks: [...s.tasks, { id: uid(), cardId: card.id, title: taskTitle.trim(), due: taskDue, done: false }] }, card.id, `Tarefa criada: ${taskTitle.trim()}`));
            setTaskTitle('');
          }}>+ Tarefa</button>
        </div>
      </div>

      <div className="field">
        <span className="field-label">Notas</span>
        <ul className="note-list">
          {notes.map(n => <li key={n.id}>{n.text}<small>{new Date(n.createdAt).toLocaleString('pt-BR')}</small></li>)}
        </ul>
        <div className="new-task-row">
          <input placeholder="Adicionar nota…" value={noteText} onChange={e => setNoteText(e.target.value)} />
          <button className="btn-secondary" disabled={!noteText.trim()} onClick={() => {
            setState(s => ({ ...s, notes: [...s.notes, { id: uid(), cardId: card.id, text: noteText.trim(), createdAt: new Date().toISOString() }] }));
            setNoteText('');
          }}>+ Nota</button>
        </div>
      </div>

      <div className="field">
        <span className="field-label">Histórico</span>
        <ul className="history-list">
          {history.map(h => <li key={h.id}>{h.text}<small>{new Date(h.createdAt).toLocaleString('pt-BR')}</small></li>)}
        </ul>
      </div>

      {confirmDelete ? (
        <div className="confirm-row">
          <span>Excluir este card e suas tarefas?</span>
          <button className="btn-danger" onClick={deleteCard}>Excluir</button>
          <button className="btn-secondary" onClick={() => setConfirmDelete(false)}>Cancelar</button>
        </div>
      ) : (
        <button className="btn-danger ghost" onClick={() => setConfirmDelete(true)}>Excluir card</button>
      )}
    </Modal>
  );
}

function SettingsModal({ state, setState, pipelineId, onClose, onPipelineDeleted }: {
  state: CrmState; setState: SetState; pipelineId: string; onClose: () => void;
  onPipelineDeleted: (id: string) => void;
}) {
  const [tab, setTab] = useState<'labels' | 'pipelines'>('labels');
  return (
    <Modal title="Configurações" onClose={onClose}>
      <div className="segmented">
        <button className={tab === 'labels' ? 'active' : ''} onClick={() => setTab('labels')}>Labels</button>
        <button className={tab === 'pipelines' ? 'active' : ''} onClick={() => setTab('pipelines')}>Pipelines e etapas</button>
      </div>
      {tab === 'labels'
        ? <LabelsSettings state={state} setState={setState} />
        : <PipelinesSettings state={state} setState={setState} initialPipelineId={pipelineId} onPipelineDeleted={onPipelineDeleted} />}
    </Modal>
  );
}

function LabelsSettings({ state, setState }: { state: CrmState; setState: SetState }) {
  const [name, setName] = useState('');
  const [color, setColor] = useState(LABEL_COLORS[0]);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editColor, setEditColor] = useState(LABEL_COLORS[0]);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const validate = (value: string, exceptId?: string) => {
    const trimmed = value.trim();
    if (!trimmed) return 'Dê um nome para a label.';
    if (state.labels.some(l => l.id !== exceptId && l.name.toLowerCase() === trimmed.toLowerCase())) return 'Já existe uma label com esse nome.';
    return '';
  };

  return (
    <div>
      <div className="field">
        <span className="field-label">Nova label</span>
        <div className="new-label-row">
          <input placeholder="Nome da label" value={name} onChange={e => setName(e.target.value)} />
          <button className="btn-secondary" onClick={() => {
            const err = validate(name); setError(err);
            if (!err) { setState(s => ({ ...s, labels: [...s.labels, { id: uid(), name: name.trim(), color }] })); setName(''); }
          }}>+ Criar label</button>
        </div>
        <div className="swatches">
          {LABEL_COLORS.map(c => (
            <button key={c} aria-label={`Cor ${c}`} onClick={() => setColor(c)}
              className={`swatch${color === c ? ' selected' : ''}`} style={{ background: c }}>{color === c ? '✓' : ''}</button>
          ))}
        </div>
        {error && <p className="error">{error}</p>}
      </div>
      <ul className="settings-list">
        {state.labels.map(l => {
          const count = state.cards.filter(c => c.labelIds.includes(l.id)).length;
          return (
            <li key={l.id}>
              {editingId === l.id ? (
                <div className="edit-block">
                  <div className="new-label-row">
                    <input value={editName} onChange={e => setEditName(e.target.value)} />
                    <button className="btn-secondary" onClick={() => {
                      const err = validate(editName, l.id); setError(err);
                      if (!err) { setState(s => ({ ...s, labels: s.labels.map(x => x.id === l.id ? { ...x, name: editName.trim(), color: editColor } : x) })); setEditingId(null); }
                    }}>Salvar</button>
                    <button className="btn-ghost" onClick={() => setEditingId(null)}>Cancelar</button>
                  </div>
                  <div className="swatches">
                    {LABEL_COLORS.map(c => (
                      <button key={c} aria-label={`Cor ${c}`} onClick={() => setEditColor(c)}
                        className={`swatch${editColor === c ? ' selected' : ''}`} style={{ background: c }}>{editColor === c ? '✓' : ''}</button>
                    ))}
                  </div>
                </div>
              ) : confirmId === l.id ? (
                <div className="confirm-row">
                  <span>Excluir “{l.name}”? Ela sai de {count} card(s), sem apagar nenhum.</span>
                  <button className="btn-danger" onClick={() => {
                    setState(s => ({
                      ...s,
                      labels: s.labels.filter(x => x.id !== l.id),
                      cards: s.cards.map(c => ({ ...c, labelIds: c.labelIds.filter(id => id !== l.id) })),
                    }));
                    setConfirmId(null);
                  }}>Excluir</button>
                  <button className="btn-secondary" onClick={() => setConfirmId(null)}>Cancelar</button>
                </div>
              ) : (
                <>
                  <span className="label-chip" style={{ borderColor: l.color, color: l.color }}><i style={{ background: l.color }} />{l.name}</span>
                  <span className="meta">{count} card(s)</span>
                  <span className="spacer" />
                  <button className="btn-ghost small" onClick={() => { setEditingId(l.id); setEditName(l.name); setEditColor(l.color); }}>Editar</button>
                  <button className="btn-ghost small" onClick={() => setConfirmId(l.id)}>Excluir</button>
                </>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function PipelinesSettings({ state, setState, initialPipelineId, onPipelineDeleted }: {
  state: CrmState; setState: SetState; initialPipelineId: string; onPipelineDeleted: (id: string) => void;
}) {
  const [selectedId, setSelectedId] = useState(initialPipelineId);
  const [newPipeline, setNewPipeline] = useState('');
  const [newStage, setNewStage] = useState('');
  const [rename, setRename] = useState('');
  const [confirmPipeline, setConfirmPipeline] = useState(false);
  const [confirmStageId, setConfirmStageId] = useState<string | null>(null);
  const pipeline = state.pipelines.find(p => p.id === selectedId) ?? state.pipelines[0];
  const stages = state.stages.filter(s => s.pipelineId === pipeline?.id).sort((a, b) => a.position - b.position);

  if (!pipeline) return <p className="meta">Nenhuma pipeline.</p>;

  function moveStage(stageId: string, dir: -1 | 1) {
    const ids = stages.map(s => s.id);
    const i = ids.indexOf(stageId); const j = i + dir;
    if (j < 0 || j >= ids.length) return;
    [ids[i], ids[j]] = [ids[j], ids[i]];
    setState(s => ({ ...s, stages: s.stages.map(st => ids.includes(st.id) ? { ...st, position: ids.indexOf(st.id) } : st) }));
  }

  return (
    <div>
      <label className="field"><span className="field-label">Pipeline</span>
        <select value={pipeline.id} onChange={e => { setSelectedId(e.target.value); setConfirmPipeline(false); }}>
          {state.pipelines.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select></label>

      <div className="field">
        <span className="field-label">Renomear pipeline</span>
        <div className="new-label-row">
          <input placeholder={pipeline.name} value={rename} onChange={e => setRename(e.target.value)} />
          <button className="btn-secondary" disabled={!rename.trim()} onClick={() => {
            setState(s => ({ ...s, pipelines: s.pipelines.map(p => p.id === pipeline.id ? { ...p, name: rename.trim() } : p) }));
            setRename('');
          }}>Salvar</button>
        </div>
      </div>

      <div className="field">
        <span className="field-label">Etapas de {pipeline.name}</span>
        <ul className="settings-list">
          {stages.map((s, i) => (
            <li key={s.id}>
              <span>{s.name}</span>
              <span className="meta">{state.cards.filter(c => c.stageId === s.id).length} card(s)</span>
              <span className="spacer" />
              <button className="btn-ghost small" disabled={i === 0} onClick={() => moveStage(s.id, -1)} aria-label="Subir etapa">↑</button>
              <button className="btn-ghost small" disabled={i === stages.length - 1} onClick={() => moveStage(s.id, 1)} aria-label="Descer etapa">↓</button>
              {confirmStageId === s.id ? (
                <>
                  <button className="btn-danger small" onClick={() => {
                    const fallback = stages.find(x => x.id !== s.id);
                    setState(prev => ({
                      ...prev,
                      stages: prev.stages.filter(x => x.id !== s.id),
                      cards: fallback ? prev.cards.map(c => c.stageId === s.id ? { ...c, stageId: fallback.id } : c) : prev.cards.filter(c => c.stageId !== s.id),
                    }));
                    setConfirmStageId(null);
                  }}>Confirmar</button>
                  <button className="btn-ghost small" onClick={() => setConfirmStageId(null)}>Cancelar</button>
                </>
              ) : (
                <button className="btn-ghost small" disabled={stages.length <= 1} onClick={() => setConfirmStageId(s.id)}>Excluir</button>
              )}
            </li>
          ))}
        </ul>
        <p className="meta">A nova etapa será criada na pipeline <strong>{pipeline.name}</strong>. Cards de uma etapa excluída vão para a primeira etapa restante.</p>
        <div className="new-label-row">
          <input placeholder="Nome da nova etapa" value={newStage} onChange={e => setNewStage(e.target.value)} />
          <button className="btn-secondary" disabled={!newStage.trim()} onClick={() => {
            setState(s => ({ ...s, stages: [...s.stages, { id: uid(), pipelineId: pipeline.id, name: newStage.trim(), position: stages.length }] }));
            setNewStage('');
          }}>+ Criar etapa</button>
        </div>
      </div>

      <div className="field">
        <span className="field-label">Nova pipeline</span>
        <div className="new-label-row">
          <input placeholder="Ex.: Suporte" value={newPipeline} onChange={e => setNewPipeline(e.target.value)} />
          <button className="btn-secondary" disabled={!newPipeline.trim()} onClick={() => {
            const id = uid();
            setState(s => ({
              ...s,
              pipelines: [...s.pipelines, { id, name: newPipeline.trim() }],
              stages: [...s.stages,
                { id: uid(), pipelineId: id, name: 'Novo', position: 0 },
                { id: uid(), pipelineId: id, name: 'Em andamento', position: 1 },
                { id: uid(), pipelineId: id, name: 'Concluído', position: 2 }],
            }));
            setSelectedId(id); setNewPipeline('');
          }}>+ Criar pipeline</button>
        </div>
      </div>

      {state.pipelines.length > 1 && (confirmPipeline ? (
        <div className="confirm-row">
          <span>Excluir a pipeline {pipeline.name}, suas etapas e cards?</span>
          <button className="btn-danger" onClick={() => {
            const cardIds = new Set(state.cards.filter(c => c.pipelineId === pipeline.id).map(c => c.id));
            setState(s => ({
              ...s,
              pipelines: s.pipelines.filter(p => p.id !== pipeline.id),
              stages: s.stages.filter(x => x.pipelineId !== pipeline.id),
              cards: s.cards.filter(c => c.pipelineId !== pipeline.id),
              tasks: s.tasks.filter(t => !cardIds.has(t.cardId)),
              notes: s.notes.filter(n => !cardIds.has(n.cardId)),
              history: s.history.filter(h => !cardIds.has(h.cardId)),
            }));
            onPipelineDeleted(pipeline.id);
            setSelectedId(state.pipelines.find(p => p.id !== pipeline.id)!.id);
            setConfirmPipeline(false);
          }}>Excluir</button>
          <button className="btn-secondary" onClick={() => setConfirmPipeline(false)}>Cancelar</button>
        </div>
      ) : (
        <button className="btn-danger ghost" onClick={() => setConfirmPipeline(true)}>Excluir pipeline {pipeline.name}</button>
      ))}
    </div>
  );
}
