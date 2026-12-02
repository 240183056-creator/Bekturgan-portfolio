/** Fixed, decorative background: only a very faint grid, fading out downwards. */
export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-x-0 top-0 h-[40rem] opacity-70" />
    </div>
  );
}
