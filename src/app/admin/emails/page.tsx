import { requireAdminContext } from "@/features/admin/lib/auth";
import {
  getFunnelOverview,
  getFunnelLeadsPage,
  getLeadEmailHistory,
} from "@/features/admin/lib/emailFunnelQueries";
import { EmailFunnelSection } from "@/features/admin/components/sections/EmailFunnelSection";
import type { FunnelState } from "@/lib/email/funnelSteps";

const PAGE_SIZE = 30;
const VALID_STATES: FunnelState[] = [
  "captured",
  "nurturing",
  "discount_offered",
  "expired",
  "converted",
  "unsubscribed",
];

export default async function AdminEmailsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  await requireAdminContext();
  const sp = await searchParams;

  const page = Math.max(1, Number(sp.page) || 1);
  const stateParam = sp.state as FunnelState | undefined;
  const state = stateParam && VALID_STATES.includes(stateParam) ? stateParam : "all";

  const [overview, leadsPage, leadHistory] = await Promise.all([
    getFunnelOverview(),
    getFunnelLeadsPage({ page, pageSize: PAGE_SIZE, state }),
    sp.lead ? getLeadEmailHistory(sp.lead) : Promise.resolve(null),
  ]);

  return (
    <EmailFunnelSection
      overview={overview}
      leadsPage={leadsPage}
      state={state}
      selectedLeadId={sp.lead ?? null}
      leadHistory={leadHistory}
    />
  );
}
