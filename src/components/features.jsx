import { CheckCircle2, Clock, Shield, Users } from "lucide-react"

const features = [
  {
    icon: Clock,
    title: "Quick Approval",
    description: "Get approved in as little as 24 hours with our streamlined process.",
  },
  {
    icon: Shield,
    title: "Secure & Safe",
    description: "Your data is protected with bank-level security and encryption.",
  },
  {
    icon: CheckCircle2,
    title: "Flexible Terms",
    description: "Choose repayment plans that fit your budget and lifestyle.",
  },
  {
    icon: Users,
    title: "Expert Support",
    description: "Dedicated loan advisors to guide you through every step.",
  },
]

export function Features() {
  return (
    <section className="py-20 sm:py-28 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold text-foreground mb-6 text-balance">
            Why Choose Rain Financial?
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
            Experience the difference with our customer-first approach
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="text-center p-8 rounded-2xl hover:bg-muted/50 transition-all duration-300 group"
              >
                <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-accent/10 mb-6 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                  <Icon className="h-9 w-9 text-accent" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-3 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
