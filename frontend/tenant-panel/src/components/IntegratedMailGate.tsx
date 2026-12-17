import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useSystemInfo } from '@/hooks/use-system-info';

/** Presentation guard only. API capability checks remain authoritative. */
export default function IntegratedMailGate({ children }: { readonly children: ReactNode }) {
  const { data, isLoading, isError } = useSystemInfo();
  if (isLoading) return <p role="status">Plattformfunktionen werden geladen …</p>;
  if (isError || !data) return <p role="alert">Plattformfunktionen konnten nicht geladen werden.</p>;
  if (data.integratedMailEnabled === false) return <Navigate to="/applications" replace />;
  return <>{children}</>;
}
