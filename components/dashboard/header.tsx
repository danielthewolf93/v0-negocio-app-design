"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { 
  Menu, 
  X, 
  Search, 
  Bell,
  BookOpenCheck,
  LayoutDashboard,
  Users,
  BarChart3,
  Settings,
  History,
  HelpCircle,
  LogOut
} from "lucide-react"

const navigation = [
  { name: "Panel de Control", href: "/dashboard", icon: LayoutDashboard },
  { name: "Clientes", href: "/dashboard/clientes", icon: Users },
  { name: "Historial", href: "/dashboard/historial", icon: History },
  { name: "Reportes", href: "/dashboard/reportes", icon: BarChart3 },
  { name: "Configuracion", href: "/dashboard/configuracion", icon: Settings },
]

export function DashboardHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const pathname = usePathname()

  return (
    <>
      <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-border bg-card px-4 shadow-sm sm:gap-x-6 lg:px-6">
        {/* Mobile menu button */}
        <button
          type="button"
          className="lg:hidden p-2 -m-2 text-muted-foreground hover:text-foreground"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="h-6 w-6" />
          <span className="sr-only">Abrir menu</span>
        </button>

        {/* Separator */}
        <div className="h-6 w-px bg-border lg:hidden" />

        {/* Search */}
        <div className="flex flex-1 gap-x-4 lg:gap-x-6">
          <div className="relative flex flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar cliente o monto..."
              className="pl-10 bg-muted/50 border-0"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-x-4 lg:gap-x-6">
            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive" />
              <span className="sr-only">Ver notificaciones</span>
            </Button>

            {/* User avatar */}
            <div className="hidden lg:flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-sm font-medium text-primary-foreground">JD</span>
              </div>
              <div className="hidden xl:block">
                <p className="text-sm font-medium text-foreground">Juan Dueno</p>
                <p className="text-xs text-muted-foreground">Mi Kiosco</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="relative z-50 lg:hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50" 
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Sidebar */}
          <div className="fixed inset-y-0 left-0 w-full max-w-xs bg-sidebar">
            <div className="flex h-16 items-center justify-between px-6 border-b border-sidebar-border">
              <Link href="/dashboard" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-primary">
                  <BookOpenCheck className="h-5 w-5 text-sidebar-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-sidebar-foreground">NoTeOlvides</span>
              </Link>
              <button
                type="button"
                className="p-2 -m-2 text-sidebar-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-y-5 px-6 py-6">
              <ul className="space-y-1">
                {navigation.map((item) => {
                  const isActive = pathname === item.href || 
                    (item.href !== "/dashboard" && pathname.startsWith(item.href))
                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "group flex gap-x-3 rounded-lg p-3 text-sm font-medium transition-colors",
                          isActive 
                            ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                            : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                        )}
                      >
                        <item.icon className="h-5 w-5 shrink-0" />
                        {item.name}
                      </Link>
                    </li>
                  )
                })}
              </ul>

              <div className="border-t border-sidebar-border pt-4">
                <ul className="space-y-1">
                  <li>
                    <Link
                      href="/ayuda"
                      onClick={() => setMobileMenuOpen(false)}
                      className="group flex gap-x-3 rounded-lg p-3 text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground transition-colors"
                    >
                      <HelpCircle className="h-5 w-5 shrink-0" />
                      Ayuda
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/"
                      onClick={() => setMobileMenuOpen(false)}
                      className="group flex gap-x-3 rounded-lg p-3 text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground transition-colors"
                    >
                      <LogOut className="h-5 w-5 shrink-0" />
                      Cerrar Sesion
                    </Link>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  )
}
