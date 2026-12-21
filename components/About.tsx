import Image from "next/image";
import guitar from "@/public/about-guitar.jpg";
import luna from "@/public/about-luna.jpg";
import { Section } from "./Section";
import { ZoomImage } from "./ZoomImage";

function Highlight({ children }: { children: React.ReactNode }) {
  return <strong className="font-medium text-foreground">{children}</strong>;
}

export function About() {
  return (
    <Section id="about" index="01" title="About">
      <div>
        <div className="max-w-prose space-y-4">
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            I engineer and ship <Highlight>AI-powered products</Highlight> that
            simplify workflows and empower people.
          </p>

          <p className="text-[15px] leading-relaxed text-muted-foreground">
            I’m a <Highlight>first-generation Mexican-American</Highlight> who
            pivoted from <Highlight>psychology to software engineering</Highlight>
            , drawn by the ability to build whatever I can imagine alongside
            amazing, talented people. Psychology still shapes how I build: great
            software starts with understanding people.
          </p>

          <p className="text-[15px] leading-relaxed text-muted-foreground">
            In my free time, I play guitar, and I’m a proud dog dad to Luna.
          </p>

          <div className="grid max-w-[18rem] grid-cols-2 gap-3 pt-1">
            {[
              { src: guitar, alt: "My acoustic guitar", caption: "My guitar" },
              { src: luna, alt: "Luna, my dog, on the beach", caption: "Luna" },
            ].map((photo) => (
              <figure key={photo.caption} className="space-y-1.5">
                <ZoomImage
                  src={photo.src}
                  alt={photo.alt}
                  className="relative aspect-[3/5] w-full overflow-hidden rounded-lg border border-border bg-muted"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="200px"
                    placeholder="blur"
                    className="object-cover"
                  />
                </ZoomImage>
                <figcaption className="font-mono text-[10.5px] tracking-wide text-muted-foreground/70">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="pt-1 font-mono text-[11px] tracking-wide text-muted-foreground/60">
            Rock on 🤟
          </p>
        </div>

      </div>
    </Section>
  );
}
