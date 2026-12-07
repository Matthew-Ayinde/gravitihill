import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { AboutMission } from "@/components/sections/AboutMission";
import { AboutBigPicture } from "@/components/sections/AboutBigPicture";
import { AboutDna } from "@/components/sections/AboutDna";
import { CtaPanel } from "@/components/sections/CtaPanel";
import { LeadershipIndex } from "@/components/sections/LeadershipIndex";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, personJsonLd } from "@/lib/jsonld";
import { getAbout } from "@/content/about";
import { getDnaPillars } from "@/content/dna";
import { getTeam } from "@/content/team";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Graviti Hill is a business advisory and branding firm founded in Lagos in 2022, built to close the gap between creative thinking and measurable business impact.",
  path: "/about",
});



export default async function AboutPage() {
  const [about, dnaPillars, team] = await Promise.all([
    getAbout(),
    getDnaPillars(),
    getTeam(),
  ]);

  return (
    <>
      <JsonLd
        data={[
          ...team.map(personJsonLd),
          breadcrumbJsonLd([{ name: "About", path: "/about" }]),
        ]}
      />

      <PageHero
        eyebrow="About us"
        title={
          <>
            Re-definers of Brand and{" "}
            <span className="accent-word">Business Performance.</span>
          </>
        }
        lede="Behind every growth ambition are people working towards something they believe in. There are founders carrying an idea others may struggle to see, employees who want their work to matter and customers who put their trust in a promise. Graviti Hill grew out of respect for what each of them has at stake. It’s why we brought management consulting and advertising together in a single firm."
      />

      <AboutMission />

      <AboutBigPicture />

      <AboutDna pillars={dnaPillars} />

      <LeadershipIndex team={team} />

      <CtaPanel
        eyebrow={null}
        heading="Let’s discuss."
      />
    </>
  );
}
