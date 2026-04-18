import { SettingsWorkspace } from "@/components/settings-workspace";
import { buildAppSnapshot } from "@/lib/data";

export default async function SettingsPage() {
  const snapshot = await buildAppSnapshot();

  return (
    <div className="stack">
      <section className="page-title card">
        <div className="eyebrow">Settings</div>
        <h1>Keep the utility layer strong.</h1>
        <p>Backup/import, CSV mapping, category rules, auto-categorization, and the operational defaults all live here.</p>
      </section>
      <SettingsWorkspace snapshot={snapshot} />
    </div>
  );
}
