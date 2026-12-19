import type { ReactNode } from "react";
import { MailIcon, MapPinIcon, PhoneIcon } from "../Icons";
import { Reveal } from "../Reveal";
import { ContactForm } from "./ContactForm";
import { contact, type IconComponent } from "../../lib/site-data";

function ContactItem({
  icon: ItemIcon,
  label,
  children,
}: {
  icon: IconComponent;
  label: string;
  children: ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gusto-navy/30 text-gusto-navy">
        <ItemIcon className="size-4" />
      </span>
      <div className="text-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-gusto-navy">
          {label}
        </p>
        <div className="mt-1 max-w-xs whitespace-pre-line text-gusto-slate">{children}</div>
      </div>
    </li>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-36 bg-slate-50 px-6 py-20 sm:px-8 sm:py-24 lg:px-10"
    >
      <Reveal
        as="h2"
        className="font-display text-center text-5xl text-gusto-orange uppercase sm:text-7xl"
      >
        Contact Us
      </Reveal>

      <div className="mx-auto mt-14 grid max-w-6xl gap-x-16 gap-y-16 md:grid-cols-2">
        <Reveal as="div">
          <h3 className="font-display text-2xl text-gusto-navy uppercase sm:text-3xl">
            Get in Touch
          </h3>
          <p className="mt-3 max-w-sm text-sm text-gusto-slate/80">
            Not sure which size fits your bin? Our team is ready to help.
            Reach out to us via any of the channels below.
          </p>

          <ul className="mt-8 space-y-6">
            <ContactItem icon={MapPinIcon} label="Headquarters & Warehouse">
              <address className="not-italic">{contact.hqAddress}</address>
            </ContactItem>
            <ContactItem icon={PhoneIcon} label="Phone Services">
              <div className="flex flex-col gap-1">
                {contact.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="hover:text-gusto-orange"
                  >
                    H/P: {phone.label}
                  </a>
                ))}
              </div>
            </ContactItem>
            <ContactItem icon={MailIcon} label="Email Correspondence">
              <a
                href={`mailto:${contact.email}`}
                className="text-gusto-orange hover:underline"
              >
                {contact.email}
              </a>
            </ContactItem>
          </ul>
        </Reveal>

        <Reveal as="div" delay={100} className="rounded-2xl border border-gusto-navy/10 bg-white p-6 shadow-sm sm:p-8">
          <h3 id="contact-form-heading" className="font-display text-2xl text-gusto-navy uppercase sm:text-3xl">
            Send an Enquiry
          </h3>
          <p className="mt-3 text-sm text-gusto-slate/80">
            Tell us what you need and we&apos;ll get back to you by email or
            phone.
          </p>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
