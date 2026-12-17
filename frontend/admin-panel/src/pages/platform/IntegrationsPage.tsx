import IntegrationsSettings from '@/components/IntegrationsSettings';
import { Link } from 'react-router-dom';

/**
 * Platform → Integrations — operator-editable URLs the admin panel
 * embeds or links to (Longhorn, etc.).
 *
 * The IntegrationsSettings component already has its own heading +
 * Save flow; this thin page wrapper just gives it a routable home.
 */
export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-gray-200 p-5 dark:border-gray-700">
        <h1 className="text-xl font-semibold">Integrationen</h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Der Versand von Systembenachrichtigungen per E-Mail ist optional. Ohne SMTP bleiben die
          internen Benachrichtigungen der Plattform verfügbar.
        </p>
        <Link className="mt-3 inline-block font-medium text-brand-600 dark:text-brand-400" to="/platform/notifications/providers">
          SMTP-Dienst und Benachrichtigungsanbieter verwalten
        </Link>
      </section>
      <IntegrationsSettings />
    </div>
  );
}
