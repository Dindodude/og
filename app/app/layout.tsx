import { AICopilot } from "@/components/ai-copilot";
import { Sidebar } from "@/components/sidebar";
import { getCampaigns, getClients, getLeads } from "@/lib/data";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const [clients, campaigns, leads] = await Promise.all([getClients(), getCampaigns(), getLeads()]);

  return (
    <main>
      <div className="app-shell app-layout">
        <Sidebar />
        <div className="app-content">{children}</div>
        <AICopilot clients={clients} campaigns={campaigns} leads={leads} />
      </div>
    </main>
  );
}
