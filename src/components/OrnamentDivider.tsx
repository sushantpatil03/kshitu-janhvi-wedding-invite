export function OrnamentDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`my-6 flex items-center justify-center gap-3 ${className}`}
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
      <svg width="24" height="16" viewBox="0 0 24 16" className="text-gold">
        <path
          d="M12 1 C14 5 18 7 23 8 C18 9 14 11 12 15 C10 11 6 9 1 8 C6 7 10 5 12 1 Z"
          fill="currentColor"
          opacity="0.8"
        />
        <circle cx="12" cy="8" r="2" fill="#fffaf3" />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
    </div>
  );
}
