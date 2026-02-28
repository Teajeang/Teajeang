import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { Services } from "@/components/services"
import { Timeline } from "@/components/timeline"
import { ContactForm } from "@/components/contact-form"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <Hero />
        <section id="about">
          <Stats />
        </section>
        <Services />
        <Timeline />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
