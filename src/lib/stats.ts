// ============================================
// src/lib/stats.ts — SHIM UNIFIÉ (propre)
// Redirige vers statsBridge + statsLiteIDB. Pas de logique dupliquée.
// ============================================
export type { Visit, PlayerLite, MatchSummary } from "./types";

import { StatsBridge } from "./statsBridge";

// -- Mini-cache profils (Home/Profils/Stats)
export {
  getBasicProfileStatsSync,
  getBasicProfileStats,
  addMatchSummary,
  commitLiteFromLeg,
} from "./statsLiteIDB";

// -- Calculs robustes (leg + match) et projections legacy
export const computeLegStats = (visits: any, players: any, winnerId?: any) =>
  StatsBridge.makeLeg(visits, players, winnerId).leg;

export const projectLegacyFromLeg = (visits: any, players: any, winnerId?: any) =>
  StatsBridge.makeLeg(visits, players, winnerId).legacy;

export const aggregateMatch = (
  legs: any[],
  players: any[],
  matchId?: string,
  kind: string = "x01"
) => StatsBridge.makeMatch(legs as any, players as any, matchId || "adhoc", kind as any);

// -- No-op compat (si importés ailleurs)
export async function saveMatchStats(_: any) {}
export const StatsSelectors = {};
