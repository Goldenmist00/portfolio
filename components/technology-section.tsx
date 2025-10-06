"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const projects = [
  {
    name: "DeployZen",
    stack: "Next.js, ONNX",
    summary: "ML model deployment & inference",
    link: "https://deploy-zen-five.vercel.app",
    image: "/deployzen.png",
  },
  {
    name: "Extensify",
    stack: "Next.js, Firebase",
    summary: "No-code Chrome extension builder",
    link: "https://extensify.vercel.app",
    image: "/extensify.png",
  },
  {
    name: "CSBS Platform",
    stack: "Next.js, Firebase",
    summary: "AI-powered learning / quizzes / flashcards",
    link: "https://csbs-test.vercel.app",
    image: "/csbs.png",
  },
  {
    name: "B-Pulse",
    stack: "Flask, AI",
    summary: "Urban analytics with maps & sentiment heatmaps",
    link: "https://b-pulse.onrender.com",
    image: "/B-pulse.png",
  },
  {
    name: "ScanSphere",
    stack: "Flask, Docker, AI",
    summary: "AI-powered MRI analysis using ResNet, Grad-CAM; report generation",
    link: "#",
    image: "/scansphere.png",
  },
  {
    name: "ScrapEase",
    stack: "MERN, Python",
    summary: "Automated web scraping + monitoring dashboard",
    link: "#",
    image: "/scrapeease.png",
  },
]

export function TechnologySection() {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4 font-sans">Projects</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Selected work across AI and full-stack development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <Card key={i} className="glow-border slide-up" style={{ animationDelay: `${i * 0.08}s` }}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl font-bold">{p.name}</CardTitle>
                  <Badge variant="secondary" className="bg-accent text-accent-foreground">
                    {p.stack}
                  </Badge>
                </div>
                <CardDescription className="text-muted-foreground mt-2">{p.summary}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-video w-full rounded-md overflow-hidden border border-border bg-muted/30">
                  <img
                    src={p.image}
                    alt={`${p.name} preview`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  <div className="w-full h-full hidden items-center justify-center text-muted-foreground text-sm bg-muted/30">
                    Preview Coming Soon
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-md bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 text-sm"
                >
                  View
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
