/**
 * The browsing state one conversation keeps for the comparison surface.
 *
 * The record lives on this package's own `SessionViewMemory` (`compare` field)
 * rather than in a registry of its own: the panel already keys one record per
 * session, and a second registry would have to be handed the same session id at
 * the same moment to stay in step. What is re-exported here is the shape, so the
 * surface imports its memory type from beside itself instead of reaching back
 * into the panel's module.
 *
 * The records are deliberately in-memory: they restore the reader's place across
 * view switches, not across a page reload. A fresh page starts from the
 * repository's current default pair, which is the honest answer after branches
 * may have moved while the panel was closed.
 */
export type { CompareTab, CompareViewMemory } from "../view-memory.ts";
