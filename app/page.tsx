"use client";

import { useState } from "react";
import { useSchedule } from "@/features/schedule/hooks/use-schedule";
import { useTheme } from "@/lib/hooks/use-theme";
import { Sidebar } from "@/features/management/components/sidebar";
import { useLanguage } from "@/lib/contexts/language-context";
import { Calendar } from "@/features/schedule/components/calendar";
import { WelcomeScreen } from "@/features/schedule/components/welcome-screen";
import { WizardModal } from "@/features/schedule/components/wizard-modal";
import { PageLoader } from "@/components/page-loader";
import { SessionKeepAlive } from "@/components/session-keep-alive";
import { SiteHeader } from "@/components/site-header";
import { VisitorBanner } from "@/components/visitor-banner";
import { authClient } from "@/lib/auth-client";

export default function Page() {
  const { data: session, isPending: isSessionPending } = authClient.useSession();
  const signedIn = Boolean(session?.user);
  const { state, setters, schedule } = useSchedule(signedIn, isSessionPending);
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (isSessionPending || state.isLoading) {
    return <PageLoader label={t("loading")} />;
  }

  const headerUser = session?.user
    ? {
        email: session.user.email,
        name: session.user.name,
        image: session.user.image,
      }
    : null;

  return (
    <div className="flex min-h-[100dvh] lg:h-[100dvh] flex-col bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300 lg:overflow-hidden">
      {signedIn ? <SessionKeepAlive /> : null}
      <SiteHeader theme={theme} toggleTheme={toggleTheme} user={headerUser} />
      {!signedIn ? <VisitorBanner /> : null}

      {state.generated ? (
        <div className="flex flex-1 min-h-0 flex-col lg:flex-row lg:overflow-hidden">
          <Sidebar
            state={state}
            setters={setters}
            isOpen={isSidebarOpen}
            setIsOpen={setIsSidebarOpen}
          />
          <main
            id="main-content"
            tabIndex={-1}
            className="flex-1 flex flex-col min-w-0 min-h-0 relative bg-[url('/noise.png')]"
          >
            <Calendar
              schedule={schedule}
              state={state}
              onOpenConfig={() => setIsSidebarOpen(true)}
            />
          </main>
        </div>
      ) : (
        <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col w-full">
          <WelcomeScreen
            setIsWizardOpen={setIsWizardOpen}
            signedIn={signedIn}
          />
          {isWizardOpen && (
            <WizardModal
              state={state}
              setters={setters}
              setIsWizardOpen={setIsWizardOpen}
              handleGenerate={() => {
                setters.setGenerated(true);
                setIsWizardOpen(false);
              }}
              theme={theme}
              toggleTheme={toggleTheme}
            />
          )}
        </main>
      )}
    </div>
  );
}
