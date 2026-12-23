// Drag-and-drop guided exercise data model.
//
// One exercise definition file per lab under src/lib/exercises/lessons/<slug>.ts,
// merged into the LAB_EXERCISES registry (index.ts) keyed by lab slug.
//
// Persistence contract (client-side, localStorage):
//   key   = `moc:v1:exercise:{labSlug}:{stepId}`
//   value = ExerciseStepProgress
//
// Security note: answer keys live server-side in src/server-data/exercise-keys.ts.
// Checking happens exclusively through /api/exercise/check, which returns
// pass/fail plus how many positions are correct — never the solution.

/** One draggable/clickable block shown in a step's palette. */
export interface ExerciseBlock {
  /** Stable opaque id ('b1', 'b2'…). No semantic hints about correctness. */
  id: string;
  /** The block's content (code line, formula, concept). */
  code: string;
  /** Short human label shown on the block. */
  caption: string;
}

/** One ordered step of a guided exercise. */
export interface ExerciseStep {
  /** Stable id, e.g. 'lab01-s1'. Used in the persistence key. */
  id: string;
  /** 1-based ordering within the exercise. */
  order: number;
  title: string;
  /** What to build and why. */
  instruction: string;
  /** Shown as "input" context. */
  expectedInput: string;
  /** Shown as "goal output". */
  expectedOutput: string;
  blocks: ExerciseBlock[];
}

/** A complete guided exercise for one lab. */
export interface LabExercise {
  labSlug: string;
  title: string;
  intro: string;
  steps: ExerciseStep[];
}

/** Per-step progress record stored under `moc:v1:exercise:{labSlug}:{stepId}`. */
export interface ExerciseStepProgress {
  /** Block ids the student has placed, in order. */
  placed: string[];
  /** Number of failed checks (resets do not increment). */
  attempts: number;
  /** ISO timestamp when the step was completed; stays set forever after. */
  completedAt: string | null;
}
