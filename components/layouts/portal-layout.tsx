import type { ReactNode } from 'react';

export type PortalKind = 'admin' | 'customer' | 'partner';

export function PortalLayout({ children }: { kind: PortalKind; children: ReactNode }) {
  return <>{children}</>;
}
