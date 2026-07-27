// Vocabulário partilhado do funil — usado pelo cron (para saber o que está
// vencido), pelo admin (para mostrar o progresso de um lead) e pelos
// templates (para o email_type gravado em email_log). Um único sítio para
// não haver strings soltas repetidas em cada ficheiro.
export const FUNNEL_EMAIL_TYPES = [
  "funnel_immediate",
  "funnel_1h",
  "funnel_24h",
  "funnel_48h_discount",
  "funnel_72h_expiry",
  "funnel_7d_last",
] as const;

export type FunnelEmailType = (typeof FUNNEL_EMAIL_TYPES)[number];

export type FunnelState =
  | "captured"
  | "nurturing"
  | "discount_offered"
  | "expired"
  | "converted"
  | "unsubscribed";

// Estados finais — o cron nunca volta a tocar num lead nestes estados.
export const FUNNEL_TERMINAL_STATES: FunnelState[] = ["converted", "unsubscribed", "expired"];

export interface FunnelStepDefinition {
  emailType: FunnelEmailType;
  afterHours: number;
  // Estado gravado depois deste email ser enviado com sucesso — é só um
  // rótulo derivado para admin/filtros, nunca a autoridade sobre o que
  // enviar a seguir (isso é sempre tempo decorrido + email_log).
  stateAfterSend: FunnelState;
}

export const FUNNEL_STEPS: FunnelStepDefinition[] = [
  { emailType: "funnel_immediate", afterHours: 0, stateAfterSend: "nurturing" },
  { emailType: "funnel_1h", afterHours: 1, stateAfterSend: "nurturing" },
  { emailType: "funnel_24h", afterHours: 24, stateAfterSend: "nurturing" },
  { emailType: "funnel_48h_discount", afterHours: 48, stateAfterSend: "discount_offered" },
  { emailType: "funnel_72h_expiry", afterHours: 72, stateAfterSend: "discount_offered" },
  { emailType: "funnel_7d_last", afterHours: 168, stateAfterSend: "expired" },
];
