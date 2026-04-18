import { ScriptLibrary } from "@/components/script-library";
import { getCampaigns, getClients, getScripts } from "@/lib/data";

export default async function ScriptsPage() {
  const [scripts, clients, campaigns] = await Promise.all([getScripts(), getClients(), getCampaigns()]);

  return (
    <div className="stack">
      <section className="page-title card">
        <div className="eyebrow">Scripts</div>
        <h1>Keep every outreach angle organized and reusable.</h1>
        <p>First touch, follow-up, niche offers, objections, reactivation, and AI-generated scripts all live in one tighter system.</p>
      </section>
      <ScriptLibrary scripts={scripts} clients={clients} campaigns={campaigns} />
    </div>
  );
}
