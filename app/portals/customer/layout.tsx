import type { ReactNode } from 'react';
import { PortalLayout } from '@/components/layouts/portal-layout';
export default function Layout({ children }: { children: ReactNode }) { return <PortalLayout kind="customer">{children}</PortalLayout>; }
