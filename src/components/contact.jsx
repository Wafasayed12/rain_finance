"use client"

import { useState } from "react"
import { Mail, Phone, MapPin, Send } from "lucide-react"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    loanType: "",
    amount: "",
    message: "",
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Thank you for your interest! We'll contact you soon.")
    setFormData({
      name: "",
      email: "",
      phone: "",
      loanType: "",
      amount: "",
      message: "",
    })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="py-20 sm:py-28 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold text-foreground mb-6 text-balance">
            Get in Touch
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
            Ready to take the next step? Contact us today for a free consultation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="space-y-6">
            <div className="flex items-start gap-5 p-6 rounded-2xl hover:bg-muted/50 transition-all duration-300 border border-transparent hover:border-accent/20">
              <div className="h-14 w-14 rounded-2xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Phone className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground mb-2">Phone</h3>
                <p className="text-muted-foreground text-base">+1 (555) 123-4567</p>
                <p className="text-sm text-muted-foreground mt-1">Mon-Fri 9am-6pm</p>
              </div>
            </div>

            <div className="flex items-start gap-5 p-6 rounded-2xl hover:bg-muted/50 transition-all duration-300 border border-transparent hover:border-accent/20">
              <div className="h-14 w-14 rounded-2xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Mail className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground mb-2">Email</h3>
                <p className="text-muted-foreground text-base">info@rainfinancial.com</p>
                <p className="text-sm text-muted-foreground mt-1">We'll respond within 24 hours</p>
              </div>
            </div>

            <div className="flex items-start gap-5 p-6 rounded-2xl hover:bg-muted/50 transition-all duration-300 border border-transparent hover:border-accent/20">
              <div className="h-14 w-14 rounded-2xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground mb-2">Office</h3>
                <p className="text-muted-foreground text-base">123 Financial District</p>
                <p className="text-muted-foreground text-base">New York, NY 10004</p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 bg-card p-8 sm:p-10 rounded-3xl shadow-xl border border-border"
          >
            <div className="space-y-2">
              <Label htmlFor="name" className="text-base font-medium">
                Full Name
              </Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="h-12 rounded-xl border-border focus:border-accent"
                required
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-base font-medium">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="h-12 rounded-xl border-border focus:border-accent"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-base font-medium">
                  Phone
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  className="h-12 rounded-xl border-border focus:border-accent"
                  required
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="loanType" className="text-base font-medium">
                  Loan Type
                </Label>
                <select
                  id="loanType"
                  name="loanType"
                  value={formData.loanType}
                  onChange={handleChange}
                  className="flex h-12 w-full rounded-xl border border-border bg-background px-4 py-2 text-base focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  required
                >
                  <option value="">Select loan type</option>
                  <option value="home">Home Loan</option>
                  <option value="auto">Auto Loan</option>
                  <option value="personal">Personal Loan</option>
                  <option value="education">Education Loan</option>
                  <option value="business">Business Loan</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount" className="text-base font-medium">
                  Loan Amount
                </Label>
                <Input
                  id="amount"
                  name="amount"
                  type="text"
                  value={formData.amount}
                  onChange={handleChange}
                  placeholder="$50,000"
                  className="h-12 rounded-xl border-border focus:border-accent"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-base font-medium">
                Message
              </Label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your loan requirements..."
                className="flex min-h-[140px] w-full rounded-xl border border-border bg-background px-4 py-3 text-base focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-primary hover:bg-primary-dark text-background rounded-full text-base font-medium shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Submit Application
              <Send className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
