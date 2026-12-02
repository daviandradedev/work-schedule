"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Globe, LogIn, LogOut, Mail, Menu, User, X } from "lucide-react";
import { BrandWordmark } from "@/components/brand-wordmark";
import { PreferencesBar } from "@/components/preferences-bar";
import { authClient } from "@/lib/auth-client";
import { useLanguage } from "@/lib/contexts/language-context";
import { redirectToAuthLogin } from "@/lib/login-redirect";

type HeaderUser = {
  email: string;
  name?: string | null;
  image?: string | null;
};

function accountInitials(label: string) {
  const parts = label.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]!.charAt(0)}${parts[1]!.charAt(0)}`.toUpperCase();
}

export function SiteHeader({
  theme,
  toggleTheme,
  user,
}: {
  theme: string;
  toggleTheme: () => void;
  user: HeaderUser | null;
}) {
  const { language, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const userLabel = user?.name?.trim() || user?.email || "";
  const contactLabel = language === "pt" ? "Contato" : "Contact";
  const signInLabel = language === "pt" ? "Entrar" : "Sign in";
  const signOutLabel = language === "pt" ? "Sair" : "Sign out";
  const openMenuLabel = language === "pt" ? "Abrir menu" : "Open menu";
  const closeMenuLabel = language === "pt" ? "Fechar menu" : "Close menu";
  const profileLabel =
    language === "pt" ? "Perfil no daviandrade auth" : "Profile on daviandrade auth";

  async function handleLogout() {
    const keysToRemove = [
      "schedule_month",
      "schedule_year",
      "schedule_regime",
      "schedule_start_id",
      "schedule_generated",
      "schedule_groups",
      "schedule_employees",
    ];
    keysToRemove.forEach((key) => localStorage.removeItem(key));
    await authClient.signOut();
    window.location.reload();
  }

  function renderDesktopAccount() {
    if (!user) {
      return (
        <button type="button" onClick={redirectToAuthLogin} className="header-pill-action">
          {signInLabel}
        </button>
      );
    }

    return (
      <div className="header-account-menu">
        <button
          type="button"
          onClick={() => window.location.assign("/api/auth/handoff")}
          className="header-account-chip"
          title={profileLabel}
          aria-label={`${userLabel}. ${profileLabel}`}
        >
          <span aria-hidden="true" className="header-account-avatar">
            {user.image ? (
              <img src={user.image} alt="" className="h-full w-full object-cover" />
            ) : (
              accountInitials(userLabel)
            )}
          </span>
          <span className="max-w-[8.5rem] truncate text-xs font-bold">{userLabel}</span>
        </button>
        <div className="header-account-dropdown">
          <button
            type="button"
            onClick={handleLogout}
            className="header-account-signout"
            aria-label={signOutLabel}
            title={t("sidebar.logout")}
          >
            <LogOut size={14} aria-hidden="true" />
            <span>{signOutLabel}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <div className="site-header-row">
            <a
              href="https://daviandrade.dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="daviandrade.dev"
              className="header-wordmark shrink-0 items-center rounded-md"
            >
              <BrandWordmark />
            </a>

            <span className="project-brand">
              <span className="project-brand-initial">W</span>ORK SCHEDULE
            </span>

            <div className="header-desktop-controls">
              <a
                href={`https://daviandrade.dev/contact?lang=${language}`}
                target="_blank"
                rel="noopener noreferrer"
                className="header-pill-action"
              >
                {contactLabel}
              </a>
              <PreferencesBar theme={theme} toggleTheme={toggleTheme} />
              {renderDesktopAccount()}
            </div>

            <div className="header-mobile-controls">
              <button
                type="button"
                className="header-icon-btn"
                aria-label={menuOpen ? closeMenuLabel : openMenuLabel}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          className="liquid-glass-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="WORK SCHEDULE"
        >
          <button
            type="button"
            className="liquid-glass-backdrop"
            aria-label={closeMenuLabel}
            tabIndex={-1}
            onClick={() => setMenuOpen(false)}
          />
          <button
            type="button"
            className="liquid-glass-close"
            aria-label={closeMenuLabel}
            onClick={() => setMenuOpen(false)}
          >
            <X size={20} aria-hidden="true" />
          </button>

          <div className="liquid-glass-stack">
            <div
              className="liquid-glass-toggles-row"
              style={{ "--lg-i": 0 } as CSSProperties}
            >
              <PreferencesBar theme={theme} toggleTheme={toggleTheme} />
            </div>

            <a
              href={`https://daviandrade.dev/contact?lang=${language}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="liquid-glass-pill"
              style={{ "--lg-i": 1 } as CSSProperties}
            >
              <span className="liquid-glass-icon" aria-hidden="true">
                <Mail size={15} />
              </span>
              <span className="liquid-glass-label">{contactLabel}</span>
            </a>

            <a
              href="https://daviandrade.dev"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="liquid-glass-pill"
              style={{ "--lg-i": 2 } as CSSProperties}
            >
              <span className="liquid-glass-icon" aria-hidden="true">
                <Globe size={15} />
              </span>
              <span className="liquid-glass-label">daviandrade.dev</span>
            </a>

            {user ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    window.location.assign("/api/auth/handoff");
                  }}
                  className="liquid-glass-pill liquid-glass-section-gap"
                  style={{ "--lg-i": 3 } as CSSProperties}
                >
                  <span className="liquid-glass-icon" aria-hidden="true">
                    <User size={15} />
                  </span>
                  <span className="liquid-glass-label">{userLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    void handleLogout();
                  }}
                  className="liquid-glass-pill"
                  style={{ "--lg-i": 4 } as CSSProperties}
                >
                  <span className="liquid-glass-icon" aria-hidden="true">
                    <LogOut size={15} />
                  </span>
                  <span className="liquid-glass-label">{signOutLabel}</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  redirectToAuthLogin();
                }}
                className="liquid-glass-pill is-accent liquid-glass-section-gap"
                style={{ "--lg-i": 3 } as CSSProperties}
              >
                <span className="liquid-glass-icon" aria-hidden="true">
                  <LogIn size={15} />
                </span>
                <span className="liquid-glass-label">{signInLabel}</span>
              </button>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
