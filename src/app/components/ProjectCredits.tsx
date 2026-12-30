import type { ProjectCredit } from '../data/projects';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../i18n/translations';

const linkClass = 'underline decoration-black/25 underline-offset-4 hover:decoration-black transition-colors';

export function LinkedCreditText({ text, credits }: { text: string; credits: ProjectCredit[] }) {
  const people = new Map(credits.flatMap((credit) => credit.people.map((person) => [person.name, person.url] as const)));
  const names = [...people.keys()].sort((a, b) => b.length - a.length);
  if (!names.length) return <>{text}</>;
  const pattern = new RegExp(`(${names.map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return <>{text.split(pattern).map((part, index) => people.has(part)
    ? <a key={index} href={people.get(part)} target="_blank" rel="noopener noreferrer" className={linkClass}>{part}</a>
    : part)}</>;
}

export function ProjectCredits({ credits }: { credits: ProjectCredit[] }) {
  const { language } = useLanguage();
  return (
    <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {credits.map((credit) => (
        <div key={credit.roleKey}>
          <dt className="text-xs uppercase tracking-[0.15em] text-black/50 mb-3">{t(credit.roleKey, language)}</dt>
          <dd className="flex flex-col items-start gap-2 text-base tracking-tight">
            {credit.people.map((person) => (
              <a key={person.url} href={person.url} target="_blank" rel="noopener noreferrer" className={linkClass}>{person.name}</a>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
