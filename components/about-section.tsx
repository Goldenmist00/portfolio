export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto text-center slide-up">
        <h2 className="text-4xl font-bold text-foreground mb-6 font-sans">About</h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          {
            "I’m a developer focused on merging AI with full-stack solutions. I work across front-end, back-end, and machine learning to deliver products that are intelligent, responsive, and reliable."
          }
        </p>
      </div>
    </section>
  )
}
