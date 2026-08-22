export function LogoMark({ muted = false }: { muted?: boolean }) {
  return (
    <span
      className={
        muted
          ? "grid size-6 place-items-center rounded-sm bg-border-strong"
          : "grid size-8 place-items-center rounded-sm bg-primary lightning-glow"
      }
      aria-hidden="true"
    >
      <span className={muted ? "size-3 rounded-[1px] bg-background" : "size-4 rounded-[1px] bg-background"} />
    </span>
  );
}
