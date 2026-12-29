import { Language } from "@/lib/translations";
import { siteConfig } from "@/lib/siteConfig";
import { MessageCircle, Mail, Link } from "lucide-react";

export default function LiveSessions({ lang = 'en' }: { lang?: Language }) {
  return (
    <section className="scroll-mt-24 py-20 bg-transparent text-deep">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">
          {lang === 'en' ? "Join Our Live Wellness Community" : "हमारे लाइव वेलनेस ग्रुप से जुड़ें"}
        </h2>
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <a href={siteConfig.whatsappUrl} className="bg-primary text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-deep transition-colors">
            <MessageCircle size={20} />
            {lang === 'en' ? "Contact on WhatsApp" : "व्हाट्सएप पर बात करें"}
          </a>
          <a href={`mailto:${siteConfig.email}`} className="bg-white text-primary border border-soft px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-soft transition-colors">
            <Mail size={20} />
            {lang === 'en' ? "Email for Information" : "जानकारी के लिए ईमेल करें"}
          </a>
          <a href={siteConfig.whatsappUrl} className="bg-white text-primary border border-soft px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-soft transition-colors">
            <Link size={20} />
            {lang === 'en' ? "Request Session Link" : "सेशन लिंक मांगें"}
          </a>
        </div>
      </div>
    </section>
  );
}
