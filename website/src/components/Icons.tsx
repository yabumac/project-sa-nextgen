interface BrandMarkProps {
  className?: string;
}

/**
 * Original clean-room SA: NextGen sunset emblem (no Rockstar trademarks).
 */
export function BrandMark({ className = 'w-9 h-9' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sa-sunset-bg" x1="0" y1="0" x2="0" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffd166" />
          <stop offset="45%" stopColor="#f59226" />
          <stop offset="82%" stopColor="#c94a14" />
          <stop offset="100%" stopColor="#1e120b" />
        </linearGradient>
      </defs>
      {/* Sharp framed sunset badge */}
      <rect x="0.75" y="0.75" width="38.5" height="38.5" fill="url(#sa-sunset-bg)" stroke="#110c08" strokeWidth="1.5" />
      <rect x="1.5" y="1.5" width="37" height="37" fill="none" stroke="rgba(255,220,160,0.45)" strokeWidth="1" />
      {/* Dark lower horizon silhouette bar */}
      <rect x="1" y="29" width="38" height="10" fill="#140c08" />
      {/* Retro sun horizontal cuts */}
      <rect x="1" y="15" width="38" height="1.2" fill="#140c08" fillOpacity="0.22" />
      <rect x="1" y="19" width="38" height="1.4" fill="#140c08" fillOpacity="0.28" />
      <rect x="1" y="23.5" width="38" height="1.7" fill="#140c08" fillOpacity="0.35" />
      {/* Bold original stencil-cut SA monogram with hard shadow */}
      <text
        x="20"
        y="25.5"
        textAnchor="middle"
        fill="#140c08"
        fontFamily="'Barlow Condensed', 'Arial Narrow', sans-serif"
        fontWeight="900"
        fontSize="23"
        letterSpacing="0.5"
      >
        SA
      </text>
      <text
        x="19.2"
        y="24.5"
        textAnchor="middle"
        fill="#fbf2e1"
        fontFamily="'Barlow Condensed', 'Arial Narrow', sans-serif"
        fontWeight="900"
        fontSize="23"
        letterSpacing="0.5"
      >
        SA
      </text>
      <text
        x="20"
        y="36.2"
        textAnchor="middle"
        fill="#ffbe5c"
        fontFamily="'JetBrains Mono', monospace"
        fontWeight="600"
        fontSize="5.4"
        letterSpacing="1.6"
      >
        NEXTGEN
      </text>
    </svg>
  );
}

interface IconProps {
  className?: string;
}

export function DiscordIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
}

export function GitHubIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}
