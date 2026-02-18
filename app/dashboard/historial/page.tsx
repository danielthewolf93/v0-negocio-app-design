"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Search,
  ArrowDownCircle,
  ArrowUpCircle,
  Calendar,
  Filter,
  Download,
  TrendingUp,
  TrendingDown,
  Clock,
} from "lucide-react"

type TransactionType = "debt" | "payment"

interface HistoryEntry {
  id: string
  clientName: string
  type: TransactionType
  amount: number
  description: string
  date: Date
  balanceAfter: number
}

const mockHistory: HistoryEntry[] = [
  { id: "h1", clientName: "Maria Lopez", type: "debt", amount: 2500, description: "Compra de fiambres y bebidas", date: new Date(2026, 1, 18, 9, 30), balanceAfter: 12500 },
  { id: "h2", clientName: "Carlos Ruiz", type: "payment", amount: 5000, description: "Pago parcial en efectivo", date: new Date(2026, 1, 18, 10, 15), balanceAfter: 3200 },
  { id: "h3", clientName: "Ana Torres", type: "debt", amount: 1800, description: "Galletitas, leche y pan", date: new Date(2026, 1, 17, 16, 45), balanceAfter: 5600 },
  { id: "h4", clientName: "Pedro Gomez", type: "payment", amount: 15000, description: "Pago total de deuda", date: new Date(2026, 1, 17, 11, 0), balanceAfter: 0 },
  { id: "h5", clientName: "Laura Martinez", type: "debt", amount: 3200, description: "Bebidas y snacks", date: new Date(2026, 1, 16, 18, 20), balanceAfter: 8900 },
  { id: "h6", clientName: "Jorge Fernandez", type: "debt", amount: 4500, description: "Compra semanal variada", date: new Date(2026, 1, 16, 9, 0), balanceAfter: 22000 },
  { id: "h7", clientName: "Maria Lopez", type: "payment", amount: 3000, description: "Abono semanal", date: new Date(2026, 1, 15, 14, 30), balanceAfter: 10000 },
  { id: "h8", clientName: "Roberto Diaz", type: "debt", amount: 900, description: "Cigarrillos y encendedor", date: new Date(2026, 1, 15, 8, 10), balanceAfter: 4500 },
  { id: "h9", clientName: "Ana Torres", type: "payment", amount: 2000, description: "Pago parcial transferencia", date: new Date(2026, 1, 14, 17, 0), balanceAfter: 3800 },
  { id: "h10", clientName: "Carlos Ruiz", type: "debt", amount: 2800, description: "Fiambres y quesos", date: new Date(2026, 1, 14, 10, 30), balanceAfter: 8200 },
  { id: "h11", clientName: "Laura Martinez", type: "payment", amount: 1500, description: "Pago en efectivo", date: new Date(2026, 1, 13, 15, 0), balanceAfter: 5700 },
  { id: "h12", clientName: "Pedro Gomez", type: "debt", amount: 6000, description: "Compra grande para evento", date: new Date(2026, 1, 13, 9, 45), balanceAfter: 15000 },
  { id: "h13", clientName: "Jorge Fernandez", type: "payment", amount: 8000, description: "Pago quincenal", date: new Date(2026, 1, 12, 12, 0), balanceAfter: 17500 },
  { id: "h14", clientName: "Roberto Diaz", type: "payment", amount: 3600, description: "Pago total", date: new Date(2026, 1, 12, 8, 30), balanceAfter: 3600 },
  { id: "h15", clientName: "Maria Lopez", type: "debt", amount: 5500, description: "Compra mensual grande", date: new Date(2026, 1, 11, 10, 0), balanceAfter: 13000 },
  { id: "h16", clientName: "Carlos Ruiz", type: "payment", amount: 2000, description: "Abono semanal", date: new Date(2026, 1, 10, 16, 0), balanceAfter: 5400 },
  { id: "h17", clientName: "Ana Torres", type: "debt", amount: 1200, description: "Pan, leche y huevos", date: new Date(2026, 1, 10, 8, 0), balanceAfter: 5800 },
  { id: "h18", clientName: "Laura Martinez", type: "debt", amount: 2200, description: "Bebidas para reunion", date: new Date(2026, 1, 9, 19, 30), balanceAfter: 7200 },
  { id: "h19", clientName: "Pedro Gomez", type: "payment", amount: 4000, description: "Pago parcial", date: new Date(2026, 1, 8, 13, 0), balanceAfter: 9000 },
  { id: "h20", clientName: "Jorge Fernandez", type: "debt", amount: 3800, description: "Productos de limpieza y comida", date: new Date(2026, 1, 8, 10, 0), balanceAfter: 25500 },
]

function formatDate(date: Date): string {
  return date.toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
  })
}

function formatDateForInput(date: Date): string {
  return date.toISOString().split("T")[0]
}

export default function HistorialPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState<"all" | "debt" | "payment">("all")
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")
  const [clientFilter, setClientFilter] = useState<string>("all")

  const uniqueClients = useMemo(() => {
    const names = new Set(mockHistory.map((h) => h.clientName))
    return Array.from(names).sort()
  }, [])

  const filteredHistory = useMemo(() => {
    return mockHistory
      .filter((entry) => {
        if (searchQuery) {
          const q = searchQuery.toLowerCase()
          if (
            !entry.clientName.toLowerCase().includes(q) &&
            !entry.description.toLowerCase().includes(q)
          ) {
            return false
          }
        }

        if (typeFilter !== "all" && entry.type !== typeFilter) return false

        if (clientFilter !== "all" && entry.clientName !== clientFilter) return false

        if (dateFrom) {
          const from = new Date(dateFrom)
          from.setHours(0, 0, 0, 0)
          if (entry.date < from) return false
        }

        if (dateTo) {
          const to = new Date(dateTo)
          to.setHours(23, 59, 59, 999)
          if (entry.date > to) return false
        }

        return true
      })
      .sort((a, b) => b.date.getTime() - a.date.getTime())
  }, [searchQuery, typeFilter, dateFrom, dateTo, clientFilter])

  const totalDebts = filteredHistory
    .filter((e) => e.type === "debt")
    .reduce((sum, e) => sum + e.amount, 0)

  const totalPayments = filteredHistory
    .filter((e) => e.type === "payment")
    .reduce((sum, e) => sum + e.amount, 0)

  const clearFilters = () => {
    setSearchQuery("")
    setTypeFilter("all")
    setDateFrom("")
    setDateTo("")
    setClientFilter("all")
  }

  const hasActiveFilters =
    searchQuery || typeFilter !== "all" || dateFrom || dateTo || clientFilter !== "all"

  // Group entries by date
  const groupedByDate = useMemo(() => {
    const groups: Record<string, HistoryEntry[]> = {}
    for (const entry of filteredHistory) {
      const key = formatDate(entry.date)
      if (!groups[key]) groups[key] = []
      groups[key].push(entry)
    }
    return groups
  }, [filteredHistory])

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Historial de Movimientos
          </h1>
          <p className="text-muted-foreground">
            Registro completo de deudas y pagos de tus clientes
          </p>
        </div>
        <Button variant="outline" className="gap-2 bg-transparent">
          <Download className="h-4 w-4" />
          Exportar
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <Clock className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Movimientos</p>
              <p className="text-2xl font-bold text-foreground">{filteredHistory.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-destructive/10">
              <TrendingUp className="h-6 w-6 text-destructive" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Deudas Registradas</p>
              <p className="text-2xl font-bold text-foreground">
                ${totalDebts.toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: "rgba(34, 197, 94, 0.1)" }}>
              <TrendingDown className="h-6 w-6" style={{ color: "#16a34a" }} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pagos Recibidos</p>
              <p className="text-2xl font-bold text-foreground">
                ${totalPayments.toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <Filter className="h-4 w-4" />
              Filtros
            </CardTitle>
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="text-muted-foreground hover:text-foreground"
              >
                Limpiar filtros
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {/* Search */}
            <div className="relative sm:col-span-2 lg:col-span-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Type */}
            <Select
              value={typeFilter}
              onValueChange={(v) => setTypeFilter(v as "all" | "debt" | "payment")}
            >
              <SelectTrigger>
                <SelectValue placeholder="Tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los tipos</SelectItem>
                <SelectItem value="debt">Solo deudas</SelectItem>
                <SelectItem value="payment">Solo pagos</SelectItem>
              </SelectContent>
            </Select>

            {/* Client */}
            <Select value={clientFilter} onValueChange={setClientFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Cliente" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los clientes</SelectItem>
                {uniqueClients.map((name) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Date From */}
            <div className="relative">
              <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="date"
                placeholder="Desde"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Date To */}
            <div className="relative">
              <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="date"
                placeholder="Hasta"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transaction List */}
      {filteredHistory.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Clock className="h-12 w-12 text-muted-foreground/40" />
            <p className="mt-4 text-lg font-medium text-foreground">
              No se encontraron movimientos
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Ajusta los filtros para ver resultados
            </p>
            {hasActiveFilters && (
              <Button variant="outline" className="mt-4 bg-transparent" onClick={clearFilters}>
                Limpiar filtros
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedByDate).map(([dateLabel, entries]) => (
            <div key={dateLabel}>
              {/* Date header */}
              <div className="mb-3 flex items-center gap-3">
                <span className="text-sm font-semibold text-muted-foreground">{dateLabel}</span>
                <div className="h-px flex-1 bg-border" />
                <span className="text-xs text-muted-foreground">
                  {entries.length} movimiento{entries.length !== 1 ? "s" : ""}
                </span>
              </div>

              {/* Entries for this date */}
              <div className="space-y-2">
                {entries.map((entry) => (
                  <Card
                    key={entry.id}
                    className="transition-colors hover:bg-muted/30"
                  >
                    <CardContent className="flex items-center gap-4 py-4">
                      {/* Icon */}
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                          entry.type === "debt"
                            ? "bg-destructive/10"
                            : ""
                        }`}
                        style={entry.type === "payment" ? { backgroundColor: "rgba(34, 197, 94, 0.1)" } : undefined}
                      >
                        {entry.type === "debt" ? (
                          <ArrowUpCircle className="h-5 w-5 text-destructive" />
                        ) : (
                          <ArrowDownCircle className="h-5 w-5" style={{ color: "#16a34a" }} />
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-foreground truncate">
                            {entry.clientName}
                          </p>
                          <Badge
                            variant={entry.type === "debt" ? "destructive" : "default"}
                            className={`text-xs shrink-0 ${
                              entry.type === "payment" ? "bg-[#16a34a] text-white hover:bg-[#15803d]" : ""
                            }`}
                          >
                            {entry.type === "debt" ? "Deuda" : "Pago"}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground truncate mt-0.5">
                          {entry.description}
                        </p>
                      </div>

                      {/* Amount & Time */}
                      <div className="text-right shrink-0">
                        <p
                          className={`text-base font-bold ${
                            entry.type === "debt" ? "text-destructive" : ""
                          }`}
                          style={entry.type === "payment" ? { color: "#16a34a" } : undefined}
                        >
                          {entry.type === "debt" ? "+" : "-"}${entry.amount.toLocaleString()}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatTime(entry.date)} &middot; Saldo: ${entry.balanceAfter.toLocaleString()}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
