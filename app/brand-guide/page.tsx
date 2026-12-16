import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Logo from "@/components/Logo";
import Color from "@/components/Color";
import Type from "@/components/Type";
import Positioning from "@/components/Positioning";
import Components from "@/components/Components";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Orchid AI Brand Guide",
  description: "The brand guide for Orchid AI, built by Hizmedia: navy, orchid and gold, used with calm, corporate restraint.",
  path: "/brand-guide",
});

export default function BrandGuidePage() {
  return (
    <main className="flex-1 bg-background">
      <Navbar />
      <Hero />
      <Marquee />
      <Logo />
      <Color />
      <Type />
      <Positioning />
      <Components />
      <Navigation />
      <Footer />
    </main>
  );
}
