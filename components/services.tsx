"use client"

import { motion } from "motion/react"
import { FileCheck, Ruler, MonitorCog, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    icon: FileCheck,
    title: "스마트 인허가",
    description:
      "에어비앤비 용도변경, 불법건축물 양성화 등 까다로운 행정 업무 전문. 복잡한 인허가 절차를 효율적으로 해결합니다.",
    tags: ["용도변경", "불법건축물", "행정대행"],
  },
  {
    icon: Ruler,
    title: "실무 중심 설계",
    description:
      "13년 현장 설계 노하우를 녹인 '시공 가능한' 정밀 도면 제공. 현장과 괴리 없는 실무 중심의 설계를 약속합니다.",
    tags: ["현장설계", "정밀도면", "시공연계"],
  },
  {
    icon: MonitorCog,
    title: "BIM & AI Consulting",
    description:
      "Revit 기반의 정밀 시각화 및 최신 AI 도구를 활용한 프로젝트 관리 효율화. 미래 지향적 건축 솔루션을 제공합니다.",
    tags: ["Revit", "BIM", "AI 자동화"],
  },
]

export function Services() {
  return (
    <section id="services" className="bg-background px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Services
          </span>
          <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {"전문 서비스"}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-pretty text-muted-foreground">
            {"현장 경험과 기술을 결합하여, 고객에게 최적의 건축 솔루션을 제공합니다."}
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group h-full border-border bg-card transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
                <CardHeader className="pb-4">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <service.icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg font-bold text-card-foreground">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#contact"
                    className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-accent"
                  >
                    {"자세히 보기"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
