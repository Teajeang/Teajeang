"use client"

import { motion } from "motion/react"
import { ArrowRight, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-bg px-6 py-24 md:py-32 lg:py-40">
      {/* Background image with overlay */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="h-full w-full object-cover opacity-20"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-hero-bg/70" />

      {/* Subtle geometric grid pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="mb-6 inline-block rounded-full border border-hero-foreground/20 bg-hero-foreground/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-hero-foreground">
            Smart Architecture Partner
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="text-balance text-3xl font-bold leading-tight tracking-tight text-hero-foreground md:text-4xl lg:text-5xl"
        >
          {"14년 현장 전문가의 업력이"}
          <br />
          <span className="text-accent">{"AI의 효율을 만나다"}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-hero-muted md:text-lg"
        >
          {"현장 설계 13년, 시공 실무를 겸비한 스마트 건축 파트너 eAN입니다. 복잡한 인허가부터 정밀한 BIM 설계까지, 당신의 시간을 아껴드리는 최적의 솔루션을 제공합니다."}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button size="lg" className="gap-2" asChild>
            <a href="#contact">
              {"상담 신청하기"}
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="gap-2 border-hero-foreground/20 bg-transparent text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground"
            asChild
          >
            <a href="#blog">
              <BookOpen className="h-4 w-4" />
              {"블로그 보기"}
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
