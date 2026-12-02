/** Fixed, decorative background: a faded grid and three slowly drifting colour orbs. */
export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-x-0 top-0 h-[44rem]" />
      <div
        className="animate-float absolute -top-40 -left-32 size-[34rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, var(--glow-a), transparent 65%)" }}
      />
      <div
        className="animate-float-reverse absolute top-1/4 -right-40 size-[38rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, var(--glow-b), transparent 65%)" }}
      />
      <div
        className="animate-float absolute -bottom-52 left-1/3 size-[32rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, var(--glow-c), transparent 65%)" }}
      />
    </div>
  );
}
