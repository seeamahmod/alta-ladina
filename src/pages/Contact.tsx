import { ContactForm } from "../components/ContactForm";
import { Newsletter } from "../components/Newsletter";
import { Photo } from "../components/Photo";
import { Eyebrow, Note, TextLink } from "../components/ui";
import { email, phone } from "../data/nav";

const follow = [
  { name: "Instagram", text: "Snow at seven in the morning, dumplings at seven at night." },
  { name: "Facebook", text: "Village news, lost gloves, found gloves." },
];

export const Contact = () => (
  <>
    <section className="wrap grid items-start gap-12 pt-28 pb-18 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:pt-41 lg:pb-30">
      <div className="flex flex-col gap-8 lg:sticky lg:top-30">
        <Eyebrow>Say ciao</Eyebrow>
        <h1 data-split className="t-hero">
          Write to the family.
        </h1>
        <div className="flex flex-col gap-1">
          <p className="font-display text-[1.75rem] leading-[1.25] font-medium tracking-[-0.03em]">{email}</p>
          <p className="font-display text-[1.75rem] leading-[1.25] font-medium tracking-[-0.03em]">{phone}</p>
        </div>
        <Note>The address and number belong to the concept and reach nobody, so they are not links. Please use the demo form to see how it would work.</Note>
        <TextLink to="/faq" className="self-start">
          Maybe it is in the FAQ
        </TextLink>
      </div>
      <div className="rounded-[28px] bg-white p-5 sm:p-8 lg:p-11">
        <ContactForm />
      </div>
    </section>

    <section aria-label="Newsletter and social media" className="wrap grid gap-4 pb-18 lg:grid-cols-2 lg:gap-6 lg:pb-30">
      <div id="newsletter" className="flex flex-col gap-8 rounded-[28px] bg-white p-3 pb-6 sm:pb-8">
        <div className="relative h-56 overflow-hidden rounded-[20px]">
          <Photo name="breakfast" alt="Bread and orange juice on a sunny wooden table" sizes="(min-width: 1024px) 640px, 100vw" className="object-[50%_62%]" />
        </div>
        <div className="flex flex-col gap-6 px-3 sm:px-5">
          <h2 className="t-title">A letter when the snow comes</h2>
          <Newsletter />
        </div>
      </div>
      <div id="follow" className="flex flex-col justify-between gap-10 rounded-[28px] bg-ink p-6 text-white sm:p-10">
        <h2 className="t-h2">Follow along.</h2>
        <div className="flex flex-col gap-6">
          <ul className="flex flex-col">
            {follow.map((f) => (
              <li key={f.name} className="flex flex-col gap-1 border-t border-white/12 py-5">
                <h3 className="t-label">{f.name}</h3>
                <p className="text-white/70">{f.text}</p>
              </li>
            ))}
          </ul>
          <p className="t-small max-w-[440px] text-white/70">A concept has no accounts, so there is nothing to follow yet. Accounts with this name elsewhere have nothing to do with us. The journal is real, though.</p>
          <TextLink to="/journal" className="self-start">
            Read the journal
          </TextLink>
        </div>
      </div>
    </section>
  </>
);
