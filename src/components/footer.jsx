import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-background py-16 sm:py-20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-background/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center">
                <span className="text-primary font-serif font-bold text-xl">R</span>
              </div>
              <span className="text-2xl font-serif font-semibold">Rain Financial</span>
            </div>
            <p className="text-base text-background/80 leading-relaxed mb-6">
              Your trusted partner for all your financial needs. Building dreams, one loan at a time.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="h-11 w-11 rounded-full bg-background/10 hover:bg-accent hover:scale-110 flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="h-11 w-11 rounded-full bg-background/10 hover:bg-accent hover:scale-110 flex items-center justify-center transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="h-11 w-11 rounded-full bg-background/10 hover:bg-accent hover:scale-110 flex items-center justify-center transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="h-11 w-11 rounded-full bg-background/10 hover:bg-accent hover:scale-110 flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-serif font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3 text-base">
              <li>
                <a href="#home" className="text-background/80 hover:text-accent transition-colors duration-200">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-background/80 hover:text-accent transition-colors duration-200">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="text-background/80 hover:text-accent transition-colors duration-200">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-background/80 hover:text-accent transition-colors duration-200">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-serif font-semibold mb-6">Our Services</h3>
            <ul className="space-y-3 text-base">
              <li className="text-background/80">Home Loans</li>
              <li className="text-background/80">Auto Loans</li>
              <li className="text-background/80">Personal Loans</li>
              <li className="text-background/80">Education Loans</li>
              <li className="text-background/80">Business Loans</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-serif font-semibold mb-6">Contact Info</h3>
            <ul className="space-y-4 text-base">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                <span className="text-background/80">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                <span className="text-background/80">info@rainfinancial.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                <span className="text-background/80">
                  123 Financial District
                  <br />
                  New York, NY 10004
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-background/70">
            <p>&copy; {new Date().getFullYear()} Rain Financial Services. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-accent transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-accent transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="hover:text-accent transition-colors duration-200">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
