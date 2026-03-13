import { GLSLHills } from "@/components/ui/glsl-hills";
import { t } from "@/lib/i18n";

export function HomeSection({ isDarkMode = true, selectedCountryCode = 'us' }: { isDarkMode?: boolean, selectedCountryCode?: string }) {
    const hillsColor: [number, number, number] = isDarkMode ? [0.4, 0.5, 0.9] : [0.1, 0.3, 0.7];

    return (
        <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-white dark:bg-black rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-all duration-300 border border-slate-100/50 dark:border-neutral-800/50">
            <GLSLHills color={hillsColor} />
            {/* Text content removed per user request */}
        </div>
    )
}
