import { motion } from "framer-motion"
import {
  Camera,
  Calendar,
  Play,
  Video,
  Info,
  Send,
  Phone,
  MapPin,
  Mail,
  ChevronRight,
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
// 1. DARSHAN UI
// ----------------------------------------------------------------------
export function DarshanPage() {
  return (
    <PageWrapper title="Live Darshan" subtitle="दर्शन">
      <div className="max-w-5xl mx-auto relative rounded-3xl overflow-hidden border border-border shadow-cinematic bg-card">
        <div className="aspect-video relative bg-background flex flex-col items-center justify-center text-center p-8 group">
          {/* Offline Cinematic Fallback */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1599813296818-18e388147dff?q=80&w=1600&auto=format&fit=crop"
              className="w-full h-full object-cover opacity-30 mix-blend-luminosity filter blur-sm"
              alt="Darshan Background"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          </div>

          <div className="relative z-10">
            <Camera size={48} className="text-primary/50 mx-auto mb-6" />
            <h3 className="font-serif text-3xl mb-4 text-glow">
              Devotional Mode
            </h3>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
              The live stream is currently offline. Darshan will begin according
              to the official festival schedule.
            </p>

            <div className="flex justify-center gap-4">
              <Button variant="outline">View Schedule</Button>
              <Button variant="ghost">Browse Gallery</Button>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}

// ----------------------------------------------------------------------
// 2. LIVE UI
// ----------------------------------------------------------------------
export function LivePage() {
  return (
    <PageWrapper title="Live Broadcast" subtitle="थेट प्रक्षेपण">
      <div className="max-w-6xl mx-auto">
        <div className="w-full aspect-video bg-black rounded-2xl border border-border flex items-center justify-center relative overflow-hidden shadow-elevated mb-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(197,160,89,0.1)_0%,_transparent_60%)]" />
          <div className="text-center relative z-10">
            <Video
              size={48}
              className="text-muted-foreground/30 mx-auto mb-4"
            />
            <h3 className="font-serif text-2xl text-muted-foreground mb-2">
              Stream Offline
            </h3>
            <p className="text-sm text-muted-foreground/50">
              Next broadcast: Maha Aarti
            </p>
          </div>

          <div className="absolute top-6 left-6 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-white">
              Offline
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-card border border-border p-8 rounded-2xl">
            <h3 className="font-serif text-2xl mb-4">Upcoming Broadcasts</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border/50">
                <div>
                  <p className="font-medium">Maha Aarti</p>
                  <p className="text-xs text-muted-foreground">
                    Today • 19:00 IST
                  </p>
                </div>
                <Button variant="outline" className="h-8 px-4 text-xs">
                  Notify
                </Button>
              </div>
            </div>
          </div>
          <div className="bg-secondary/10 border border-secondary/20 p-8 rounded-2xl flex flex-col justify-center items-center text-center">
            <Play size={32} className="text-secondary mb-4" />
            <h4 className="font-serif text-xl text-secondary-foreground mb-2">
              Official Channel
            </h4>
            <p className="text-xs text-muted-foreground mb-6">
              Subscribe to our YouTube channel for high-quality broadcasts.
            </p>
            <Button className="w-full bg-red-600 hover:bg-red-700 text-white border-none">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}

// ----------------------------------------------------------------------
// 3. GALLERY UI
// ----------------------------------------------------------------------
export function GalleryPage() {
  const images = [
    "https://images.unsplash.com/photo-1605300898553-61cefc4828b2?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1599813296818-18e388147dff?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1623862145391-7290f64cce51?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1582560475093-ba66cef36ea6?q=80&w=800&auto=format&fit=crop",
  ]

  return (
    <PageWrapper title="Editorial Gallery" subtitle="छायाचित्र">
      <div className="max-w-7xl mx-auto">
        {/* Featured Mosaic / Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 auto-rows-[250px]">
          <div className="md:col-span-8 md:row-span-2 relative rounded-2xl overflow-hidden group">
            <img
              src={images[0]}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              alt="Gallery feature"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <h4 className="font-serif text-2xl">Maha Aarti 2025</h4>
              <p className="text-xs uppercase tracking-widest text-primary">
                Explore Album
              </p>
            </div>
          </div>
          <div className="md:col-span-4 md:row-span-1 relative rounded-2xl overflow-hidden group">
            <img
              src={images[1]}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              alt="Gallery item"
            />
          </div>
          <div className="md:col-span-4 md:row-span-1 relative rounded-2xl overflow-hidden group bg-muted flex items-center justify-center border border-border">
            <div className="text-center p-6">
              <Camera
                size={32}
                className="text-muted-foreground/50 mx-auto mb-4"
              />
              <h4 className="font-serif text-xl mb-2">Visarjan</h4>
              <p className="text-xs text-muted-foreground">Coming Soon</p>
            </div>
          </div>
          <div className="md:col-span-4 md:row-span-1 relative rounded-2xl overflow-hidden group">
            <img
              src={images[3]}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              alt="Gallery item"
            />
          </div>
          <div className="md:col-span-8 md:row-span-1 relative rounded-2xl overflow-hidden group">
            <img
              src={images[4]}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              alt="Gallery item"
            />
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}

// ----------------------------------------------------------------------
// 4. EVENTS UI
// ----------------------------------------------------------------------
export function EventsPage() {
  const events = [
    {
      title: "Sthapana Pooja",
      time: "09:00 AM",
      status: "completed",
      type: "Ceremony",
    },
    {
      title: "Maha Aarti",
      time: "19:00 PM",
      status: "upcoming",
      type: "Daily",
    },
    {
      title: "Cultural Program",
      time: "20:30 PM",
      status: "upcoming",
      type: "Special",
    },
  ]

  return (
    <PageWrapper title="Festival Schedule" subtitle="कार्यक्रम">
      <div className="max-w-4xl mx-auto space-y-6">
        {events.map((ev, i) => (
          <div
            key={i}
            className="bg-card border border-border p-6 md:p-8 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:border-primary/50 transition-colors"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span
                  className={cn(
                    "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                    ev.status === "completed"
                      ? "bg-muted text-muted-foreground border-border"
                      : "bg-primary/10 text-primary border-primary/30",
                  )}
                >
                  {ev.status}
                </span>
                <span className="text-xs text-muted-foreground uppercase tracking-widest">
                  {ev.type}
                </span>
              </div>
              <h3 className="font-serif text-2xl md:text-3xl mb-2">
                {ev.title}
              </h3>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} /> Today
                </span>
                <span className="flex items-center gap-1.5">
                  <Play size={14} /> {ev.time}
                </span>
              </div>
            </div>

            <div className="shrink-0 flex items-center gap-3">
              <Button variant="outline" className="w-full md:w-auto">
                Details
              </Button>
            </div>
          </div>
        ))}

        <div className="mt-12 text-center">
          <Button variant="ghost">
            <Calendar className="mr-2" size={16} /> View Full Calendar
          </Button>
        </div>
      </div>
    </PageWrapper>
  )
}

// ----------------------------------------------------------------------
// 5. MURTI NIRMAN UI
// ----------------------------------------------------------------------
export function MurtiPage() {
  return (
    <PageWrapper title="Murti Nirman" subtitle="निर्मिती">
      <div className="max-w-4xl mx-auto">
        <div className="relative border-l border-border ml-4 md:ml-8 space-y-16">
          {[
            "Shadu Maati Arrival",
            "First Sketch",
            "Color Process",
            "Final Adornment",
          ].map((step, i) => (
            <div key={i} className="relative pl-8 md:pl-12">
              <div className="absolute -left-[5px] top-1.5 w-[11px] h-[11px] rounded-full border-2 bg-background border-primary" />
              <div className="bg-card border border-border p-6 md:p-8 rounded-2xl opacity-70">
                <h3 className="font-serif text-2xl md:text-3xl mb-4">{step}</h3>
                <div className="aspect-video bg-muted/30 rounded-xl border border-border flex items-center justify-center mt-6">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Info size={14} /> Official Media Pending
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  )
}

// ----------------------------------------------------------------------
// 6. CONTACT UI
// ----------------------------------------------------------------------
export function ContactPage() {
  return (
    <PageWrapper title="Contact the Mandal" subtitle="संपर्क">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 className="font-serif text-3xl mb-6">Official Channels</h3>
          <p className="text-muted-foreground text-sm mb-12">
            Please reach out to us for official inquiries, donation support, or
            media requests.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <h4 className="font-medium mb-1">Mandal Office</h4>
                <p className="text-sm text-muted-foreground">
                  Pending Official Address Configuration
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                <Mail size={18} />
              </div>
              <div>
                <h4 className="font-medium mb-1">Email Inquiry</h4>
                <p className="text-sm text-muted-foreground">
                  contact@brahmapurcha.org <br />
                  <span className="text-[10px] uppercase text-primary">
                    (Placeholder)
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border p-8 rounded-2xl shadow-elevated">
          <h3 className="font-serif text-2xl mb-6">Send a Message</h3>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full bg-background border border-border rounded-md px-4 py-3 text-sm focus:border-primary/50 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  className="w-full bg-background border border-border rounded-md px-4 py-3 text-sm focus:border-primary/50 focus:outline-none transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
                Message
              </label>
              <textarea
                rows={4}
                className="w-full bg-background border border-border rounded-md px-4 py-3 text-sm focus:border-primary/50 focus:outline-none transition-colors resize-none"
              />
            </div>
            <Button className="w-full mt-4">
              <Send size={16} /> Submit Message
            </Button>
          </form>
        </div>
      </div>
    </PageWrapper>
  )
}

// ----------------------------------------------------------------------
// 7. STORY MODE UI
// ----------------------------------------------------------------------
export function StoryPage() {
  return (
    <div className="h-screen w-full bg-black relative overflow-hidden flex flex-col">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1514222134-b57cbb8ce073?q=80&w=2000&auto=format&fit=crop"
          className="w-full h-full object-cover opacity-40 mix-blend-luminosity scale-105"
          alt="Story Background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      {/* Progress Bars */}
      <div className="relative z-10 w-full px-4 pt-6 flex gap-2">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden"
          >
            {i === 1 && (
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 5, ease: "linear" }}
                className="h-full bg-primary"
              />
            )}
            {i > 1 && <div className="h-full w-0 bg-primary" />}
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="relative z-10 w-full px-6 py-4 flex justify-between items-center text-white">
        <span className="text-xs font-bold uppercase tracking-widest">
          Documentary Mode
        </span>
        <Button
          variant="ghost"
          size="icon"
          className="text-white hover:bg-white/10 rounded-full w-10 h-10 p-0"
        >
          X
        </Button>
      </div>

      <div className="flex-1 relative z-10 flex flex-col justify-end p-8 md:p-16 max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="font-serif text-5xl md:text-7xl text-white mb-6">
            The Genesis
          </h2>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl leading-relaxed mb-8">
            In 1974, a small gathering of devotees planted the seed for what
            would become one of the most revered Navratri celebrations in the
            region.
          </p>
          <Button
            variant="outline"
            className="border-white/30 text-white hover:bg-white/10 backdrop-blur-md rounded-full px-8 h-14"
          >
            Read Full Chapter <ChevronRight size={18} />
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
