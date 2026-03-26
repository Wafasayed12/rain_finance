"use client"

import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "./ui/button"

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 sm:py-28 lg:py-36 overflow-hidden"
    >
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent/15 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8 lg:space-y-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Trusted by 5,000+ clients nationwide</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-semibold text-foreground leading-[1.1] text-balance">
              Your Trusted Partner in <span className="text-primary italic">Financial Solutions</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl font-light">
              Get the financial support you need with our flexible loan options. Quick approval, competitive rates, and
              personalized service to help you achieve your goals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                onClick={scrollToContact}
                className="bg-primary hover:bg-primary/90 text-primary-foreground group px-8 py-6 text-base rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Apply for a Loan
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  const element = document.getElementById("services")
                  if (element) element.scrollIntoView({ behavior: "smooth" })
                }}
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-6 text-base rounded-full transition-all duration-300"
              >
                Explore Services
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-primary/10">
              <img
                src="/professional-financial-consultation-meeting.jpg"
                alt="Professional financial consultation"
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -left-6 bg-card p-6 sm:p-8 rounded-2xl shadow-2xl border border-primary/20 hidden sm:block">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-3xl font-serif font-bold text-primary">5k+</span>
                </div>
                <div>
                  <p className="text-base font-semibold text-foreground">Happy Clients</p>
                  <p className="text-sm text-muted-foreground">Trusted nationwide</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
