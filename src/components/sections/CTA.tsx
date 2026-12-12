import { Monitor, Smartphone } from "lucide-react";

import { DownloadCard } from "@/components/ui/DownloadCard";
import { fisnessLinks } from "@/data/fisness";

/** Closing section of the home page: download Fisness for the phone and for Windows (#download). */
export function CTA() {
  return (
    <section id="download" className="max-w-[1240px] mx-auto px-6 mt-24 scroll-mt-24">
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-teal to-[#0b5960] py-14 px-6 md:px-12">
        <div className="absolute -top-[30%] -left-[8%] w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(232,158,90,0.4),transparent_62%)] pointer-events-none" />
        <div className="absolute -bottom-[40%] -right-[6%] w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(140,220,225,0.35),transparent_62%)] pointer-events-none" />
        <div className="relative">
          <h2 className="font-display font-bold text-[clamp(31px,4.2vw,46px)] tracking-[-0.03em] leading-[1.08] mb-3 text-white text-center">
            Bring your whole fleet on board.
          </h2>
          <p className="text-white/80 text-center text-[16px] mb-10 max-w-[560px] mx-auto">
            One account, the same books everywhere. Use the phone at the
            harbour and the desktop in the office.
          </p>
          <div className="grid md:grid-cols-2 gap-5 max-w-[880px] mx-auto">
            <DownloadCard
              icon={Smartphone}
              platform="ANDROID"
              title="Fisness"
              audience="For boat owners, company owners and managers. Take a tali at the landing, record kharchi and expenses, see every bill and khata on the go."
              href={fisnessLinks.playStore}
              cta="Get it on Google Play"
              external
            />
            <DownloadCard
              icon={Monitor}
              platform="WINDOWS 10 / 11"
              title="Fisness for Windows"
              audience="For the office. Log in with the same phone number and work on a big screen: talis and bills, javak, crew pay, khata, invoices and printing."
              href={fisnessLinks.desktopInstaller}
              cta="Download for Windows"
              notes={[
                "Windows 10 or later, 64-bit",
                "Install once. Updates download and install automatically when the app opens.",
                "On first install Windows may show 'Windows protected your PC'. Click 'More info', then 'Run anyway'.",
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
