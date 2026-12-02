import { Settings2, X } from "lucide-react";
import { PreferencesBar } from "@/components/preferences-bar";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/contexts/language-context";
import { ConfigTab } from "@/features/management/components/config-tab";
import { TeamsTab } from "@/features/teams/components/teams-tab";

interface WizardModalProps {
    state: any;
    setters: any;
    setIsWizardOpen: (val: boolean) => void;
    handleGenerate: () => void;
    theme?: string;
    toggleTheme?: () => void;
}

export function WizardModal({ state, setters, setIsWizardOpen, handleGenerate, theme = "dark", toggleTheme = () => {} }: WizardModalProps) {
    const { t } = useLanguage();

    const hasEmptyTeams = state.groups?.length > 0 && state.groups.some((g: any) =>
        !state.employees?.some((e: any) => e.groupId === g.id)
    );
    const isGenerateDisabled = !state.groups || state.groups.length === 0 || hasEmptyTeams;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
                <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center gap-3 shrink-0">
                    <h3 className="font-black text-lg flex items-center gap-2 dark:text-white">
                        <Settings2 className="text-accent" aria-hidden="true" /> {t('wizard.title')}
                    </h3>

                    <div className="flex items-center gap-3">
                        <PreferencesBar theme={theme} toggleTheme={toggleTheme} />
                        <div className="w-px h-6 bg-zinc-200 dark:bg-zinc-800" />
                        <button
                            type="button"
                            aria-label={t("closeOverlay")}
                            onClick={() => setIsWizardOpen(false)}
                            className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
                        >
                            <X size={20} aria-hidden="true" />
                        </button>
                    </div>
                </div>

                <div className="p-6 overflow-y-auto custom-scrollbar space-y-8">
                    <TeamsTab state={state} setters={setters} />
                    <hr className="border-zinc-100 dark:border-zinc-800" />
                    <ConfigTab state={state} setters={setters} />
                </div>

                <div className="p-6 bg-zinc-50 dark:bg-zinc-900/50 border-t border-zinc-100 dark:border-zinc-800 flex justify-end gap-3 shrink-0">
                    <Button variant="outline" onClick={() => setIsWizardOpen(false)}>{t('wizard.cancel')}</Button>
                    <Button onClick={handleGenerate} disabled={isGenerateDisabled}>
                        {t('wizard.generate')}
                    </Button>
                </div>
            </div>
        </div>
    );
}
