import { MessageCircle } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';
import { Translation } from '@/lib/translations';

export default function FloatingWhatsApp({ t }: { t: Translation }) {
  return (
    <a 
      href={`${siteConfig.whatsappUrl}?text=${encodeURIComponent(t.waGreeting)}`}
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform z-50"
    >
      <MessageCircle size={24} />
    </a>
  );
}
