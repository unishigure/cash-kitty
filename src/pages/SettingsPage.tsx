import { DriveSection } from "@/components/settings/DriveSection";
import { FixedCostSection } from "@/components/settings/FixedCostSection";
import { IncomeSection } from "@/components/settings/IncomeSection";
import { ThemeSection } from "@/components/settings/ThemeSection";

export function SettingsPage() {
  return (
    <>
      <ThemeSection />
      <IncomeSection />
      <FixedCostSection />
      <DriveSection />
    </>
  );
}
