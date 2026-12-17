import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Globe,
  AppWindow,
  Database,
  Clock,
  FolderOpen,
  Camera,
  Mail,
  Archive,
  Users,
  Key,
  HardDrive,
  Gauge,
  Bell,
  Settings,
  X,
} from 'lucide-react';
import clsx from 'clsx';
import { useSystemInfo } from '@/hooks/use-system-info';

/* The runtime-info block (platform version, build branch, serving node) used
   to render here, mirroring the admin sidebar. Removed by operator decision:
   a tenant has no action to take on the platform's version or on which node
   answered them, and naming internal node identities to tenants leaks
   infrastructure detail for no benefit. The admin sidebar keeps it — that
   audience DOES act on it. */

const KIUNIT_LABELS: Record<string, string> = {
  "Dashboard": "Übersicht",
  "Tenants": "Mandanten",
  "Applications": "Anwendungen",
  "Backups": "Datensicherung",
  "System": "System",
  "Remote Storage Targets": "Externe Speicherziele",
  "Disaster Recovery": "Notfallwiederherstellung",
  "Security": "Sicherheit",
  "Posture": "Sicherheitsstatus",
  "Network Trust": "Vertrauenswürdige Netze",
  "Identity & Sessions": "Identität und Sitzungen",
  "Web Defense": "Webschutz",
  "OIDC / SSO": "OIDC / SSO",
  "AI Agents": "KI-Agenten",
  "Monitoring": "Überwachung",
  "Audit Logs": "Audit-Protokolle",
  "Cluster": "Cluster",
  "Nodes": "Knoten",
  "Storage": "Speicher",
  "CPU Scheduling": "CPU-Planung",
  "Cluster Policies": "Cluster-Richtlinien",
  "Networking": "Netzwerk",
  "Ingress & TLS": "Anwendungszugriff und TLS",
  "Load Balancer": "Lastverteilung",
  "Private Worker Tunnels": "Private Worker-Tunnel",
  "Platform Settings": "Plattformverwaltung",
  "Updates": "Aktualisierungen",
  "Identity": "Identität",
  "Hosting Plans": "Ressourcenpläne",
  "Plesk Migration": "Plesk-Migration",
  "Limits & Regional": "Grenzwerte und Region",
  "DNS Providers": "DNS-Anbieter",
  "Integrations": "Integrationen",
  "Tenant Lifecycle Hooks": "Mandanten-Ereignisse",
  "Notifications": "Benachrichtigungen",
  "Export / Import": "Export / Import",
  "Domains": "Domains",
  "SQL Manager": "SQL-Verwaltung",
  "Scheduled Tasks": "Geplante Aufgaben",
  "File Manager": "Dateiverwaltung",
  "Snapshots": "Speicherabbilder",
  "Users": "Benutzer",
  "SSH Keys": "SSH-Schlüssel",
  "SFTP Access": "SFTP-Zugriff",
  "Settings": "Einstellungen"
};

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/domains', icon: Globe, label: 'Domains' },
  { to: '/applications', icon: AppWindow, label: 'Applications' },
  { to: '/database-manager', icon: Database, label: 'SQL Manager' },
  { to: '/cron-jobs', icon: Clock, label: 'Scheduled Tasks' },
  { to: '/files', icon: FolderOpen, label: 'File Manager' },
  { to: '/snapshots', icon: Camera, label: 'Snapshots' },
  { to: '/email', icon: Mail, label: 'Email' },
  { to: '/backups', icon: Archive, label: 'Backups' },
  { to: '/users', icon: Users, label: 'Users' },
  { to: '/ssh-keys', icon: Key, label: 'SSH Keys' },
  { to: '/sftp', icon: HardDrive, label: 'SFTP Access' },
  { to: '/monitoring', icon: Gauge, label: 'Monitoring' },
  { to: '/notifications', icon: Bell, label: 'Notifications' },
  { to: '/settings', icon: Settings, label: 'Settings' },
] as const;

interface SidebarProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  // Brand name comes from identity settings, never a literal — an
  // operator who renames the platform must see it here too. Falls back
  // to the same 'Hosting Platform' useDocumentTitle uses, so the tab and
  // the sidebar never disagree while /system-info is still in flight.
  const { data: systemInfo } = useSystemInfo();
  const platformName = systemInfo?.platformName ?? 'kiunit';
  const coreMode = systemInfo?.integratedMailEnabled === false;
  // Private Workers is a tab of Applications now (pages/Applications.tsx).

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
          data-testid="sidebar-overlay"
        />
      )}

      <aside
        className={clsx(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-linear-to-b from-brand-500 to-accent-500 dark:from-brand-900 dark:to-accent-700 transition-transform duration-200 lg:static lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
        data-testid="sidebar"
      >
        <div className="flex h-16 items-center justify-between px-5">
          <span className="flex items-center gap-2"><img src="/insula-mark.svg" alt="" aria-hidden="true" className="h-7 w-7" /><span className="text-lg font-bold text-white">{platformName}</span></span>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-white/80 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* min-h-0 is doing as much work here as overflow-y-auto: a flex item
            defaults to min-height:auto and so refuses to shrink below its
            content height, which means the scroll container never becomes
            smaller than what it holds and never scrolls. With both, the nav
            takes the space left by the header and runtime block and scrolls
            inside it. overscroll-contain stops a scroll that reaches the end
            of the nav from chaining to the page behind it. */}
        <nav
          className="min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain px-3 py-4"
          role="navigation"
          aria-label="Main"
        >
          {navItems.filter(({ to }) => !(coreMode && to === '/email')).map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'text-white/70 hover:bg-white/10 hover:text-white',
                )
              }
            >
              <Icon size={18} />
              {coreMode ? KIUNIT_LABELS[label] ?? label : label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
