import type { ChatNode, ChatScript } from '../cases/types';

const MAX_STEPS = 500;

function node(script: ChatScript, id: string): ChatNode {
  const n = script.nodes.find((x) => x.id === id);
  if (!n) throw new Error(`Chat node "${id}" does not exist`);
  return n;
}

const isStop = (n: ChatNode) => !!n.end || !!n.choices?.length || !n.next;

/**
 * Moves the chat forward. With a choiceIndex, jumps to that choice's target first.
 * Follows auto `next` links until a node with choices, an `end` node, or a dead end,
 * and returns every node passed through (including the stop node).
 */
export function advance(script: ChatScript, fromNodeId: string, choiceIndex?: number): { log: ChatNode[]; stopAt: ChatNode } {
  const from = node(script, fromNodeId);
  let current: ChatNode;
  if (choiceIndex !== undefined) {
    const choice = from.choices?.[choiceIndex];
    if (!choice) return { log: [], stopAt: from };
    current = node(script, choice.next);
  } else {
    if (from.end) return { log: [], stopAt: from };
    current = from;
  }
  const log: ChatNode[] = [current];
  for (let i = 0; i < MAX_STEPS && !isStop(current); i++) {
    current = node(script, current.next!);
    log.push(current);
  }
  return { log, stopAt: current };
}

/** The choice a typed reply follows at this node, or null if the node takes no reply. */
export function freeChoiceIndex(script: ChatScript, nodeId: string): number | null {
  const n = script.nodes.find((x) => x.id === nodeId);
  if (!n?.choices?.length) return null;
  return n.freeChoice ?? 0;
}

export function followUpFor(script: ChatScript, puzzleId: string): string | null {
  return script.afterCaught.find((a) => a.puzzleId === puzzleId)?.nodeId ?? null;
}

export function statementsInLog(script: ChatScript, log: string[]): { statementId: string; text: string }[] {
  const seen = new Set<string>();
  const out: { statementId: string; text: string }[] = [];
  for (const id of log) {
    const n = script.nodes.find((x) => x.id === id);
    if (n?.statementId && !seen.has(n.statementId)) {
      seen.add(n.statementId);
      out.push({ statementId: n.statementId, text: n.text });
    }
  }
  return out;
}
