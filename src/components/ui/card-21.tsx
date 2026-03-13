import * as React from "react";
import { cn } from "@/lib/utils";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { motion, AnimatePresence } from "motion/react";
import { Loader2, Activity } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getToken, getUser, apiGetLaunchedDashboards, apiLaunchDashboard } from "@/lib/api";
import { encodeAccessKey } from "@/lib/utils";
import { goeyToast } from "@/components/ui/goey-toast";

interface DestinationCardProps extends React.HTMLAttributes<HTMLDivElement> {
  id?: string;
  imageUrl: string;
  location: string;
  stats: string;
  href: string;
  themeColor: string;
}

// ─── Auth check ───────────────────────────────────────────────────────────────
function isLoggedIn(): boolean {
  return !!getToken();
}

const DestinationCard = React.forwardRef<HTMLDivElement, DestinationCardProps>(
  ({ className, id, imageUrl, location, stats, href, themeColor, ...props }, ref) => {
    const [isNavigating, setIsNavigating] = React.useState(false);
    const [hasLaunched, setHasLaunched] = React.useState(false);

    // Check if the current user has launched this dashboard
    React.useEffect(() => {
      const dashId = id || location;
      if (isLoggedIn()) {
        apiGetLaunchedDashboards().then((dashboards) => {
          setHasLaunched(dashboards.includes(dashId));
        });
      }
    }, [id, location]);

    const user = getUser();
    const accessKey = encodeAccessKey(user?.uniqued_id || 'guest');
    
    // View URL: Includes 'view' parameter
    const viewQuery = `view=${encodeURIComponent(location)}&_v=${encodeURIComponent(accessKey)}`;
    const viewUrl = href.includes('?') ? `${href}&${viewQuery}` : `${href}/?${viewQuery}`;
    
    // Launch/Full Access URL: Excludes 'view' parameter
    const launchQuery = `_v=${encodeURIComponent(accessKey)}`;
    const launchUrl = href.includes('?') ? `${href}&${launchQuery}` : `${href}/?${launchQuery}`;
    
    const navigate = useNavigate();

    // View — open for everyone, no auth required
    const handleView = (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      if (isNavigating) return;
      setIsNavigating(true);
      setTimeout(() => { navigate(viewUrl); }, 60);
    };

    // Launch — requires login; maps dashboard to user
    const handleLaunch = async (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      const dashId = id || location;

      if (!isLoggedIn()) {
        navigate('/auth', { state: { from: href, mapDashboardId: dashId, dashboardName: location, dashboardUniquedId: id } });
        return;
      }

      try {
        await goeyToast.promise(
          apiLaunchDashboard(dashId, location, id),
          {
            loading: 'Initializing cloud resources...',
            success: () => 'System deployed successfully!',
            error: (err) => err.message || 'Launch failed.'
          }
        );
        setIsNavigating(true);
        setHasLaunched(true);
        setTimeout(() => { navigate(launchUrl); }, 1500);
      } catch (err) {
        console.error("Launch failed:", err);
      }
    };


    return (
      <div
        ref={ref}
        style={{ "--theme-color": themeColor } as React.CSSProperties}
        className={cn("group w-full h-full relative rounded-3xl p-0.5", className)}
        {...props}
      >
        {/* Animated full-screen loading overlay */}
        <AnimatePresence>
          {isNavigating && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
              style={{
                background: `linear-gradient(135deg, hsl(${themeColor} / 0.95), hsl(${themeColor} / 0.75))`,
                backdropFilter: 'blur(12px)',
              }}
            >
              {/* Pulsing ring */}
              <div className="relative flex items-center justify-center mb-6">
                <motion.div
                  animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0.15, 0.5] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute w-24 h-24 rounded-full bg-white/30"
                />
                <motion.div
                  animate={{ scale: [1, 1.6, 1], opacity: [0.3, 0.1, 0.3] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
                  className="absolute w-32 h-32 rounded-full bg-white/20"
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-14 h-14 rounded-full border-4 border-white/30 border-t-white flex items-center justify-center"
                >
                  <Loader2 className="text-white/60 w-5 h-5" />
                </motion.div>
              </div>

              {/* Label */}
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-white font-bold text-xl tracking-wide drop-shadow-md"
              >
                {location}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 }}
                className="text-white/70 text-sm mt-1 font-medium"
              >
                Loading dashboard…
              </motion.p>

              {/* Progress bar */}
              <motion.div
                className="mt-8 h-1 rounded-full bg-white/20 overflow-hidden"
                style={{ width: '160px' }}
              >
                <motion.div
                  className="h-full rounded-full bg-white"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2.5, ease: [0.4, 0, 0.2, 1] }}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={3} />

        <div className="relative block w-full h-full rounded-2xl overflow-hidden shadow-xl shadow-slate-200/60 dark:shadow-none transition-all duration-500 ease-in-out group-hover:scale-[0.98] z-10">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-110"
            style={{ backgroundImage: `url(${imageUrl})` }}
          />
          {/* Gradient Overlay */}
          <div
            className="absolute inset-0"
            style={{ background: `linear-gradient(to top, hsl(var(--theme-color) / 0.9), hsl(var(--theme-color) / 0.6) 30%, transparent 60%)` }}
          />
          {/* Content */}
          <div className="relative flex flex-col justify-end h-full p-4 lg:p-5 text-white">
            <h3 className="text-xl sm:text-2xl font-bold tracking-wider uppercase font-sans drop-shadow-md">{location}</h3>
            <p className="text-xs text-white/90 mt-1 font-medium tracking-wide">{stats}</p>

            <div className="mt-3 sm:mt-4 flex opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 w-full">
              {hasLaunched ? (
                <div className="flex w-full gap-2 relative z-50">
                  <button
                    className="flex-1 bg-[hsl(var(--theme-color))] hover:bg-[hsl(var(--theme-color)/0.8)] text-white text-sm font-semibold py-2.5 rounded-xl border border-transparent transition-colors shadow-lg"
                    onClick={(e) => { e.preventDefault(); navigate(launchUrl); }}
                  >
                    Go Dashboard
                  </button>
                  <button
                    className="flex-shrink-0 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white rounded-xl aspect-square flex items-center justify-center w-[44px] sm:w-[50px] transition-colors"
                    onClick={(e) => { e.preventDefault(); navigate(`/?tab=performance&dashId=${encodeURIComponent(id || location)}`); }}
                    title="Performance"
                  >
                    <Activity className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              ) : (
                <div className="flex w-full gap-2 relative z-50">
                  <a
                    href={href}
                    onClick={handleView}
                    className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors text-center flex items-center justify-center gap-2"
                  >
                    {isNavigating ? (
                      <><Loader2 size={14} className="animate-spin" /> Opening…</>
                    ) : (
                      'View'
                    )}
                  </a>
                  <button
                    className="flex-1 bg-[hsl(var(--theme-color))] hover:bg-[hsl(var(--theme-color)/0.8)] text-white text-sm font-semibold py-2.5 rounded-xl border border-transparent transition-colors shadow-lg"
                    onClick={handleLaunch}
                  >
                    Launch
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }
);

DestinationCard.displayName = "DestinationCard";
export { DestinationCard };
