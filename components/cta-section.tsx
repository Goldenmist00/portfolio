export function CTASection() {
  return (
    <section className="py-24 px-6 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10">
      <div className="max-w-4xl mx-auto text-center">
        <div className="slide-up">
          <h2 className="text-5xl font-bold text-foreground mb-6 font-sans text-balance">Let’s build something.</h2>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto">
            Email:{" "}
            <a
              href="mailto:atharvasarwade0@gmail.com"
              className="text-primary underline hover:no-underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              atharvasarwade0@gmail.com
            </a>{" "}
            • LinkedIn:{" "}
            <a
              href="https://www.linkedin.com/in/atharva-sarwade"
              className="text-primary underline hover:no-underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              /atharva-sarwade
            </a>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:atharvasarwade0@gmail.com"
              className="bg-primary text-primary-foreground hover:bg-primary/90 pulse-button text-lg px-8 py-4 rounded-md"
            >
              Get in touch
            </a>
            <a
              href="https://www.linkedin.com/in/atharva-sarwade"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-primary text-foreground hover:bg-primary/10 text-lg px-8 py-4 rounded-md bg-transparent"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
