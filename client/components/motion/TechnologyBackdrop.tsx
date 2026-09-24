export function TechnologyBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "linear-gradient(rgba(0,229,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,.6) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
      <div className="absolute left-[9%] top-[22%] h-2 w-2 rounded-full bg-neon-cyan shadow-glow-cyan" />
      <div className="absolute left-[27%] top-[43%] h-px w-[21%] bg-gradient-to-r from-neon-cyan/60 to-transparent" />
      <div className="absolute right-[12%] top-[25%] h-2 w-2 rounded-full bg-neon-blue shadow-glow" />
      <div className="absolute bottom-[16%] left-[38%] h-px w-[36%] bg-gradient-to-r from-transparent via-neon-purple/50 to-transparent" />
      <div className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-neon-blue/10 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-neon-purple/10 blur-3xl" />
    </div>
  );
}
