"use client"

import { motion } from "motion/react"
import { Calendar, Clock, Target, Zap } from "lucide-react"

const stats = [
  {
    icon: Clock,
    value: "14+",
    label: "Years Experience",
    description: "현장 설계 및 시공 경력",
  },
  {
    icon: Calendar,
    value: "2025.10",
    label: "Firm Opened",
    description: "eAN Architecture 설립",
  },
  {
    icon: Target,
    value: "100%",
    label: "Build-focused",
    description: "시공 가능한 실무 설계",
  },
  {
    icon: Zap,
    value: "AI",
    label: "Driven Efficiency",
    description: "AI 기반 업무 효율화",
  },
]

export function Stats() {
  return (
    <section className="border-b border-border bg-card px-6 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col items-center rounded-xl border border-border bg-background p-6 text-center transition-colors hover:border-primary/30 hover:bg-secondary/50"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                <stat.icon className="h-6 w-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                {stat.value}
              </span>
              <span className="mt-1 text-sm font-semibold text-foreground">
                {stat.label}
              </span>
              <span className="mt-1 text-xs text-muted-foreground">
                {stat.description}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
