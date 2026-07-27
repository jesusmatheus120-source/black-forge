import type { LocationId } from '@/features/quiz/lib/types'
import type { ExerciseDef, ExerciseId, MovementPattern } from './types'

const ALL: LocationId[] = ['home_no_equipment', 'home_equipment', 'outdoor', 'gym']
const WITH_KIT: LocationId[] = ['home_equipment', 'outdoor', 'gym']
const BAR: LocationId[] = ['outdoor', 'gym', 'home_equipment']

// Catálogo de exercícios de calistenia e treino militar.
//
// Cada entrada declara ONDE pode ser feito, QUE limitações o contraindicam
// e QUE áreas de foco serve. O gerador nunca inventa exercícios — só filtra
// e ordena este catálogo. Adicionar um exercício novo é acrescentar aqui
// uma linha (e as traduções `plan.exercise.<id>.name` / `.cue`).
//
// REGRA DE SEGURANÇA: o campo `avoid` é usado como filtro duro. Um
// exercício contraindicado NUNCA entra num plano, mesmo que sirva a área de
// foco pedida. Não há exceções nem "avisos" — remove-se.
export const EXERCISES: ExerciseDef[] = [
  // ── PUSH ───────────────────────────────────────────────────────────
  { id: 'incline_pushup', pattern: 'push', tier: 1, locations: ALL, avoid: [], unit: 'reps', focus: ['chest', 'arms', 'shoulders'] },
  { id: 'knee_pushup', pattern: 'push', tier: 1, locations: ALL, avoid: [], unit: 'reps', focus: ['chest', 'arms'] },
  { id: 'pushup', pattern: 'push', tier: 2, locations: ALL, avoid: ['shoulder'], unit: 'reps', focus: ['chest', 'arms', 'shoulders'] },
  { id: 'diamond_pushup', pattern: 'push', tier: 3, locations: ALL, avoid: ['shoulder'], unit: 'reps', focus: ['arms', 'chest'] },
  { id: 'pike_pushup', pattern: 'push', tier: 3, locations: ALL, avoid: ['shoulder'], unit: 'reps', focus: ['shoulders', 'arms'] },
  { id: 'bench_dip', pattern: 'push', tier: 2, locations: WITH_KIT, avoid: ['shoulder'], unit: 'reps', focus: ['arms', 'chest'] },
  { id: 'parallel_bar_dip', pattern: 'push', tier: 3, locations: BAR, avoid: ['shoulder'], unit: 'reps', focus: ['chest', 'arms'] },

  // ── PULL ───────────────────────────────────────────────────────────
  { id: 'scapular_retraction', pattern: 'pull', tier: 1, locations: ALL, avoid: [], unit: 'reps', focus: ['back', 'shoulders'] },
  { id: 'towel_row', pattern: 'pull', tier: 1, locations: ALL, avoid: [], unit: 'reps', focus: ['back', 'arms'] },
  { id: 'band_row', pattern: 'pull', tier: 1, locations: WITH_KIT, avoid: [], unit: 'reps', focus: ['back', 'arms'] },
  { id: 'australian_row', pattern: 'pull', tier: 2, locations: BAR, avoid: [], unit: 'reps', focus: ['back', 'arms'] },
  { id: 'inverted_row', pattern: 'pull', tier: 2, locations: WITH_KIT, avoid: [], unit: 'reps', focus: ['back', 'arms'] },
  { id: 'pullup', pattern: 'pull', tier: 3, locations: BAR, avoid: ['shoulder'], unit: 'reps', focus: ['back', 'arms'] },
  { id: 'chinup', pattern: 'pull', tier: 3, locations: BAR, avoid: ['shoulder'], unit: 'reps', focus: ['arms', 'back'] },

  // ── LEGS ───────────────────────────────────────────────────────────
  { id: 'glute_bridge', pattern: 'legs', tier: 1, locations: ALL, avoid: [], unit: 'reps', focus: ['glutes', 'legs'] },
  { id: 'box_squat', pattern: 'legs', tier: 1, locations: ALL, avoid: [], unit: 'reps', focus: ['legs', 'glutes'] },
  { id: 'wall_sit', pattern: 'legs', tier: 1, locations: ALL, avoid: ['knee'], unit: 'seconds', focus: ['legs'] },
  { id: 'calf_raise', pattern: 'legs', tier: 1, locations: ALL, avoid: ['ankle_foot'], unit: 'reps', focus: ['legs'] },
  { id: 'bodyweight_squat', pattern: 'legs', tier: 2, locations: ALL, avoid: ['knee'], unit: 'reps', focus: ['legs', 'glutes'] },
  { id: 'reverse_lunge', pattern: 'legs', tier: 2, locations: ALL, avoid: ['knee'], unit: 'reps', focus: ['legs', 'glutes'] },
  { id: 'step_up', pattern: 'legs', tier: 2, locations: WITH_KIT, avoid: ['knee'], unit: 'reps', focus: ['legs', 'glutes'] },
  { id: 'single_leg_deadlift', pattern: 'legs', tier: 2, locations: ALL, avoid: ['back'], unit: 'reps', focus: ['glutes', 'legs'] },
  { id: 'good_morning', pattern: 'legs', tier: 2, locations: ALL, avoid: ['back'], unit: 'reps', focus: ['glutes', 'back'] },
  { id: 'split_squat', pattern: 'legs', tier: 3, locations: ALL, avoid: ['knee'], unit: 'reps', focus: ['legs', 'glutes'] },

  // ── CORE ───────────────────────────────────────────────────────────
  { id: 'dead_bug', pattern: 'core', tier: 1, locations: ALL, avoid: [], unit: 'reps', focus: ['abs', 'full_core'] },
  { id: 'bird_dog', pattern: 'core', tier: 1, locations: ALL, avoid: [], unit: 'reps', focus: ['full_core', 'back'] },
  { id: 'plank', pattern: 'core', tier: 2, locations: ALL, avoid: ['shoulder'], unit: 'seconds', focus: ['abs', 'full_core'] },
  { id: 'side_plank', pattern: 'core', tier: 2, locations: ALL, avoid: ['shoulder'], unit: 'seconds', focus: ['full_core', 'abs'] },
  { id: 'mountain_climber', pattern: 'core', tier: 2, locations: ALL, avoid: ['knee'], unit: 'seconds', focus: ['abs', 'full_core'] },
  { id: 'hollow_hold', pattern: 'core', tier: 3, locations: ALL, avoid: ['back'], unit: 'seconds', focus: ['abs'] },
  { id: 'leg_raise', pattern: 'core', tier: 3, locations: ALL, avoid: ['back'], unit: 'reps', focus: ['abs'] },

  // ── CONDITIONING ───────────────────────────────────────────────────
  { id: 'march_in_place', pattern: 'conditioning', tier: 1, locations: ALL, avoid: [], unit: 'seconds', focus: ['legs'] },
  { id: 'shadow_box', pattern: 'conditioning', tier: 2, locations: ALL, avoid: [], unit: 'seconds', focus: ['shoulders', 'arms'] },
  { id: 'jumping_jack', pattern: 'conditioning', tier: 2, locations: ALL, avoid: ['knee', 'ankle_foot'], unit: 'seconds', focus: ['legs', 'shoulders'] },
  { id: 'high_knees', pattern: 'conditioning', tier: 2, locations: ALL, avoid: ['knee', 'ankle_foot'], unit: 'seconds', focus: ['legs', 'abs'] },
  { id: 'ruck_march', pattern: 'conditioning', tier: 2, locations: ['outdoor'], avoid: ['back'], unit: 'seconds', focus: ['legs'] },
  { id: 'burpee', pattern: 'conditioning', tier: 3, locations: ALL, avoid: ['knee', 'back'], unit: 'reps', focus: ['full_core', 'legs', 'chest'] },
  { id: 'bear_crawl', pattern: 'conditioning', tier: 3, locations: ALL, avoid: ['shoulder', 'knee'], unit: 'seconds', focus: ['full_core', 'shoulders'] },

  // ── MOBILITY ───────────────────────────────────────────────────────
  { id: 'cat_cow', pattern: 'mobility', tier: 1, locations: ALL, avoid: [], unit: 'seconds', focus: ['back'] },
  { id: 'hip_flexor_stretch', pattern: 'mobility', tier: 1, locations: ALL, avoid: [], unit: 'seconds', focus: ['legs'] },
  { id: 'thoracic_rotation', pattern: 'mobility', tier: 1, locations: ALL, avoid: [], unit: 'seconds', focus: ['back', 'shoulders'] },
  { id: 'hamstring_stretch', pattern: 'mobility', tier: 1, locations: ALL, avoid: [], unit: 'seconds', focus: ['legs'] },
]

const BY_ID = new Map<ExerciseId, ExerciseDef>(EXERCISES.map((e) => [e.id, e]))

export function getExercise(id: ExerciseId): ExerciseDef | undefined {
  return BY_ID.get(id)
}

export function isKnownExercise(id: string): id is ExerciseId {
  return BY_ID.has(id as ExerciseId)
}

export function byPattern(pattern: MovementPattern): ExerciseDef[] {
  return EXERCISES.filter((e) => e.pattern === pattern)
}
