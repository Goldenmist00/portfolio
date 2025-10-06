import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const features = [
  {
    title: "Core Stack",
    description: "MERN Stack (MongoDB, Express, React, Node.js), Next.js, Flask",
    icon: "🧩",
    badge: "Full-Stack",
  },
  {
    title: "Languages",
    description: "C, Python (intermediate), JavaScript (intermediate), SQL, HTML5, CSS3",
    icon: "⌨️",
    badge: "Coding",
  },
  {
    title: "Databases",
    description: "MongoDB, MySQL, Firebase Realtime Database, PostgreSQL (basic)",
    icon: "🗄️",
    badge: "Storage",
  },
  {
    title: "Frameworks / Tools",
    description: "Node.js, Express.js, Flask, Docker, REST APIs, ONNX Runtime, Tailwind CSS, Bootstrap",
    icon: "🧰",
    badge: "Tooling",
  },
  {
    title: "Libraries / ML",
    description: "ResNet, Grad-CAM, Scikit-learn, Pandas, NumPy, LLaMA AI, BeautifulSoup, Requests, Selenium",
    icon: "🧠",
    badge: "AI/ML",
  },
  {
    title: "Tools / Productivity",
    description: "Cursor, Notion, VS Code, Jupyter Notebook, Postman, n8n (workflow automation)",
    icon: "⚙️",
    badge: "Workflow",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4 font-sans">Skills & Tools</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A concise snapshot of the technologies I use to build reliable, intelligent products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="glow-border hover:shadow-lg transition-all duration-300 slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-3xl">{feature.icon}</span>
                  <Badge variant="secondary" className="bg-accent text-accent-foreground">
                    {feature.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold text-card-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}