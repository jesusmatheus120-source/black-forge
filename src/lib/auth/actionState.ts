// Tipo e valor inicial partilhados pelos formulários que usam
// useActionState com os Server Actions de src/lib/auth/actions.ts.
// Fica num ficheiro à parte porque um ficheiro "use server" só pode
// exportar funções assíncronas — não pode exportar objetos ou tipos.
export type ActionState = { error?: string; success?: boolean };

export const initialActionState: ActionState = {};
