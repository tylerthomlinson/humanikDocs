import Link from 'next/link';
import { cn } from '@/lib/cn';

/**
 * A Humanik Cloud service type named in running text: `<ServiceType type="cronJob" />`.
 *
 * The name is written the way the console writes it (hos-frontend `cloud/components/cloudParts.tsx`
 * TYPE_LABEL and the New service menu), drawn as a small outlined chip so a reader can tell it is a
 * service type and not an ordinary word, and linked to that type's own page. Change a label here
 * when the console changes it.
 *
 * `plural` writes the plural the console's type filter uses ("Cron jobs"). Use the chip where the
 * type is named as a type (the first mention in a section, a table cell); plain lower-case words
 * are fine for the mentions after that.
 */
export const SERVICE_TYPES = {
  webservice: { label: 'Web service', plural: 'Web services', href: '/docs/cloud/web-services' },
  worker: { label: 'Background worker', plural: 'Background workers', href: '/docs/cloud/background-workers' },
  cronJob: { label: 'Cron job', plural: 'Cron jobs', href: '/docs/cloud/cron-jobs' },
  frontend: { label: 'Frontend', plural: 'Frontends', href: '/docs/cloud/frontends' },
} as const;
const TYPES = SERVICE_TYPES;

export type ServiceTypeName = keyof typeof TYPES;

export function ServiceType({ type, plural = false }: { type: ServiceTypeName; plural?: boolean }) {
  const entry = TYPES[type];
  // An unknown type shows as plain text rather than breaking the page, so a typo is visible.
  if (!entry) return <span>{String(type)}</span>;
  return (
    <Link
      href={entry.href}
      title={`Service type: ${entry.label}`}
      className={cn(
        'not-prose inline-flex items-baseline whitespace-nowrap rounded-md border px-1.5 py-px',
        'text-[0.9em] font-medium leading-snug no-underline',
        'border-fd-border bg-fd-muted text-fd-foreground',
        'transition-colors hover:border-fd-primary/50 hover:text-fd-primary',
      )}
    >
      {plural ? entry.plural : entry.label}
    </Link>
  );
}
