"use client"

import { motion } from "motion/react"
import { Briefcase, Rocket } from "lucide-react"

const milestones = [
  {
    period: "2011 - 2024",
    title: "건설 현장 설계 & BIM 관리",
    description:
      "대형 건설사에서 현장 설계 및 BIM 매니지먼트를 담당. 13년 이상의 실무 경험을 축적하며, 다양한 프로젝트에서 설계와 시공의 간극을 줄이는 역할을 수행했습니다.",
    icon: Briefcase,
    active: false,
  },
  {
    period: "2025.10",
    title: "eAN Architecture 설립",
    description:
      "축적된 현장 경험과 AI 기술을 결합하여 eAN Architecture를 설립. 인허가, 실무 설계, BIM & AI 컨설팅을 아우르는 원스톱 건축 서비스를 시작했습니다.",
    icon: Rocket,
    active: true,
  },
]

export function Timeline() {
  return (
    <section id="career" className="bg-secondary/30 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Career
          </span>
          <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {"Professional Timeline"}
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 h-full w-px bg-border md:left-1/2 md:-translate-x-px" />

          <div className="flex flex-col gap-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.period}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative flex gap-6 md:gap-0"
              >
                {/* Icon circle */}
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center md:absolute md:left-1/2 md:-translate-x-1/2">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full border-2 ${
                      milestone.active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-muted-foreground"
                    }`}
                  >
                    <milestone.icon className="h-5 w-5" />
                  </div>
                </div>

                {/* Content card */}
                <div
                  className={`flex-1 rounded-xl border border-border bg-card p-6 ${
                    index % 2 === 0
                      ? "md:mr-[calc(50%+2rem)] md:text-right"
                      : "md:ml-[calc(50%+2rem)]"
                  }`}
                >
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                      milestone.active
                        ? "bg-primary/10 text-primary"
                        : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {milestone.period}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-card-foreground">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {milestone.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
