import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Brand icons matching the crisp Telegram, YouTube, and WhatsApp buttons in the reference image
export function TelegramIcon({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M21.94 4.66c.29-1.22-.43-1.7-1.22-1.4L3.16 10.03c-1.2.47-1.18 1.15-.2 1.45l4.49 1.4 10.42-6.57c.49-.3.94-.13.57.19L10 14.11l-.31 4.64c.45 0 .65-.21.9-.45l2.17-2.1 4.5 3.33c.83.46 1.42.22 1.63-.77l3.05-14.1Z" />
    </svg>
  );
}

export function YouTubeIcon({ className = 'h-7 w-7' }) {
  return (
    <span className={`inline-flex items-center justify-center rounded-lg bg-white text-[#e11d48] shadow-sm ${className}`}>
      <svg viewBox="0 0 24 24" className="h-[62%] w-[62%]" fill="currentColor" aria-hidden="true">
        <path d="M8 5.14v13.72a1 1 0 0 0 1.52.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
      </svg>
    </span>
  );
}

export function WhatsAppIcon({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2a9.9 9.9 0 0 0-8.48 15.01L2 22l5.13-1.45A9.93 9.93 0 1 0 12 2Zm0 18.08a8.12 8.12 0 0 1-4.14-1.13l-.3-.18-3.04.86.82-2.96-.2-.31A8.13 8.13 0 1 1 12 20.08Zm4.46-6.08c-.24-.12-1.45-.72-1.67-.8s-.39-.12-.55.12-.63.8-.78.96-.28.18-.53.06a6.65 6.65 0 0 1-1.95-1.2 7.3 7.3 0 0 1-1.35-1.68c-.14-.24-.01-.37.11-.5s.24-.29.36-.43a1.6 1.6 0 0 0 .25-.41.45.45 0 0 0-.02-.43c-.06-.12-.55-1.33-.76-1.82s-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.86 2.04 4.78 4.78 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.69c.58.25 1.04.4 1.39.51a3.35 3.35 0 0 0 1.54.1 2.52 2.52 0 0 0 1.65-1.17 2.05 2.05 0 0 0 .14-1.17c-.06-.1-.22-.16-.46-.29Z" />
    </svg>
  );
}

export default function CTAButton({
  variant = 'telegram',
  href = '#',
  onClick,
  title,
  subtitle,
  showArrow = true,
  className = '',
  size = 'md',
}) {
  const isExternal = href.startsWith('http');
  const isInternalRoute = href.startsWith('/');

  const styles = {
    telegram: 'btn-telegram text-white border border-sky-200/45',
    youtube: 'btn-youtube text-white border border-rose-200/35',
    whatsapp: 'btn-whatsapp text-white border border-emerald-200/40',
    purple: 'btn-purple-glow text-[#160b2f] border border-fuchsia-200/55',
    green: 'btn-green-glow text-[#052e16] border border-emerald-200/60',
  };

  const sizes = {
    lg: 'px-6 py-4 sm:px-8 sm:py-4.5 rounded-2xl',
    md: 'px-5 py-3.5 rounded-2xl',
    sm: 'px-5 py-2.5 rounded-xl',
  };

  const renderIcon = () => {
    if (variant === 'telegram') {
      return <TelegramIcon className={size === 'lg' ? 'h-8 w-8 shrink-0 text-white drop-shadow' : 'h-6 w-6 shrink-0'} />;
    }
    if (variant === 'youtube') {
      return <YouTubeIcon className={size === 'lg' ? 'h-9 w-9 shrink-0' : 'h-8 w-8 shrink-0'} />;
    }
    if (variant === 'whatsapp') {
      return <WhatsAppIcon className={size === 'lg' ? 'h-8 w-8 shrink-0 text-white' : 'h-7 w-7 shrink-0 text-white'} />;
    }
    return null;
  };

  const content = (
    <>
      {renderIcon()}
      <span className={`flex flex-col ${subtitle ? 'text-left' : 'text-center'} leading-tight`}>
        <span
          className={`font-display font-extrabold tracking-tight ${
            size === 'lg' ? 'text-lg sm:text-[1.45rem]' : size === 'sm' ? 'text-sm' : 'text-base sm:text-[1.06rem]'
          }`}
        >
          {title}
        </span>
        {subtitle && (
          <span
            className={`mt-0.5 font-medium ${
              size === 'lg' ? 'text-xs sm:text-sm text-sky-50/95' : 'text-[0.72rem] sm:text-xs text-white/90'
            }`}
          >
            {subtitle}
          </span>
        )}
      </span>
      {showArrow && (
        <ArrowRight
          className={`shrink-0 transition-transform duration-200 group-hover:translate-x-1 ${
            size === 'lg' ? 'ml-auto h-6 w-6 sm:h-7 sm:w-7' : 'ml-1 h-4 w-4'
          }`}
          strokeWidth={2.5}
        />
      )}
    </>
  );

  const classes = `group inline-flex items-center justify-center gap-3.5 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer ${styles[variant] || styles.telegram} ${sizes[size] || sizes.md} ${className}`;

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={classes}>
        {content}
      </button>
    );
  }

  if (isInternalRoute) {
    return (
      <Link to={href} className={classes}>
        {content}
      </Link>
    );
  }

  const trackSocialClick = () => {
    if (
      (variant === 'telegram' || variant === 'whatsapp' || variant === 'youtube') &&
      typeof window !== 'undefined' &&
      typeof window.fbq === 'function'
    ) {
      window.fbq('track', 'Contact', { channel: variant });
    }
  };

  return (
    <a
      href={href}
      onClick={trackSocialClick}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={classes}
    >
      {content}
    </a>
  );
}
