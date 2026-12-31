// components/ui/ActionButtons.jsx — Signature ContactButton & LiveProjectButton
export function ContactButton({
  children = 'Contact Me',
  onClick,
  href,
  type = 'button',
  disabled = false,
  className = '',
  ariaLabel = 'Contact Me',
}) {
  const baseClass =
    'contact-pill-btn rounded-full font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap';

  if (href) {
    return (
      <a href={href} className={`${baseClass} ${className}`} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClass} ${className}`}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}

export function LiveProjectButton({
  children = 'Live Project',
  href,
  onClick,
  className = '',
  ariaLabel = 'View project',
}) {
  const baseClass =
    'rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-2.5 sm:px-8 sm:py-3 md:px-10 md:py-3.5 text-xs sm:text-sm md:text-base hover:bg-[#D7E2EA]/10 active:scale-[0.97] transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap';

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClass} ${className}`}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseClass} ${className}`}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
