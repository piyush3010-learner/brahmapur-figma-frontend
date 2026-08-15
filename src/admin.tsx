import { useState } from "react"
import { motion } from "framer-motion"
import { Link, useLocation } from "react-router-dom"
import {
  LayoutDashboard,
  Calendar as CalendarIcon,
  Image,
  FileText,
  Settings,
  Users,
  Bell,
  Search,
  Plus,
  Edit2,
  Trash2,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  Upload,
  Lock,
  Shield,
} from "lucide-react"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ----------------------------------------------------------------------
// ADMIN COMPONENTS
// ----------------------------------------------------------------------

function AdminButton({
  children,
  variant = "primary",
  size = "default",
  className,
  ...props
}: any) {
  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
    outline: "border border-border text-foreground hover:bg-muted/50",
    ghost: "hover:bg-muted text-foreground",
    danger:
      "bg-red-900/20 text-red-500 hover:bg-red-900/40 border border-red-900/50",
  }
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    default: "px-4 py-2 text-sm",
    icon: "w-8 h-8 p-0 flex items-center justify-center",
  }

  return (
    <button
      className={cn(
        "rounded-md font-medium transition-colors flex items-center gap-2",
        variants[(variant as keyof typeof variants)],
        sizes[(size as keyof typeof sizes)],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

function StatusBadge({
  status,
}: {
  status: "published" | "draft" | "review" | "archived"
}) {
  const styles = {
    published: "bg-green-900/30 text-green-400 border-green-900/50",
    draft: "bg-yellow-900/30 text-yellow-400 border-yellow-900/50",
    review: "bg-blue-900/30 text-blue-400 border-blue-900/50",
    archived: "bg-muted text-muted-foreground border-border",
  }

  return (
    <span
      className={cn(
        "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border",
        styles[status],
      )}
    >
      {status}
    </span>
  )
}

// ----------------------------------------------------------------------
// ADMIN LAYOUT
// ----------------------------------------------------------------------

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation()

  const nav = [
    { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { name: "Events", path: "/admin/events", icon: CalendarIcon },
    { name: "Gallery", path: "/admin/gallery", icon: Image },
    { name: "Notices", path: "/admin/notices", icon: FileText },
    { name: "Users", path: "/admin/users", icon: Users },
    { name: "Settings", path: "/admin/settings", icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-[#050202] text-foreground flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card flex flex-col fixed inset-y-0 left-0 z-20">
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
              <span className="font-serif text-primary font-bold">B</span>
            </div>
            <div>
              <h2 className="font-serif text-sm leading-tight text-foreground">
                Brahmapur Cha
              </h2>
              <p className="text-[9px] text-primary uppercase tracking-widest font-bold">
                Admin Portal
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 px-3">
            Menu
          </div>
          {nav.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors",
                location.pathname === item.path
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
              )}
            >
              <item.icon size={16} />
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Eye size={16} /> View Public Site
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="h-16 border-b border-border bg-card flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-64 hidden md:block">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                size={14}
              />
              <input
                type="text"
                placeholder="Search CMS..."
                className="w-full bg-muted/30 border border-border rounded-md pl-9 pr-4 py-1.5 text-sm focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative text-muted-foreground hover:text-foreground transition-colors">
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-primary" />
            </button>
            <div className="w-px h-6 bg-border mx-2" />
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-muted border border-border overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop"
                  className="w-full h-full object-cover"
                  alt="Admin"
                />
              </div>
              <div className="text-sm">
                <div className="font-medium">System Admin</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider">
                  Superuser
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8 flex-1 overflow-y-auto">{children}</div>
      </main>
    </div>
  )
}

// ----------------------------------------------------------------------
// ADMIN PAGES
// ----------------------------------------------------------------------

export function AdminLogin() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(197,160,89,0.15)_0%,_transparent_50%)]" />

      <div className="w-full max-w-md bg-card border border-border rounded-2xl p-8 relative z-10 shadow-2xl shadow-black/50">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-6">
            <Shield className="text-primary" size={24} />
          </div>
          <h1 className="font-serif text-2xl text-foreground mb-2">
            Admin Portal
          </h1>
          <p className="text-sm text-muted-foreground">
            Secure official access only.
          </p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
              Official ID
            </label>
            <input
              type="text"
              className="w-full bg-muted/30 border border-border rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 transition-colors"
              placeholder="Enter ID"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
              Passcode
            </label>
            <input
              type="password"
              className="w-full bg-muted/30 border border-border rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 transition-colors"
              placeholder="••••••••"
            />
          </div>

          <div className="pt-4">
            <Link to="/admin">
              <AdminButton className="w-full justify-center">
                Authenticate <Lock size={14} />
              </AdminButton>
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export function AdminDashboard() {
  const stats = [
    {
      label: "Active Events",
      value: "4",
      icon: CalendarIcon,
      color: "text-blue-400",
    },
    {
      label: "Pending Media",
      value: "12",
      icon: Image,
      color: "text-yellow-400",
    },
    {
      label: "Total Visits",
      value: "24.5k",
      icon: Users,
      color: "text-green-400",
    },
    {
      label: "System Health",
      value: "100%",
      icon: CheckCircle2,
      color: "text-primary",
    },
  ]

  return (
    <AdminLayout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-foreground mb-1">
            Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Overview of festival digital operations.
          </p>
        </div>
        <AdminButton variant="outline">
          <Settings size={14} /> System Config
        </AdminButton>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-card border border-border p-6 rounded-xl">
            <div className="flex items-start justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </span>
              <stat.icon size={16} className={stat.color} />
            </div>
            <div className="text-3xl font-light tracking-tight">
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-xl">Recent Activity</h3>
            <AdminButton variant="ghost" size="sm">
              View All
            </AdminButton>
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/30 transition-colors border border-transparent hover:border-border cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Edit2 size={14} />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">
                    Updated Event Timeline
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Modified "Maha Aarti" schedule
                  </div>
                </div>
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock size={12} /> 2h ago
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="font-serif text-xl mb-6">Quick Actions</h3>
          <div className="space-y-3">
            <AdminButton variant="outline" className="w-full justify-start">
              <Plus size={14} className="mr-2" /> Create Event
            </AdminButton>
            <AdminButton variant="outline" className="w-full justify-start">
              <Upload size={14} className="mr-2" /> Upload Media
            </AdminButton>
            <AdminButton variant="outline" className="w-full justify-start">
              <FileText size={14} className="mr-2" /> Post Notice
            </AdminButton>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

export function AdminEvents() {
  const events = [
    {
      id: 1,
      title: "Maha Aarti & Deepotsav",
      date: "Oct 12, 2026",
      status: "published" as const,
      location: "Main Temple",
    },
    {
      id: 2,
      title: "Bhajan Sandhya",
      date: "Oct 13, 2026",
      status: "review" as const,
      location: "Courtyard",
    },
    {
      id: 3,
      title: "Morning Abhishekam",
      date: "Oct 14, 2026",
      status: "draft" as const,
      location: "Inner Sanctum",
    },
    {
      id: 4,
      title: "Visarjan Route Planning",
      date: "Oct 20, 2026",
      status: "archived" as const,
      location: "City Routes",
    },
  ]

  return (
    <AdminLayout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-foreground mb-1">
            Event Management
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage official schedules and ceremonies.
          </p>
        </div>
        <AdminButton>
          <Plus size={14} /> New Event
        </AdminButton>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {/* Table Filters */}
        <div className="p-4 border-b border-border flex items-center gap-4 bg-muted/20">
          <div className="relative flex-1 max-w-sm">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              size={14}
            />
            <input
              type="text"
              placeholder="Search events..."
              className="w-full bg-background border border-border rounded-md pl-9 pr-4 py-1.5 text-sm focus:outline-none focus:border-primary/50"
            />
          </div>
          <select className="bg-background border border-border rounded-md px-3 py-1.5 text-sm focus:outline-none text-muted-foreground">
            <option>All Status</option>
            <option>Published</option>
            <option>Draft</option>
          </select>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-muted/10">
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Title
                </th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Date
                </th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Location
                </th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Status
                </th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {events.map((event) => (
                <tr
                  key={event.id}
                  className="hover:bg-muted/20 transition-colors"
                >
                  <td className="p-4 text-sm font-medium">{event.title}</td>
                  <td className="p-4 text-sm text-muted-foreground">
                    {event.date}
                  </td>
                  <td className="p-4 text-sm text-muted-foreground">
                    {event.location}
                  </td>
                  <td className="p-4">
                    <StatusBadge status={event.status} />
                  </td>
                  <td className="p-4 flex items-center justify-end gap-2">
                    <AdminButton variant="ghost" size="icon">
                      <Eye size={14} />
                    </AdminButton>
                    <AdminButton variant="ghost" size="icon">
                      <Edit2 size={14} />
                    </AdminButton>
                    <AdminButton
                      variant="ghost"
                      size="icon"
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 size={14} />
                    </AdminButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
          <div>Showing 1-4 of 24 events</div>
          <div className="flex gap-2">
            <AdminButton variant="outline" size="sm" disabled>
              Previous
            </AdminButton>
            <AdminButton variant="outline" size="sm">
              Next
            </AdminButton>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
