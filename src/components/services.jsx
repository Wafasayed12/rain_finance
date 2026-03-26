import { CreditCard, Home, Car, GraduationCap, Briefcase, TrendingUp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"

const services = [
  {
    icon: Home,
    title: "Home Loans",
    description: "Competitive rates for your dream home with flexible repayment options.",
  },
  {
    icon: Car,
    title: "Auto Loans",
    description: "Drive your dream car today with our quick and easy auto financing.",
  },
  {
    icon: CreditCard,
    title: "Personal Loans",
    description: "Unsecured loans for any personal need with minimal documentation.",
  },
  {
    icon: GraduationCap,
    title: "Education Loans",
    description: "Invest in your future with our comprehensive education financing.",
  },
  {
    icon: Briefcase,
    title: "Business Loans",
    description: "Fuel your business growth with tailored financing solutions.",
  },
  {
    icon: TrendingUp,
    title: "Investment Loans",
    description: "Leverage opportunities with our strategic investment financing.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 lg:py-32 bg-muted/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold text-foreground mb-6 text-balance">
            Our Loan Services
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
            Comprehensive financial solutions tailored to meet your unique needs
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="border-border bg-card hover:border-accent/50 transition-all duration-300 hover:shadow-xl group hover:-translate-y-1"
              >
                <CardHeader className="pb-4">
                  <div className="h-14 w-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                    <Icon className="h-7 w-7 text-accent" />
                  </div>
                  <CardTitle className="text-2xl font-serif">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground leading-relaxed text-base">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
