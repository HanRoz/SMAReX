/**
 * Decorative ambient gradient orbs for authenticated app workspaces.
 */
export default function WorkspaceBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#4785C8]/15 blur-3xl" />
      <div className="absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" />
    </div>
  );
}
