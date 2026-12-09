import { Link } from "react-router-dom";
import { ArrowLeft, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

// The general cover letter (route /cover-letter), built from t.coverLetter.
//
// A single layout serves both screen and paper: "Download PDF" (SiteControls)
// is window.print(), so on this route it prints the letter. The print: classes
// force black on white for the same reason PrintResume does (dark mode would
// otherwise print a dark page), and hide the screen-only back link.
const displayUrl = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const CoverLetter = () => {
  const { t } = useLanguage();
  const { hero, contact, coverLetter } = t;

  return (
    <main className="min-h-screen bg-background py-20 print:bg-white print:py-0">
      <article className="container mx-auto max-w-3xl px-6 print:max-w-none print:px-0">
        <Link
          to="/"
          className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors print:hidden"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {coverLetter.backLabel}
        </Link>

        <div className="rounded-lg bg-card p-8 shadow-card md:p-12 print:rounded-none print:bg-white print:p-0 print:text-black print:shadow-none">
          <header className="mb-8 border-b border-border pb-6 print:mb-6 print:border-black/30 print:pb-3">
            <h1 className="text-3xl font-bold text-foreground print:text-2xl print:text-black">
              Christian Rodriguez
            </h1>
            <p className="mt-1 text-lg text-accent print:text-sm print:font-semibold print:text-black">
              {hero.role}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground print:text-[10px] print:text-black/70">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-accent print:hidden" aria-hidden="true" />
                {hero.location}
              </span>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-1.5 hover:text-accent transition-colors"
              >
                <Mail className="h-4 w-4 text-accent print:hidden" aria-hidden="true" />
                {contact.email}
              </a>
              <a href={contact.siteUrl} className="hover:text-accent transition-colors">
                {displayUrl(contact.siteUrl)}
              </a>
            </div>
          </header>

          <h2 className="mb-6 text-sm font-semibold uppercase tracking-wide text-muted-foreground print:mb-4 print:text-black/70">
            {coverLetter.heading}
          </h2>

          <div className="space-y-4 leading-relaxed text-foreground/90 print:space-y-3 print:text-[11.5px] print:text-black">
            <p>{coverLetter.salutation}</p>
            <p>{coverLetter.intro}</p>
            <p>{coverLetter.rolesLead}</p>
            <ul className="list-disc space-y-1.5 pl-6 print:space-y-1">
              {coverLetter.roles.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
            {coverLetter.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="pt-4">
              <p>{coverLetter.closing}</p>
              <p className="mt-2 font-semibold">Christian Rodriguez</p>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
};

export default CoverLetter;
