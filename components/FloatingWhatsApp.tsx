import { Translation } from '@/lib/translations';

export default function FloatingWhatsApp({ lang, t }: { lang: 'hi' | 'en', t: Translation }) {
  const waUrl = `https://wa.me/919430027047?text=${encodeURIComponent(t.waGreeting)}`;
  return (
    <a
      href={waUrl}
      target="_blank"
      className="fixed bottom-6 right-6 bg-waGreen text-white rounded-full p-4 shadow-lg hover:bg-waGreenHover transition-transform transform hover:scale-105"
      aria-label="WhatsApp Chat"
    >
      {/* Simple WhatsApp icon using SVG */}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-6 h-6 fill-current">
        <path d="M20.52 3.48A11.9 11.9 0 0012 0C5.38 0 .02 5.36.02 12c0 2.12.55 4.2 1.6 6.03L0 24l6.12-1.6A11.86 11.86 0 0012 24c6.62 0 12-5.38 12-12 0-3.19-1.24-6.2-3.48-8.52zM12 22c-2.5 0-4.9-.7-6.97-2.03L4 20l1.03-1.03C3.7 16.9 3 14.5 3 12 3 6.48 7.48 2 13 2s10 4.48 10 10-4.48 10-10 10z"/>
        <path d="M16.5 13.5l-2.5-1.2c-.2-.1-.4-.1-.6.1l-.8 1c-2.3-1.2-3.8-2.7-5-5l1-.8c.2-.2.2-.4.1-.6l-1.2-2.5c-.1-.2-.4-.3-.6-.2l-2 .8c-.2.1-.4.3-.5.5-.2.6-.3 1.2-.3 1.9 0 5.5 4.5 10 10 10 .7 0 1.3-.1 1.9-.3.2-.1.4-.3.5-.5l.8-2c.1-.2 0-.5-.2-.6z"/>
      </svg>
    </a>
  );
}
