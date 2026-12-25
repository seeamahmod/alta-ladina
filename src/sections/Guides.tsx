import { GuideDirectory } from "../components/GuideDirectory";
import { Aside, SectionHead } from "../components/ui";

export const Guides = () => (
  <section data-section="06" aria-labelledby="guides">
    <div className="wrap section-y flex flex-col gap-8 lg:gap-12">
      <SectionHead id="guides" eyebrow="Ski school" title="Guides who grew up here." aside={<Aside>Born in Val Gardena. Ladin, Italian, German and English.</Aside>} />
      <GuideDirectory />
    </div>
  </section>
);
