import { PageHeader } from "@/components/layout/page-header";
import { SettingsForm } from "@/components/settings/settings-form";
import { loadSchedule } from "@/lib/server/calendar";
import { readRootEnvKeys } from "@/lib/server/env-status";

export default function SettingsPage() {
  const schedule = loadSchedule();
  const envStatus = readRootEnvKeys();

  return (
    <>
      <PageHeader title="Settings" description="Jadwal posting dan status API key pipeline." />
      <SettingsForm schedule={schedule} envStatus={envStatus} />
    </>
  );
}
