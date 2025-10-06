import { Linkedin, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-black border-t border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <h2 className="font-orbitron text-2xl font-bold text-foreground mb-4">
              Atharva <span className="text-primary">Sarwade</span>
            </h2>
            <p className="font-sans text-muted-foreground mb-6 max-w-md">Built by Atharva Sarwade — Code • AI • Web</p>
            <div className="flex space-x-4">
              <a
                href="https://www.linkedin.com/in/atharva-sarwade"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:atharvasarwade0@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h3 className="font-orbitron text-foreground font-semibold mb-4">Navigate</h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="font-sans text-muted-foreground hover:text-primary transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#projects" className="font-sans text-muted-foreground hover:text-primary transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#skills" className="font-sans text-muted-foreground hover:text-primary transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#contact" className="font-sans text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-orbitron text-foreground font-semibold mb-4">Links</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-muted-foreground hover:text-primary transition-colors"
                >
                  Resume
                </a>
              </li>
              <li>
                <a
                  href="mailto:atharvasarwade0@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-muted-foreground hover:text-primary transition-colors"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/atharva-sarwade"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-muted-foreground hover:text-primary transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-primary/20">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="font-sans text-muted-foreground text-sm">© {new Date().getFullYear()} Atharva Sarwade.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#about" className="font-sans text-muted-foreground hover:text-primary text-sm transition-colors">
                About
              </a>
              <a
                href="#projects"
                className="font-sans text-muted-foreground hover:text-primary text-sm transition-colors"
              >
                Projects
              </a>
              <a
                href="#contact"
                className="font-sans text-muted-foreground hover:text-primary text-sm transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
