import { ScrollReveal } from "@/components/ui/scroll-reveal";

const companies = [
  { name: "Google", color: "group-hover:text-blue-500" },
  { name: "Amazon", color: "group-hover:text-orange-500" },
  { name: "Microsoft", color: "group-hover:text-cyan-500" },
  { name: "Meta", color: "group-hover:text-blue-600" },
  { name: "Apple", color: "group-hover:text-foreground" },
  { name: "Netflix", color: "group-hover:text-red-500" },
  { name: "Adobe", color: "group-hover:text-red-600" },
  { name: "Salesforce", color: "group-hover:text-sky-500" },
  { name: "Uber", color: "group-hover:text-foreground" },
  { name: "Goldman Sachs", color: "group-hover:text-blue-400" },
];

export function CompaniesSection() {
  return (
    <section className="relative py-16 overflow-hidden border-y border-border/30">
      {/* Subtle gradient bg */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-card/40 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-10">
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">
              Trusted by students placed at
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          {/* Infinite scroll marquee effect */}
          <div className="relative overflow-hidden">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-20 z-10
              bg-gradient-to-r from-background to-transparent pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 z-10
              bg-gradient-to-l from-background to-transparent pointer-events-none" />

            <div className="flex items-center gap-12 md:gap-16 overflow-hidden">
              {/* Duplicate for seamless scroll */}
              <div className="flex items-center gap-12 md:gap-16 animate-[marquee_30s_linear_infinite] shrink-0">
                {companies.map((company) => (
                  <div
                    key={company.name}
                    className={`group flex items-center gap-2 shrink-0 cursor-pointer
                      transition-all duration-300 hover:-translate-y-1`}
                  >
                    <span className={`text-xl font-bold text-muted-foreground/45
                      transition-all duration-300 ${company.color}
                      group-hover:scale-110`}>
                      {company.name}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-12 md:gap-16 animate-[marquee_30s_linear_infinite] shrink-0"
                aria-hidden="true">
                {companies.map((company) => (
                  <div
                    key={`dup-${company.name}`}
                    className={`group flex items-center gap-2 shrink-0 cursor-pointer
                      transition-all duration-300 hover:-translate-y-1`}
                  >
                    <span className={`text-xl font-bold text-muted-foreground/45
                      transition-all duration-300 ${company.color}
                      group-hover:scale-110`}>
                      {company.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
