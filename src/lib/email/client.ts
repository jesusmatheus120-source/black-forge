import { Resend } from "resend";

// Wrapper único sobre o fornecedor de email — todo o resto do código chama
// sendEmail() e nunca importa o SDK do Resend diretamente. Isto mantém o
// fornecedor trocável (só este ficheiro muda se um dia sairmos do Resend).
let resendClient: Resend | null = null;

function getResend(): Resend {
  if (!resendClient) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) throw new Error("RESEND_API_KEY não está definido.");
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

// Endereço de envio — precisa de um domínio verificado no Resend (SPF/DKIM)
// antes de ir para produção, senão os emails caem em spam ou são rejeitados.
const FROM_ADDRESS = process.env.EMAIL_FROM_ADDRESS ?? "Black Forge <onboarding@resend.dev>";

export interface SendEmailInput {
  to: string;
  subject: string;
  html: string;
  text: string;
}

export interface SendEmailResult {
  success: boolean;
  error?: string;
}

export async function sendEmail({ to, subject, html, text }: SendEmailInput): Promise<SendEmailResult> {
  try {
    const { error } = await getResend().emails.send({
      from: FROM_ADDRESS,
      to,
      subject,
      html,
      text,
    });
    if (error) return { success: false, error: error.message };
    return { success: true };
  } catch (e) {
    console.error("[email] sendEmail:", e);
    return { success: false, error: e instanceof Error ? e.message : "erro desconhecido" };
  }
}
