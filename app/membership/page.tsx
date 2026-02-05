import Link from "next/link";

export default function Membership() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="hero-section relative min-h-96 flex items-center justify-center pt-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/20 to-background" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Membership Pathways
          </h1>
          <p className="text-xl text-foreground/70">
            Empowerment designed for every generation
          </p>
        </div>
      </section>

      {/* Membership Categories */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: "Men",
              href: "/membership/men",
              desc: "Leadership development, elite mentorship, and professional advancement through our global network.",
            },
            {
              title: "Women",
              href: "/membership/women",
              desc: "Empowerment, strategic growth, and exclusive access to opportunities in business and personal development.",
            },
            {
              title: "Children",
              href: "/membership/children",
              desc: "Guided learning and development through our parental mentorship program, shaping future leaders.",
            },
            {
              title: "Organizations",
              href: "/membership/organizations",
              desc: "Corporate and educational partnerships to foster excellence and growth within your institution.",
            },
          ].map((item) => (
            <Link key={item.title} href={item.href}>
              <div className="group p-8 border border-border bg-card rounded-lg hover:border-accent hover:bg-card/80 transition-all cursor-pointer h-full">
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-foreground/70 mb-6">{item.desc}</p>
                <span className="text-accent text-sm font-semibold group-hover:translate-x-2 transition-transform inline-block">
                  Learn More →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
          Member Benefits
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            "🌍 Global Network Access",
            "📚 Exclusive Educational Resources",
            "🤝 Elite Mentorship Programs",
            "💼 Professional Advancement",
            "🎓 Generational Growth Framework",
            "🔐 Private Community Spaces",
          ].map((benefit) => (
            <div
              key={benefit}
              className="flex items-center gap-4 p-4 border-l-2 border-accent"
            >
              <span className="text-2xl">{benefit.split(" ")[0]}</span>
              <span className="text-foreground/80">
                {benefit.split(" ").slice(1).join(" ")}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
