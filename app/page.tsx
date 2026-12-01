import { About } from "@/components/About";
import { Building } from "@/components/Building";
import { Contact } from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { Recognition } from "@/components/Recognition";
import { SelectedWork } from "@/components/SelectedWork";

export default function MattOverdrive() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="lg:grid lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[420px_minmax(0,1fr)] xl:gap-14">
          <Hero />

          <main className="pb-16 pt-16 lg:py-16">
            <div className="space-y-24 lg:space-y-28">
              <About />
              <SelectedWork />
              <Building />
              <Experience />
              <Recognition />
              <Contact />
            </div>
          </main>
        </div>

        <Footer />
      </div>
    </div>
  );
}
