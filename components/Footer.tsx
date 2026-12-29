import { Translation } from '@/lib/translations';

export default function Footer({ t }: { t: Translation }) {
  return (
    <footer className="bg-surface border-t border-surfaceBorder py-6 px-4 text-center text-sm text-textMuted">
      <p className="mb-2">{t.footer.disclaimer}</p>
      <p className="mb-2">{t.footer.address}</p>
      <p>{t.footer.fssai}</p>
    </footer>
  );
}
