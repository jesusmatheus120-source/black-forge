import { cookies } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";

const SESSION_COOKIE = "bf_quiz_sid";

function logError(context: string, error: unknown) {
  const err = error as { message?: string; details?: string; hint?: string; code?: string } | null;
  console.error(`[quiz/associate] ${context}:`, {
    message: err?.message,
    details: err?.details,
    hint: err?.hint,
    code: err?.code,
  });
}

// Associa a sessão anónima do quiz (Tarefa 2, cookie bf_quiz_sid) ao
// user_id no primeiro registo ou login. Chamado a partir de login(),
// verificarCodigoEmail() e do callback OAuth — cobre email/password,
// Google/Apple e qualquer provider futuro, porque todos passam por um
// destes três pontos.
//
// Idempotente: chamar duas vezes com o mesmo cookie produz exatamente o
// mesmo resultado — a segunda chamada não encontra nenhuma linha anónima
// por associar (já foi associada) e não faz nada.
//
// Nunca funde nem substitui automaticamente se o utilizador já tiver uma
// linha de quiz associada — ver "Utilizador com quiz existente" no
// relatório da Tarefa 3. Fica pendente de decisão de negócio explícita.
export async function associateQuizSession(userId: string): Promise<void> {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(SESSION_COOKIE)?.value;
  if (!sessionId) return;

  const admin = createAdminClient();

  try {
    const { data: alreadyOwned, error: ownedError } = await admin
      .from("quiz_responses")
      .select("id")
      .eq("user_id", userId)
      .maybeSingle();

    if (ownedError) {
      logError("select existing owned row", ownedError);
      return;
    }

    if (alreadyOwned) {
      // O utilizador já tem um quiz associado (ex: fez o quiz autenticado
      // antes, ou esta função já correu num login anterior). Nunca
      // funde/substitui sem aprovação explícita do negócio — não perde nem
      // sobrescreve nada, só não associa a sessão anónima atual.
      return;
    }

    const { data: anonymousRow, error: selectError } = await admin
      .from("quiz_responses")
      .select("id, email, rgpd_consent")
      .eq("session_id", sessionId)
      .is("user_id", null)
      .maybeSingle();

    if (selectError) {
      logError("select anonymous row", selectError);
      return;
    }
    if (!anonymousRow) return;

    const { error: updateError } = await admin
      .from("quiz_responses")
      .update({ user_id: userId, updated_at: new Date().toISOString() })
      .eq("id", anonymousRow.id)
      .is("user_id", null); // nunca associa uma linha que outro pedido já reivindicou entretanto

    if (updateError) {
      // Nunca elimina a sessão anónima em caso de falha — permite nova
      // tentativa no próximo login/registo.
      logError("update association", updateError);
      return;
    }

    await propagateMarketingConsent(admin, userId, anonymousRow.email, anonymousRow.rgpd_consent === true);
  } catch (error) {
    logError("unexpected", error);
  }
}

// O consentimento de marketing dado no quiz (passo 15, rgpd_consent) e o
// dado no registo de conta (profiles.marketing_consent) são dois registos
// separados. Ao associar a sessão a uma conta, o do quiz passa a valer
// também para a conta — mas só para ligar (nunca para desligar: se a conta
// já tiver cancelado explicitamente, ou o email estiver na lista de
// supressão, isto nunca reativa nada).
async function propagateMarketingConsent(
  admin: ReturnType<typeof createAdminClient>,
  userId: string,
  leadEmail: string | null,
  rgpdConsent: boolean
): Promise<void> {
  if (!rgpdConsent) return;

  const { data: profile, error: profileError } = await admin
    .from("profiles")
    .select("marketing_consent")
    .eq("id", userId)
    .maybeSingle();
  if (profileError || !profile || profile.marketing_consent === true) return;

  if (leadEmail) {
    const { data: suppressed } = await admin
      .from("email_suppressions")
      .select("email")
      .eq("email", leadEmail)
      .maybeSingle();
    if (suppressed) return;
  }

  const { error: consentError } = await admin
    .from("profiles")
    .update({ marketing_consent: true, marketing_consent_at: new Date().toISOString() })
    .eq("id", userId);
  if (consentError) logError("propagate marketing consent", consentError);
}
