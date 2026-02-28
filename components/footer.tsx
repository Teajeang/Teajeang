import { Building2, ExternalLink } from "lucide-react"

const blogLinks = [
  { label: "Naver Blog", href: "#" },
  { label: "Tistory", href: "#" },
  { label: "Threads", href: "#" },
]

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Career", href: "#career" },
  { label: "Contact", href: "#contact" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-hero-bg px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Building2 className="h-6 w-6 text-hero-foreground" />
              <span className="text-base font-bold text-hero-foreground">
                eAN Architecture
              </span>
            </div>
            <p className="text-sm leading-relaxed text-hero-muted">
              {"14년 현장 전문가의 업력과 AI의 효율을 결합한 스마트 건축 파트너."}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-hero-foreground">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2" aria-label="Footer navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-hero-muted transition-colors hover:text-hero-foreground"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Blog / Social */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-hero-foreground">Blog</h4>
            <nav className="flex flex-col gap-2" aria-label="Blog links">
              {blogLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="inline-flex items-center gap-1.5 text-sm text-hero-muted transition-colors hover:text-hero-foreground"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-10 border-t border-hero-foreground/10 pt-6">
          <p className="text-center text-xs text-hero-muted">
            {"© 2025 eAN Architecture. All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  )
}
