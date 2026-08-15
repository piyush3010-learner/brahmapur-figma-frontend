import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import {
  Heart,
  Download,
  Share2,
  Play,
  Grid,
  List,
  Map,
  CalendarClock,
  ShieldCheck,
  Banknote,
  QrCode,
} from "lucide-react"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

function Button({ children, variant = "primary", className, ...props }: any) {
  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
    ghost: "hover:bg-muted text-foreground",
    outline: "border border-primary/30 text-primary hover:bg-primary/10",
  }

  return (
    <button
      className={cn(
        "px-6 py-3 rounded-md font-medium tracking-wide transition-all duration-300 flex items-center justify-center gap-2 text-sm",
        variants[(variant as keyof typeof variants)],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

function PageWrapper({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode
  title: string
  subtitle?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="pt-32 px-6 md:px-12 max-w-7xl mx-auto min-h-screen pb-24"
    >
      <div className="mb-16 text-center max-w-2xl mx-auto">
        {subtitle && (
          <p className="text-primary text-xs font-bold uppercase tracking-widest mb-4">
            {subtitle}
          </p>
        )}
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-tight">
          {title}
        </h1>
        <div className="w-16 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
      </div>
      {children}
    </motion.div>
  )
}

// ----------------------------------------------------------------------
// FEATURE PAGES
// ----------------------------------------------------------------------

export function DonationPage() {
  return (
    <PageWrapper title="Official Donation Portal" subtitle="सहयोग">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <h3 className="font-serif text-2xl mb-4">Support the Mandal</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Your contributions help us sustain the grandeur of the Navratri
              Mahotsav and our year-round social initiatives. Every donation is
              highly appreciated and officially recorded.
            </p>
          </div>

          <div className="bg-secondary/10 border border-secondary/20 p-6 rounded-2xl">
            <div className="flex items-start gap-4">
              <ShieldCheck className="text-secondary shrink-0" size={24} />
              <div>
                <h4 className="font-medium text-secondary-foreground mb-2">
                  Safety Notice
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Only use the official banking details provided on this page.
                  The Mandal will never ask for donations via unofficial
                  WhatsApp numbers or personal accounts.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-elevated relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
          <div className="relative z-10 w-full">
            <div className="w-48 h-48 bg-muted rounded-xl mx-auto mb-8 border border-border flex items-center justify-center">
              <QrCode size={48} className="text-muted-foreground/30" />
              <span className="absolute text-xs font-bold uppercase tracking-widest text-muted-foreground bg-card/80 px-2 py-1 rounded">
                Pending Official QR
              </span>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center py-3 border-b border-border/50 text-sm">
                <span className="text-muted-foreground">Bank Name</span>
                <span className="font-medium">Pending Data</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-border/50 text-sm">
                <span className="text-muted-foreground">Account Number</span>
                <span className="font-mono tracking-wider">---- ---- ----</span>
              </div>
              <div className="flex justify-between items-center py-3 text-sm">
                <span className="text-muted-foreground">IFSC Code</span>
                <span className="font-mono tracking-wider">-------</span>
              </div>
            </div>

            <Button className="w-full">
              <Banknote size={16} /> Request Receipt
            </Button>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}

export function ArchiveLanding() {
  const years = [2025, 2024, 2023, 2022, 2021]

  return (
    <PageWrapper title="Digital Museum" subtitle="इतिहास">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2 relative h-64 md:h-96 rounded-2xl overflow-hidden group cursor-pointer mb-6">
            <div className="absolute inset-0 bg-background/20 mix-blend-overlay z-10" />
            <img
              src="https://images.unsplash.com/photo-1514222134-b57cbb8ce073?q=80&w=1600&auto=format&fit=crop"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100"
              alt="Archive Hero"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-20" />
            <div className="absolute bottom-8 left-8 right-8 z-30 flex justify-between items-end">
              <div>
                <div className="text-primary font-bold text-xs uppercase tracking-widest mb-2">
                  Featured Collection
                </div>
                <h3 className="font-serif text-3xl md:text-5xl">
                  The Golden Jubilee
                </h3>
              </div>
              <Button
                variant="outline"
                className="backdrop-blur-md bg-black/20"
              >
                Explore 1974
              </Button>
            </div>
          </div>

          {years.map((year) => (
            <div
              key={year}
              className="bg-card border border-border p-8 rounded-2xl hover:border-primary/40 transition-colors group cursor-pointer flex justify-between items-center"
            >
              <div>
                <h4 className="font-serif text-4xl text-foreground group-hover:text-primary transition-colors">
                  {year}
                </h4>
                <div className="flex gap-3 mt-4 text-xs text-muted-foreground font-medium uppercase tracking-widest">
                  <span>12 Events</span> • <span>142 Photos</span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-full border border-border group-hover:border-primary flex items-center justify-center transition-colors">
                <Play
                  size={16}
                  className="text-muted-foreground group-hover:text-primary translate-x-0.5"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  )
}

export function NavratriLanding() {
  return (
    <PageWrapper title="Navratri Mahotsav" subtitle="उत्सव">
      <div className="max-w-6xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden mb-16 shadow-cinematic border border-border">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
          <img
            src="https://images.unsplash.com/photo-1599813296818-18e388147dff?q=80&w=1600&auto=format&fit=crop"
            className="w-full h-[60vh] object-cover mix-blend-luminosity opacity-40"
            alt="Navratri"
          />

          <div className="absolute inset-y-0 left-0 w-full md:w-1/2 p-8 md:p-16 z-20 flex flex-col justify-center">
            <span className="px-3 py-1 rounded-full border border-primary text-primary text-xs font-bold uppercase tracking-widest inline-flex items-center w-fit mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse mr-2" />{" "}
              Live Planning
            </span>
            <h2 className="font-serif text-4xl md:text-6xl mb-6 leading-tight">
              Celebrating the Divine Mother
            </h2>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-8 max-w-md">
              Experience the grandeur of Navratri with nine days of devotion,
              cultural programs, and community harmony at Brahmapur Cha
              Chintamani.
            </p>
            <div className="flex gap-4">
              <Button>Event Schedule</Button>
              <Button variant="outline">Live Darshan</Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card border border-accent/20 p-8 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <CalendarClock size={64} className="text-accent" />
            </div>
            <h3 className="font-serif text-2xl mb-2 text-accent">
              Daily Aarti
            </h3>
            <p className="text-muted-foreground text-sm">
              Join us every evening for the grand Aarti ceremony.
            </p>
          </div>

          <div className="bg-card border border-primary/20 p-8 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Heart size={64} className="text-primary" />
            </div>
            <h3 className="font-serif text-2xl mb-2 text-primary">
              Seva Registration
            </h3>
            <p className="text-muted-foreground text-sm">
              Volunteer opportunities for the upcoming festival.
            </p>
          </div>

          <div className="bg-card border border-border p-8 rounded-2xl relative overflow-hidden group opacity-50">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <Map size={64} />
            </div>
            <h3 className="font-serif text-2xl mb-2 text-foreground/50">
              Visarjan Route
            </h3>
            <p className="text-muted-foreground text-sm">
              Route map pending official confirmation.
            </p>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
