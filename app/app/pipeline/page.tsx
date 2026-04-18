import { PipelineWorkspace } from "@/components/pipeline-workspace";
import { getCampaigns, getClients, getLeads } from "@/lib/data";

export default async function PipelinePage() {
  const [clients, campaigns, leads] = await Promise.all([getClients(), getCampaigns(), getLeads()]);
  const leadsWithRelations = leads.map((lead) => ({
    ...lead,
    client: clients.find((client) => client.id === lead.clientId)!,
    campaign: campaigns.find((campaign) => campaign.id === lead.campaignId)!
  }));

  return (
    <PipelineWorkspace
      clients={clients}
      campaigns={campaigns}
      initialLeads={leadsWithRelations}
      title="Pipeline"
      description="Move leads through a WhatsApp-first stage board with client and campaign filters, urgency visibility, and quick-action execution."
    />
  );
}
