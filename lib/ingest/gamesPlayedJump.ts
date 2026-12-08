import type { CumulativeSnapshot } from "@/lib/types";

export const GAMES_PLAYED_JUMP_CODE = "GAMES_PLAYED_JUMP" as const;

export type GamesPlayedJumpWarning = {
  code: typeof GAMES_PLAYED_JUMP_CODE;
  teamId: string;
  teamName: string;
  throughGameweek: number;
  prevThroughGameweek: number;
  gamesPlayed: number;
  prevGamesPlayed: number;
  gamesPlayedDelta: number;
  labelSpan: number;
  message: string;
};

/** Latest snapshot for this team with throughGameweek strictly below the new one. */
export function findPreviousSnapshot(
  snapshots: CumulativeSnapshot[],
  teamId: string,
  throughGameweek: number
): CumulativeSnapshot | null {
  let best: CumulativeSnapshot | null = null;
  for (const s of snapshots) {
    if (s.teamId !== teamId) continue;
    if (s.throughGameweek >= throughGameweek) continue;
    if (!best || s.throughGameweek > best.throughGameweek) best = s;
  }
  return best;
}

/**
 * Detect when Opta team Games Played advances more than the through-GW label span
 * (e.g. +3 matches tagged as a single GW). That misattributes apps in the delta engine.
 */
export function assessGamesPlayedJump(
  snapshot: CumulativeSnapshot,
  storeSnapshots: CumulativeSnapshot[]
): GamesPlayedJumpWarning | null {
  const prev = findPreviousSnapshot(
    storeSnapshots,
    snapshot.teamId,
    snapshot.throughGameweek
  );
  if (!prev) return null;

  const gamesPlayed = Math.round(Number(snapshot.teamStats?.gamesPlayed ?? 0));
  const prevGamesPlayed = Math.round(Number(prev.teamStats?.gamesPlayed ?? 0));
  const gamesPlayedDelta = gamesPlayed - prevGamesPlayed;
  const labelSpan = snapshot.throughGameweek - prev.throughGameweek;

  if (!(gamesPlayedDelta > labelSpan && gamesPlayedDelta > 1)) return null;

  const message =
    `Opta advanced ${gamesPlayedDelta} team games for ${snapshot.teamName} ` +
    `(${prevGamesPlayed}→${gamesPlayed}) but through-GW only advanced by ${labelSpan} ` +
    `(GW${prev.throughGameweek}→GW${snapshot.throughGameweek}). ` +
    `Ingest will mis-attribute apps across weeks.`;

  return {
    code: GAMES_PLAYED_JUMP_CODE,
    teamId: snapshot.teamId,
    teamName: snapshot.teamName,
    throughGameweek: snapshot.throughGameweek,
    prevThroughGameweek: prev.throughGameweek,
    gamesPlayed,
    prevGamesPlayed,
    gamesPlayedDelta,
    labelSpan,
    message,
  };
}
