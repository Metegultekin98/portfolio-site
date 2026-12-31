import { contacts } from "../../options/contacts";
import Section from "../Section";

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="cut-panel p-6 md:p-8">
        <p>
          If you want to talk about a web or mobile project, write to{" "}
          <span className="text-neon-ice">metegultekin98@hotmail.com</span> or
          send me a message on LinkedIn. My code is on GitHub.
        </p>
        <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6">
          <dt className="text-neon-gold">Based in</dt>
          <dd>Istanbul, Turkey</dd>
          <dt className="text-neon-gold">Relocation</dt>
          <dd>Open to relocating to Tokyo</dd>
          <dt className="text-neon-gold">Time zone</dt>
          <dd>UTC+3, so 9:00 here is 15:00 in Tokyo</dd>
          <dt className="text-neon-gold">Languages</dt>
          <dd>English and Turkish, plus everyday Japanese</dd>
        </dl>
        <ul className="mt-8 flex flex-wrap gap-4 md:gap-6">
          {contacts.map(({ label, href, Icon }) => (
            <li key={href}>
              <a
                href={href}
                className="neon-button px-4 py-2 text-xl md:px-6 md:py-3 md:text-2xl"
              >
                <Icon className="shrink-0" aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
