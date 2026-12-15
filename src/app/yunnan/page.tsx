import Link from "next/link";
import YunnanHero from "@/components/yunnan/YunnanHero";
import YunnanAbout from "@/components/yunnan/YunnanAbout";
import YunnanGallery from "@/components/yunnan/YunnanGallery";
import YunnanPricing from "@/components/yunnan/YunnanPricing";
import YuliaGuide from "@/components/yunnan/YuliaGuide";
import Ticker from "@/components/Ticker";
import Program from "@/components/Program";
import TripMap from "@/components/TripMap";
import Guide from "@/components/Guide";
import TripStory from "@/components/TripStory";
import Preparation from "@/components/Preparation";
import FAQ from "@/components/FAQ";
import ContactForm from "@/components/ContactForm";
import StickyBookingBar from "@/components/StickyBookingBar";
import Footer from "@/components/Footer";
import { yunnan, yunnanDays, yunnanFaqs, yunnanMap } from "@/lib/yunnan";

const description = "Юньнань: рапсовые поля Лопина, рисовые террасы Юаньяна и старый Цзяньшуй. 6–14 марта 2027. Авторский тур-разведка.";

export const metadata = {
  title: `${yunnan.title} — Авторский тур в Юньнань`,
  description,
  openGraph: {
    title: `${yunnan.title} — Авторский тур в Юньнань`,
    description,
    url: "https://gowithgosha.xyz/yunnan",
    images: [{ url: yunnan.cover }],
  },
};

export default function YunnanPage() {
  return (
    <main>
      <div className="fixed top-5 left-5 z-50">
        <Link
          href="/"
          className="flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-[#f5f0e8]/60 hover:text-white transition-colors duration-300 backdrop-blur-sm"
        >
          ← Все туры
        </Link>
      </div>

      <StickyBookingBar />
      <YunnanHero />
      <Ticker />
      <YunnanAbout />
      <YunnanGallery />
      <Program days={yunnanDays} />
      <TripMap data={yunnanMap} />
      <Guide />
      <YuliaGuide />
      <TripStory />
      <YunnanPricing />
      <FAQ faqs={yunnanFaqs} />
      <ContactForm tripLabel="Юньнань" />
      <Preparation />
      <Footer route={yunnan.route} dates={yunnan.dates} />
    </main>
  );
}
