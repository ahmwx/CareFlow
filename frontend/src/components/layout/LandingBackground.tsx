/**
 * Lightweight static radial-gradient backdrop.
 * Eliminates continuous GPU blur/blend-mode repaints while preserving depth.
 */
export function LandingBackground() {
 return (
  <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10" aria-hidden="true">
   <div className="absolute inset-0 bg-background transition-colors duration-300" />
   <div
    className="absolute inset-0 dark:opacity-70"
    style={{
     backgroundImage:
      "radial-gradient(circle at 12% 10%, rgba(14,165,233,0.10) 0%, transparent 42%), radial-gradient(circle at 88% 22%, rgba(7,172,134,0.08) 0%, transparent 38%), radial-gradient(circle at 50% 92%, rgba(14,165,233,0.06) 0%, transparent 45%)",
    }}
   />
   {/* Subtle dot texture */}
   <div
    className="absolute inset-0 opacity-[0.02] dark:opacity-[0.045]"
    style={{
     backgroundImage: "radial-gradient(var(--primary) 1px, transparent 1px)",
     backgroundSize: "40px 40px",
    }}
   />
  </div>
 )
}
