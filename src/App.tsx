import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import {
  Home,
  Camera,
  Calendar,
  Image as ImageIcon,
  Menu,
  MapPin,
  Clock,
  ChevronRight,
  X,
  Play,
  Share2,
} from "lucide-react"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

import {
  CommitteePage,
  CeremoniesPage,
  SafetyPage,
  PrivacyPage,
  TermsPage,
  AccessibilityPage,
  Error404,
  Error403,
  MaintenancePage,
  SearchEmptyState,
  TrustCluster,
  Footer,
} from "./pages"

import { AdminLogin, AdminDashboard, AdminEvents, AdminLayout } from "./admin"

import { DonationPage, ArchiveLanding, NavratriLanding } from "./features"

import {
  DarshanPage,
  LivePage,
  GalleryPage,
  EventsPage,
  MurtiPage,
  ContactPage,
  StoryPage,
} from "./ui-pages"

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ----------------------------------------------------------------------
// COMPONENTS
// ----------------------------------------------------------------------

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

// ----------------------------------------------------------------------
// LAYOUT & NAVIGATION
// ----------------------------------------------------------------------

function Navbar() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const links = [
    { name: "Home", path: "/", icon: Home },
    { name: "Darshan", path: "/darshan", icon: Camera },
    { name: "Events", path: "/events", icon: Calendar },
    { name: "Gallery", path: "/gallery", icon: ImageIcon },
  ]

  return (
    <>
      {/* Desktop Header */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 hidden md:flex items-center justify-between px-8 py-4",
          scrolled ? "glass-panel py-3" : "bg-transparent",
        )}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
            <span className="font-serif text-primary font-bold text-xl">B</span>
          </div>
          <div>
            <h1 className="font-serif text-lg leading-tight tracking-wide text-foreground">
              Brahmapur Cha
            </h1>
            <p className="text-[10px] text-primary uppercase tracking-widest font-medium">
              Chintamani
            </p>
          </div>
        </div>

        <nav className="flex items-center gap-8">
          {links.map((link) => {
            const isActive = location.pathname === link.path
            return (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium tracking-wide transition-colors relative py-2",
                  isActive
                    ? "text-primary"
                    : "text-foreground/70 hover:text-foreground",
                )}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
                  />
                )}
              </Link>
            )
          })}
          <Button variant="outline" className="py-2 px-4 rounded-full text-xs">
            Donate
          </Button>
        </nav>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass-panel pb-safe border-t border-border">
        <div className="flex items-center justify-around py-3">
          {[...links, { name: "More", path: "/more", icon: Menu }].map(
            (link) => {
              const isActive = location.pathname === link.path
              const Icon = link.icon
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "flex flex-col items-center gap-1 transition-colors",
                    isActive
                      ? "text-primary"
                      : "text-foreground/50 hover:text-foreground/80",
                  )}
                >
                  <Icon
                    size={20}
                    className={cn(
                      isActive && "drop-shadow-[0_0_8px_rgba(197,160,89,0.5)]",
                    )}
                  />
                  <span className="text-[10px] font-medium">{link.name}</span>
                </Link>
              )
            },
          )}
        </div>
      </nav>
    </>
  )
}

// ----------------------------------------------------------------------
// PAGES
// ----------------------------------------------------------------------

function Hero() {
  return (
    <section className="relative h-[100dvh] w-full overflow-hidden flex items-center justify-center pt-20">
      {/* Layer 1: Atmospheric Background */}
      <div className="absolute inset-0 bg-background">
        <div className="absolute inset-0 opacity-40 mix-blend-screen bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
      </div>

      {/* Layer 2: Architectural Texture */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1623862145391-7290f64cce51?q=80&w=2000&auto=format&fit=crop)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          mixBlendMode: "luminosity",
        }}
      />

      {/* Layer 3: Light/Radiance Layer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,_rgba(197,160,89,0.15)_0%,_transparent_60%)]"
      />

      {/* Layer 4: Bappa Visual (Placeholder using a generic idol or majestic figure representation) */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="absolute inset-0 flex items-end justify-center pb-0"
      >
        <div className="relative w-full max-w-4xl aspect-square opacity-90 mix-blend-lighten filter brightness-110 contrast-125">
          <img
            src="https://images.unsplash.com/photo-1599813296818-18e388147dff?q=80&w=1200&auto=format&fit=crop"
            alt="Majestic representation"
            className="w-full h-full object-contain object-bottom drop-shadow-cinematic mask-image-gradient"
            style={{
              WebkitMaskImage:
                "linear-gradient(to top, transparent, black 20%)",
            }}
          />
        </div>
      </motion.div>

      {/* Layer 5: Typography + CTA Foreground */}
      <div className="relative z-10 text-center flex flex-col items-center px-4 max-w-3xl mt-[-10vh]">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-black/40 backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-medium text-primary uppercase tracking-widest">
            Navratri Mahotsav 2026
          </span>
        </motion.div>

        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-6 text-glow"
        >
          Brahmapur Cha <br />
          <span className="text-primary italic">Chintamani</span>
        </motion.h1>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Button
            variant="primary"
            className="h-14 px-8 text-base shadow-cinematic"
          >
            <Camera size={18} />
            Live Darshan
          </Button>
          <Button
            variant="outline"
            className="h-14 px-8 text-base bg-black/20 backdrop-blur-md"
          >
            Explore Schedule
          </Button>
        </motion.div>
      </div>

      {/* Bottom Gradient for smooth transition */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  )
}

function LiveDashboard() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-20">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="font-serif text-3xl md:text-4xl text-primary mb-2">
            आज ब्रह्मपुर में
          </h2>
          <p className="text-muted-foreground uppercase tracking-wider text-sm font-medium">
            Live Dashboard
          </p>
        </div>

        <div className="flex items-center gap-3 bg-card px-4 py-2 rounded-full border border-border">
          <Clock size={16} className="text-primary" />
          <span className="text-sm font-mono tracking-wider">
            {new Date().toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Live Card */}
        <div className="md:col-span-2 group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors duration-500">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="p-8 h-full flex flex-col justify-between relative z-10">
            <div className="flex justify-between items-start mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(139,30,30,0.5)]">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                Live Now
              </div>
              <Button
                variant="ghost"
                className="w-10 h-10 rounded-full p-0 bg-white/5 hover:bg-white/10 text-white"
              >
                <Share2 size={16} />
              </Button>
            </div>

            <div>
              <h3 className="font-serif text-3xl md:text-4xl mb-4 leading-tight">
                Maha Aarti & Deepotsav
              </h3>
              <div className="flex flex-wrap items-center gap-4 text-sm text-foreground/80">
                <span className="flex items-center gap-1.5">
                  <MapPin size={16} className="text-primary" /> Main Temple
                  Courtyard
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={16} className="text-primary" /> 19:00 - 20:30 IST
                </span>
              </div>
            </div>
          </div>

          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/80 to-card/20 z-10" />
            <img
              src="https://images.unsplash.com/photo-1605300898553-61cefc4828b2?q=80&w=1000&auto=format&fit=crop"
              alt="Aarti"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000"
            />
          </div>
        </div>

        {/* Upcoming Cards */}
        <div className="flex flex-col gap-6">
          <div className="bg-card border border-border p-6 rounded-2xl flex-1 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold text-primary uppercase tracking-widest mb-3">
                Upcoming
              </div>
              <h4 className="font-serif text-xl mb-2">Bhajan Sandhya</h4>
              <p className="text-sm text-muted-foreground line-clamp-2">
                An evening of devotional music featuring classical vocalists.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between text-sm">
              <span className="flex items-center gap-1 text-foreground/70">
                <Clock size={14} /> Starts in 2h
              </span>
              <Button
                variant="ghost"
                className="h-8 px-3 text-xs border border-border"
              >
                Notify Me
              </Button>
            </div>
          </div>

          <div className="bg-muted/50 border border-border p-6 rounded-2xl flex-1 flex flex-col justify-between opacity-80">
            <div>
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3 flex items-center gap-2">
                Completed{" "}
                <div className="w-3 h-3 rounded-full bg-border flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-foreground/30 rounded-full" />
                </div>
              </div>
              <h4 className="font-serif text-xl mb-2 text-foreground/70">
                Morning Abhishekam
              </h4>
            </div>
            <div className="mt-6">
              <Button
                variant="ghost"
                className="h-8 px-0 text-primary text-xs hover:bg-transparent hover:text-primary/80"
              >
                View Gallery →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CountdownInstrument() {
  const [timeLeft, setTimeLeft] = useState({
    days: 12,
    hours: 8,
    minutes: 45,
    seconds: 30,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev
        if (seconds > 0) seconds--
        else {
          seconds = 59
          if (minutes > 0) minutes--
          else {
            minutes = 59
            if (hours > 0) hours--
            else {
              hours = 23
              if (days > 0) days--
            }
          }
        }
        return { days, hours, minutes, seconds }
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const Box = ({ label, value }: { label: string value: number }) => (
    <div className="flex flex-col items-center">
      <div className="relative bg-card/80 backdrop-blur-sm border border-border rounded-xl w-16 md:w-24 h-20 md:h-28 flex items-center justify-center mb-3 shadow-soft overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-50" />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

        {/* Subtle Inner Depth */}
        <div className="absolute inset-x-0 top-1/2 h-[1px] bg-black/40 shadow-[0_1px_0_rgba(255,255,255,0.05)]" />

        <span className="font-mono text-3xl md:text-5xl font-light tracking-tighter text-foreground group-hover:text-primary transition-colors duration-300">
          {value.toString().padStart(2, "0")}
        </span>
      </div>
      <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
        {label}
      </span>
    </div>
  )

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <div className="w-[800px] h-[800px] rounded-full border-[1px] border-primary" />
        <div className="absolute w-[600px] h-[600px] rounded-full border-[1px] border-primary" />
        <div className="absolute w-[400px] h-[400px] rounded-full border-[1px] border-primary" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <h2 className="font-serif text-2xl md:text-3xl mb-12 text-primary">
          Awaiting the Divine Arrival
        </h2>
        <div className="flex justify-center gap-4 md:gap-8">
          <Box label="Days" value={timeLeft.days} />
          <Box label="Hours" value={timeLeft.hours} />
          <Box label="Minutes" value={timeLeft.minutes} />
          <Box label="Seconds" value={timeLeft.seconds} />
        </div>
      </div>
    </section>
  )
}

// ----------------------------------------------------------------------
// MAIN APP COMPONENT
// ----------------------------------------------------------------------

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary font-sans pb-20 md:pb-0">
        <Navbar />

        <main>
          <Routes>
            <Route
              path="/"
              element={
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                >
                  <Hero />
                  <LiveDashboard />
                  <CountdownInstrument />

                  {/* Visual Break / Story Section Placeholder */}
                  <section className="h-[60vh] relative flex items-center justify-center my-24 overflow-hidden">
                    <div className="absolute inset-0">
                      <img
                        src="https://images.unsplash.com/photo-1514222134-b57cbb8ce073?q=80&w=2000&auto=format&fit=crop"
                        className="w-full h-full object-cover opacity-20"
                        alt="Festival Texture"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
                    </div>
                    <div className="relative z-10 text-center max-w-2xl px-6">
                      <p className="font-serif text-2xl md:text-4xl leading-relaxed text-foreground/90 italic">
                        "A legacy of devotion, crafted over decades, glowing
                        with the faith of thousands."
                      </p>
                      <div className="mt-8 w-px h-16 bg-gradient-to-b from-primary to-transparent mx-auto" />
                    </div>
                  </section>
                </motion.div>
              }
            />
            <Route path="/darshan" element={<DarshanPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />

            <Route path="/live" element={<LivePage />} />
            <Route path="/murti" element={<MurtiPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/story" element={<StoryPage />} />

            {/* New Added Routes */}
            <Route path="/committee" element={<CommitteePage />} />
            <Route path="/ceremonies" element={<CeremoniesPage />} />
            <Route path="/safety" element={<SafetyPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/accessibility" element={<AccessibilityPage />} />
            <Route path="/403" element={<Error403 />} />
            <Route path="/maintenance" element={<MaintenancePage />} />
            <Route path="/search" element={<SearchEmptyState />} />
            <Route path="/discover" element={<SearchEmptyState />} />

            {/* Feature Routes */}
            <Route path="/donation" element={<DonationPage />} />
            <Route path="/archive" element={<ArchiveLanding />} />
            <Route path="/navratri" element={<NavratriLanding />} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/events" element={<AdminEvents />} />

            <Route path="*" element={<Error404 />} />
          </Routes>
        </main>

        <TrustCluster />
        <Footer />
      </div>
    </BrowserRouter>
  )
}
