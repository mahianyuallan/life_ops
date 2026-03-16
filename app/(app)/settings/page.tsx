"use client";

import { useState } from "react";
import { Link2, Lock, Moon, Sun } from "lucide-react";

import { SectionCard } from "@/components/cards/section-card";
import { StatusBadge } from "@/components/cards/status-badge";
import { PageHeading } from "@/components/layout/page-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { settingsSections } from "@/data/mock-data";

export default function SettingsPage() {
  const [preferences, setPreferences] = useState(settingsSections.preferences);
  const [notifications, setNotifications] = useState(settingsSections.notifications);
  const [modules, setModules] = useState(settingsSections.modules);
  const [theme, setTheme] = useState("Dark");

  return (
    <div className="space-y-6">
      <PageHeading title="Settings" subtitle="Configure your profile, preferences, modules, and integration surfaces." />

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <SectionCard title="Profile" description="Core identity settings">
          <div className="grid gap-3 md:grid-cols-2">
            <Input defaultValue={settingsSections.profile.name} />
            <Input defaultValue={settingsSections.profile.email} />
            <Input defaultValue={settingsSections.profile.title} />
            <Input defaultValue="Africa/Nairobi" />
          </div>
          <Button className="mt-4">Save Profile</Button>
        </SectionCard>

        <SectionCard title="Theme" description="Personalize visual style">
          <div className="space-y-2">
            {[
              { label: "Dark", icon: Moon },
              { label: "Light", icon: Sun },
            ].map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => setTheme(option.label)}
                  className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-sm ${
                    theme === option.label
                      ? "border-cyan-300/40 bg-cyan-400/15 text-cyan-100"
                      : "border-border/70 bg-muted/20 text-muted-foreground"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {option.label}
                  </span>
                  {theme === option.label ? <Badge variant="success">Active</Badge> : null}
                </button>
              );
            })}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr_1fr]">
        <SectionCard title="Preferences" description="Behavioral defaults">
          <div className="space-y-3">
            {preferences.map((item, index) => (
              <div key={item.label} className="flex items-center justify-between rounded-xl border border-border/60 bg-muted/20 px-3 py-2">
                <p className="text-sm">{item.label}</p>
                <Switch
                  checked={item.enabled}
                  onCheckedChange={(checked) =>
                    setPreferences((prev) => prev.map((entry, i) => (i === index ? { ...entry, enabled: checked } : entry)))
                  }
                />
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Notifications" description="Alert preferences">
          <div className="space-y-3">
            {notifications.map((item, index) => (
              <div key={item.label} className="flex items-center justify-between rounded-xl border border-border/60 bg-muted/20 px-3 py-2">
                <p className="text-sm">{item.label}</p>
                <Switch
                  checked={item.enabled}
                  onCheckedChange={(checked) =>
                    setNotifications((prev) => prev.map((entry, i) => (i === index ? { ...entry, enabled: checked } : entry)))
                  }
                />
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Agent Modules" description="Coming soon toggles">
          <div className="space-y-3">
            {modules.map((item, index) => (
              <div key={item.label} className="flex items-center justify-between rounded-xl border border-border/60 bg-muted/20 px-3 py-2">
                <div>
                  <p className="text-sm">{item.label}</p>
                  {!item.enabled ? <p className="text-xs text-muted-foreground">Coming soon</p> : null}
                </div>
                <Switch
                  checked={item.enabled}
                  onCheckedChange={(checked) =>
                    setModules((prev) => prev.map((entry, i) => (i === index ? { ...entry, enabled: checked } : entry)))
                  }
                />
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <SectionCard title="Connected Tools / Integrations" description="Mock integration status cards">
          <div className="grid gap-3 sm:grid-cols-2">
            {settingsSections.integrations.map((integration) => (
              <div key={integration.name} className="rounded-xl border border-border/60 bg-muted/20 p-3">
                <p className="inline-flex items-center gap-2 text-sm font-medium">
                  <Link2 className="h-4 w-4 text-cyan-300" />
                  {integration.name}
                </p>
                <div className="mt-2">
                  <StatusBadge status={integration.status} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Security" description="Protect your LifeOps workspace">
          <div className="space-y-3">
            <div className="rounded-xl border border-border/60 bg-muted/20 p-3">
              <p className="text-sm font-medium">Two-factor authentication</p>
              <p className="text-xs text-muted-foreground">Enabled via authenticator app (mock)</p>
            </div>
            <div className="rounded-xl border border-border/60 bg-muted/20 p-3">
              <p className="text-sm font-medium">Active sessions</p>
              <p className="text-xs text-muted-foreground">2 active devices</p>
            </div>
            <Button variant="outline" className="w-full gap-2">
              <Lock className="h-4 w-4" />
              Review Security Logs
            </Button>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
