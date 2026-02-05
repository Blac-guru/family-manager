export default function Organizations() {
  return (
    <div className="min-h-screen">
      <section className="hero-section relative min-h-96 h-[100vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/20 to-background" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Institutional Partnerships
          </h1>
          <p className="text-xl text-foreground/70">
            Bringing excellence to organizations
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-foreground mb-6">
          Corporate & Educational Partnerships
        </h2>
        <p className="text-foreground/80 text-lg mb-8 leading-relaxed">
          We partner with organizations committed to fostering a culture of
          excellence, mentorship, and continuous growth among their members and
          constituents.
        </p>

        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-bold text-accent mb-4">
              Partnership Benefits
            </h3>
            <ul className="space-y-3 text-foreground/70">
              <li className="flex gap-4">
                <span className="text-accent">•</span> Access to global mentor
                network
              </li>
              <li className="flex gap-4">
                <span className="text-accent">•</span> Leadership development
                programs
              </li>
              <li className="flex gap-4">
                <span className="text-accent">•</span> Collaborative learning
                initiatives
              </li>
              <li className="flex gap-4">
                <span className="text-accent">•</span> Institutional advancement
                support
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
