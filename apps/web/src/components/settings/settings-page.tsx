"use client";

import { AppFooter } from "@/components/ui/app-footer";
import { PageHeader } from "@/components/ui/page-header";
import { ApiCredentials } from "./api-credentials";
import { AuthMethodsCard } from "./auth-methods-card";
import { IdentityClusters } from "./identity-clusters";
import { OrgStructure } from "./org-structure";
import { ProfileCard } from "./profile-card";

export function SettingsPage() {
  return (
    <div className="flex w-full flex-col gap-6">
      <PageHeader
        className="mb-0 border-b border-[#1f1f22] pb-6"
        description="Manage profile, authentication methods, API credentials, and workspace structure."
        eyebrow="Account"
        title="Settings"
      />

      <section className="grid grid-cols-12 gap-6">
        <div className="col-span-12 flex flex-col gap-6 lg:col-span-4">
          <ProfileCard />
          <AuthMethodsCard />
        </div>

        <div className="col-span-12 flex flex-col gap-6 lg:col-span-8">
          <IdentityClusters />
          <ApiCredentials />
          <OrgStructure />
        </div>
      </section>

      <AppFooter />
    </div>
  );
}
