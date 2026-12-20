import type { ReactNode } from "react";

function Svg({ children, className = "h-[22px] w-[22px]" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}

export const OrderbookIcon = () => (
  <Svg>
    <path d="M4 6h10M4 10h7M4 14h10M4 18h7" />
    <path d="M17 5v14M17 19l3-3M17 5l3 3" />
  </Svg>
);
export const MarketsIcon = () => (
  <Svg>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.7 3.7 5.7 3.7 9s-1.2 6.3-3.7 9c-2.5-2.7-3.7-5.7-3.7-9S9.5 5.7 12 3Z" />
  </Svg>
);
export const PnlIcon = () => (
  <Svg>
    <path d="M3 20h18" />
    <path d="m4 15 5-5 4 3 7-8" />
    <path d="M15 5h5v5" />
  </Svg>
);
export const ShieldIcon = () => (
  <Svg>
    <path d="M12 3 5 6v5.5c0 4.2 2.8 7.7 7 9.5 4.2-1.8 7-5.3 7-9.5V6l-7-3Z" />
    <path d="m9 12 2 2 4-4" />
  </Svg>
);
export const WalletIcon = () => (
  <Svg>
    <path d="M4 7a2 2 0 0 1 2-2h12v4" />
    <path d="M4 7v10a2 2 0 0 0 2 2h14V9H6a2 2 0 0 1-2-2Z" />
    <circle cx="16.5" cy="14" r="1" />
  </Svg>
);
export const UserPlusIcon = () => (
  <Svg>
    <circle cx="10" cy="8" r="3.5" />
    <path d="M3.5 20c.6-3.4 3.3-5.5 6.5-5.5s5.9 2.1 6.5 5.5" />
    <path d="M19 8v6M16 11h6" />
  </Svg>
);
export const BoltIcon = () => (
  <Svg>
    <path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" />
  </Svg>
);
export const DepositIcon = () => (
  <Svg>
    <path d="M12 3v12M7 10l5 5 5-5" />
    <path d="M4 20h16" />
  </Svg>
);
export const NetworkIcon = () => (
  <Svg>
    <circle cx="12" cy="5" r="2.2" />
    <circle cx="5" cy="19" r="2.2" />
    <circle cx="19" cy="19" r="2.2" />
    <path d="M12 7.2v4.3M12 11.5l-6 5.5M12 11.5l6 5.5" />
  </Svg>
);
export const ChevronRight = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
    <path d="m9 5 7 7-7 7" />
  </svg>
);
