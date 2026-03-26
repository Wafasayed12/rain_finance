import { Award, Target, Heart } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 lg:py-32 bg-muted/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold text-foreground text-balance leading-tight">
              About Rain Financial Services
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed font-light">
              With over 15 years of experience in the financial services industry, Rain Financial has helped thousands
              of individuals and businesses achieve their financial goals.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed font-light">
              Our commitment to transparency, competitive rates, and exceptional customer service has made us a trusted
              name in lending solutions across the nation.
            </p>

            <div className="grid sm:grid-cols-3 gap-8 pt-6">
              <div className="text-center sm:text-left">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 mb-4">
                  <Award className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-3xl font-serif font-bold text-foreground mb-2">15+</h3>
                <p className="text-sm text-muted-foreground font-medium">Years Experience</p>
              </div>
              <div className="text-center sm:text-left">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 mb-4">
                  <Target className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-3xl font-serif font-bold text-foreground mb-2">5000+</h3>
                <p className="text-sm text-muted-foreground font-medium">Loans Approved</p>
              </div>
              <div className="text-center sm:text-left">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 mb-4">
                  <Heart className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-3xl font-serif font-bold text-foreground mb-2">98%</h3>
                <p className="text-sm text-muted-foreground font-medium">Client Satisfaction</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-accent/20 via-primary/10 to-accent-light/30 p-12 flex items-center justify-center shadow-xl border border-accent/20">
              <div className="text-center space-y-6">
                <h3 className="text-3xl sm:text-4xl font-serif font-semibold text-foreground text-balance leading-tight">
                  Your Financial Success is Our Mission
                </h3>
                <p className="text-lg text-muted-foreground font-light leading-relaxed">
                  We believe in building lasting relationships based on trust and mutual growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
