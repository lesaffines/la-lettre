export function FlagBar({ className = "" }: { className?: string }) {
  return (
    <div className={`flex h-[3px] w-full ${className}`} aria-hidden>
      <span className="flex-1 bg-blue" />
      <span className="flex-1 bg-paper" />
      <span className="flex-1 bg-wine" />
    </div>
  );
}
