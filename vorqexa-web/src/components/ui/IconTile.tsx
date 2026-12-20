import type { ReactNode } from "react";

export function IconTile({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto mb-5 grid h-10 w-10 place-items-center rounded-control border border-mint/35 bg-mint/[0.07] text-mint tablet:h-11 tablet:w-11">
      {children}
    </div>
  );
}
