import { GraduationCap, Award, Globe, Cpu } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

// Icons matched by index to education.items — keep the order in sync.
const icons = [GraduationCap, Award, Award, Cpu];

const Education = () => {
  const { t } = useLanguage();
  const { heading, items, languagesHeading, languages } = t.education;

  return (
    <section className="py-20 bg-secondary/50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Education */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {items.map((edu, index) => {
              const Icon = icons[index] ?? Award;
              // A lone card in the last row of the 3-column grid is centered
              // under the middle column, so it reads as deliberate.
              const isLastOrphan = index === items.length - 1 && items.length % 3 === 1;
              return (
                <div
                  key={index}
                  className={`bg-card p-6 rounded-lg shadow-card hover:shadow-card-hover transition-all duration-300 text-center group ${
                    isLastOrphan ? "md:col-start-2" : ""
                  }`}
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-1 font-sans">
                    {edu.title}
                  </h3>
                  <p className="text-accent text-sm mb-2">{edu.subtitle}</p>
                  {edu.institution && (
                    <p className="text-muted-foreground text-sm">{edu.institution}</p>
                  )}
                  <p className="text-muted-foreground/70 text-sm mt-1">{edu.year}</p>
                </div>
              );
            })}
          </div>

          {/* Languages */}
          <div className="bg-card p-8 rounded-lg shadow-card max-w-md mx-auto">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Globe className="w-5 h-5 text-accent" />
              <h3 className="text-xl font-semibold text-foreground font-sans">{languagesHeading}</h3>
            </div>
            <div className="space-y-4">
              {languages.map((lang) => (
                <div key={lang.language} className="flex justify-between items-start">
                  <span className="font-medium text-foreground">{lang.language}</span>
                  {/* level may carry a line break (e.g. proficiency / certification on
                      separate lines) — whitespace-pre-line renders that literally */}
                  <span className="text-muted-foreground text-sm text-right whitespace-pre-line">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
