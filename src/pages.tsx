import { Link, useLocation } from "react-router-dom"
import { motion } from "framer-motion"
import {
  Camera,
  Calendar,
  Play,
  Search,
  Shield,
  ShieldAlert,
  HeartHandshake,
  Eye,
  ScrollText,
  Users,
  Home,
  ArrowLeft,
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

// ----------------------------------------------------------------------
// NEW PAGES (Committee, Ceremonies, Safety, Privacy, Terms, Accessibility, Errors)
// ----------------------------------------------------------------------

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

export function CommitteePage() {
  const departments = [
    {
      name: "अध्यक्ष",
      members: [
        { name: "Information Pending", role: "President", pending: true },
      ],
    },
    {
      name: "उपाध्यक्ष",
      members: [
        { name: "Information Pending", role: "Vice President", pending: true },
      ],
    },
    {
      name: "सचिव",
      members: [
        { name: "Information Pending", role: "Secretary", pending: true },
      ],
    },
  ]

  return (
    <PageWrapper title="Official Mandal Committee" subtitle="नेतृत्व">
      <div className="space-y-16">
        {departments.map((dept, i) => (
          <div key={i} className="relative">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="font-serif text-2xl text-primary">{dept.name}</h2>
              <div className="h-px bg-border flex-1" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dept.members.map((member, j) => (
                <div
                  key={j}
                  className="bg-card border border-border p-6 rounded-2xl text-center group"
                >
                  <div className="w-24 h-24 mx-auto bg-muted rounded-full mb-6 border border-border/50 flex items-center justify-center overflow-hidden">
                    <Users size={24} className="text-muted-foreground/50" />
                  </div>
                  <h3 className="font-serif text-xl mb-1 text-foreground/50">
                    {member.name}
                  </h3>
                  <p className="text-sm text-primary/70">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  )
}

export function CeremoniesPage() {
  const ceremonies = [
    { name: "पाद्यपूजन", date: "Pending", status: "upcoming", type: "Ceremony" },
    { name: "मुहूर्त पूजन", date: "Pending", status: "upcoming", type: "Ritual" },
    { name: "मंडल पूजा", date: "Pending", status: "upcoming", type: "Ceremony" },
    {
      name: "उत्सव पूर्व तैयारी",
      date: "Pending",
      status: "active",
      type: "Preparation",
    },
  ]

  return (
    <PageWrapper title="Sacred Ceremonies" subtitle="उत्सव विधी">
      <div className="max-w-4xl mx-auto">
        <div className="relative border-l border-border ml-4 md:ml-8 space-y-12">
          {ceremonies.map((ceremony, i) => (
            <div key={i} className="relative pl-8 md:pl-12">
              <div
                className={cn(
                  "absolute -left-[5px] top-1.5 w-[11px] h-[11px] rounded-full border-2",
                  ceremony.status === "active"
                    ? "bg-primary border-primary shadow-[0_0_10px_rgba(197,160,89,0.5)]"
                    : "bg-background border-border",
                )}
              />
              <div className="bg-card border border-border p-6 md:p-8 rounded-2xl hover:border-primary/30 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest">
                    {ceremony.type}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {ceremony.date}
                  </span>
                </div>
                <h3 className="font-serif text-2xl md:text-3xl mb-4">
                  {ceremony.name}
                </h3>
                <div className="flex items-center gap-4 mt-6">
                  <Button variant="outline" className="h-8 px-4 text-xs">
                    Official Details Pending
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  )
}

export function SafetyPage() {
  return (
    <PageWrapper title="Festival Safety & Emergency" subtitle="सुरक्षा">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        <div className="bg-secondary/10 border border-secondary/20 p-8 rounded-2xl flex flex-col items-center text-center">
          <ShieldAlert size={48} className="text-secondary mb-6" />
          <h3 className="font-serif text-2xl mb-4 text-secondary-foreground">
            Emergency Contacts
          </h3>
          <p className="text-muted-foreground text-sm mb-6">
            Official hospital, police, and ambulance contacts will be published
            here prior to the festival.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border text-xs text-muted-foreground">
            <span className="w-1.5 h-1.5 rounded-full bg-border" /> Verification
            Pending
          </div>
        </div>
        <div className="bg-card border border-border p-8 rounded-2xl flex flex-col items-center text-center">
          <Shield size={48} className="text-primary mb-6" />
          <h3 className="font-serif text-2xl mb-4">Visitor Guidelines</h3>
          <p className="text-muted-foreground text-sm mb-6">
            Essential safety notices and crowd management protocols for all
            devotees.
          </p>
          <Button variant="outline" className="pointer-events-none opacity-50">
            Content Pending
          </Button>
        </div>
      </div>
    </PageWrapper>
  )
}

export function PrivacyPage() {
  return (
    <PageWrapper title="Privacy Policy" subtitle="Official">
      <div className="max-w-3xl mx-auto prose prose-invert prose-p:text-muted-foreground prose-headings:font-serif prose-headings:font-normal prose-a:text-primary">
        <p>
          This privacy policy outlines how Brahmapur Cha Chintamani handles your
          digital experience.
        </p>

        <h3>Local Storage & Preferences</h3>
        <p>
          We may use local browser storage to save your accessibility
          preferences, language choices, and reduced motion settings. This data
          remains on your device.
        </p>

        <h3>Media & Content Handling</h3>
        <p>
          All official photography and live broadcast content is managed
          directly by the Mandal. We do not track individual viewing habits or
          share media consumption data with third parties.
        </p>

        <h3>External Links</h3>
        <p>
          Our website may contain links to official social media channels.
          Please refer to their respective privacy policies for external data
          handling.
        </p>
      </div>
    </PageWrapper>
  )
}

export function TermsPage() {
  return (
    <PageWrapper title="Terms of Use" subtitle="Official">
      <div className="max-w-3xl mx-auto prose prose-invert prose-p:text-muted-foreground prose-headings:font-serif prose-headings:font-normal prose-a:text-primary">
        <h3>Website Usage & Content Ownership</h3>
        <p>
          All visuals, branding, imagery, and text (including "Brahmapur Cha
          Chintamani") are official properties of the Mandal. Unauthorized
          commercial use is prohibited.
        </p>

        <h3>Donation Disclaimer</h3>
        <p>
          Official donation portals will only be linked directly through
          verified Mandal communications. Always verify the URL before
          initiating any transaction.
        </p>

        <h3>Official Communications</h3>
        <p>[Official legal wording pending review from the committee.]</p>
      </div>
    </PageWrapper>
  )
}

export function AccessibilityPage() {
  return (
    <PageWrapper title="Accessibility Statement" subtitle="Commitment">
      <div className="max-w-3xl mx-auto prose prose-invert prose-p:text-muted-foreground prose-headings:font-serif prose-headings:font-normal prose-a:text-primary">
        <p>
          We are committed to ensuring our digital presence is accessible to all
          devotees.
        </p>

        <h3>Keyboard & Screen Reader Support</h3>
        <p>
          The site is designed with semantic HTML, focus visibility, and ARIA
          labels to support screen readers and keyboard navigation.
        </p>

        <h3>Visual Preferences</h3>
        <p>We support operating system level preferences for:</p>
        <ul>
          <li>Reduced Motion</li>
          <li>High Contrast</li>
        </ul>
      </div>
    </PageWrapper>
  )
}

export function Error404() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <h1 className="font-serif text-8xl text-primary/20 mb-6">404</h1>
        <h2 className="font-serif text-3xl mb-4">Page Not Found</h2>
        <p className="text-muted-foreground mb-8">
          The section or content you are looking for does not exist or has been
          moved to the archive.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/">
            <Button variant="primary">
              <Home size={16} /> Return Home
            </Button>
          </Link>
          <Link to="/search">
            <Button variant="outline">
              <Search size={16} /> Search
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export function Error403() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <h1 className="font-serif text-8xl text-primary/20 mb-6">403</h1>
        <h2 className="font-serif text-3xl mb-4">Access Restricted</h2>
        <p className="text-muted-foreground mb-8">
          This section requires official committee clearance to view.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link to="/">
            <Button variant="primary">
              <Home size={16} /> Return to Public Site
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export function MaintenancePage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(197,160,89,0.1)_0%,_transparent_60%)]" />
      <div className="text-center max-w-lg relative z-10">
        <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-8">
          <HeartHandshake className="text-primary" size={24} />
        </div>
        <h2 className="font-serif text-3xl mb-4">Scheduled Maintenance</h2>
        <p className="text-muted-foreground mb-8">
          We are updating the digital experience for the upcoming festival.
          Please check back shortly.
        </p>
        <Button variant="outline" className="mx-auto">
          <ArrowLeft size={16} /> Official Updates
        </Button>
      </div>
    </div>
  )
}

export function SearchEmptyState() {
  return (
    <PageWrapper title="Search & Discover">
      <div className="max-w-2xl mx-auto text-center">
        <div className="relative mb-12">
          <input
            type="text"
            placeholder="Search events, ceremonies, gallery..."
            className="w-full bg-card border border-border rounded-full py-4 px-6 pl-14 text-foreground focus:outline-none focus:border-primary/50 transition-colors"
          />
          <Search
            className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={20}
          />
        </div>

        <div className="py-12 flex flex-col items-center">
          <Search size={48} className="text-muted-foreground/30 mb-6" />
          <h3 className="font-serif text-2xl mb-2">No Results Found</h3>
          <p className="text-muted-foreground text-sm mb-8">
            Try adjusting your terms or explore our official categories below.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <span className="px-4 py-2 rounded-full border border-border text-xs text-muted-foreground hover:border-primary/50 cursor-pointer">
              Live Darshan
            </span>
            <span className="px-4 py-2 rounded-full border border-border text-xs text-muted-foreground hover:border-primary/50 cursor-pointer">
              Navratri 2026
            </span>
            <span className="px-4 py-2 rounded-full border border-border text-xs text-muted-foreground hover:border-primary/50 cursor-pointer">
              Ceremonies
            </span>
            <span className="px-4 py-2 rounded-full border border-border text-xs text-muted-foreground hover:border-primary/50 cursor-pointer">
              Archive
            </span>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}

export function TrustCluster() {
  return (
    <div className="py-12 border-t border-border mt-24 text-center">
      <div className="flex justify-center gap-6 mb-8">
        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
      </div>
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
        <Link to="/committee" className="hover:text-primary transition-colors">
          Committee
        </Link>
        <Link to="/safety" className="hover:text-primary transition-colors">
          Safety
        </Link>
        <Link to="/privacy" className="hover:text-primary transition-colors">
          Privacy
        </Link>
        <Link to="/terms" className="hover:text-primary transition-colors">
          Terms
        </Link>
        <Link
          to="/accessibility"
          className="hover:text-primary transition-colors"
        >
          Accessibility
        </Link>
      </div>
      <p className="mt-8 text-xs text-muted-foreground/50 font-serif italic">
        Official Digital Experience • Brahmapur Cha Chintamani
      </p>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto w-full pt-16 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                <span className="font-serif text-primary font-bold text-2xl">
                  B
                </span>
              </div>
              <div>
                <h2 className="font-serif text-xl leading-tight text-foreground">
                  Brahmapur Cha
                </h2>
                <p className="text-[10px] text-primary uppercase tracking-widest font-bold">
                  Chintamani
                </p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed mb-6">
              The official digital presence of Brahmapur Cha Chintamani,
              documenting our devotion, history, and grand Navratri
              celebrations.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-6">
              Quick Links
            </h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li>
                <Link
                  to="/events"
                  className="hover:text-foreground transition-colors"
                >
                  Festival Schedule
                </Link>
              </li>
              <li>
                <Link
                  to="/darshan"
                  className="hover:text-foreground transition-colors"
                >
                  Live Darshan
                </Link>
              </li>
              <li>
                <Link
                  to="/navratri"
                  className="hover:text-foreground transition-colors"
                >
                  Navratri 2026
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="hover:text-foreground transition-colors"
                >
                  Official Gallery
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-6">
              Connect
            </h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li>
                <Link
                  to="/contact"
                  className="hover:text-foreground transition-colors"
                >
                  Contact Mandal
                </Link>
              </li>
              <li>
                <Link
                  to="/donation"
                  className="hover:text-foreground transition-colors"
                >
                  Official Donation
                </Link>
              </li>
              <li>
                <Link
                  to="/story"
                  className="hover:text-foreground transition-colors"
                >
                  Our History
                </Link>
              </li>
              <li>
                <Link
                  to="/committee"
                  className="hover:text-foreground transition-colors"
                >
                  Committee
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
