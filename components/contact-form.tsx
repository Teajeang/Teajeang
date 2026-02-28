"use client"

import { useState } from "react"
import { motion } from "motion/react"
import { Send, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const projectTypes = [
  { value: "permit", label: "인허가 (Permit)" },
  { value: "design", label: "설계 (Design)" },
  { value: "bim", label: "BIM 컨설팅" },
  { value: "ai", label: "AI 컨설팅" },
  { value: "other", label: "기타 (Other)" },
]

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-background px-6 py-20 md:py-24">
      <div className="mx-auto max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Contact
          </span>
          <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {"상담 신청"}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-pretty text-muted-foreground">
            {"프로젝트에 대해 알려주세요. 빠르게 연락드리겠습니다."}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {submitted ? (
            <div className="flex flex-col items-center gap-4 rounded-xl border border-border bg-card p-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-card-foreground">
                {"감사합니다!"}
              </h3>
              <p className="text-sm text-muted-foreground">
                {"상담 신청이 접수되었습니다. 빠른 시일 내에 연락드리겠습니다."}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSubmitted(false)}
                className="mt-2"
              >
                {"새 상담 신청"}
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5 rounded-xl border border-border bg-card p-8"
            >
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">{"이름"}</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="홍길동"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="phone">{"연락처"}</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="010-0000-0000"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="projectType">{"프로젝트 유형"}</Label>
                <Select name="projectType" required>
                  <SelectTrigger id="projectType">
                    <SelectValue placeholder="프로젝트 유형을 선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    {projectTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="message">{"메시지"}</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="프로젝트에 대해 간단히 설명해 주세요."
                  rows={4}
                />
              </div>

              <Button type="submit" size="lg" className="mt-2 gap-2">
                <Send className="h-4 w-4" />
                {"상담 신청하기"}
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
