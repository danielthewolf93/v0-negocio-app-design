"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { 
  Search, 
  Filter, 
  Plus, 
  CreditCard, 
  MoreVertical,
  CircleDot,
  ArrowUpDown
} from "lucide-react"
import { type Client, type ClientStatus } from "@/lib/types"
import { formatCurrency } from "@/lib/utils"
import { PaymentModal } from "./payment-modal"

interface ClientListProps {
  clients: Client[]
  onAddDebt: (clientId: string, amount: number) => void
  onPayment: (clientId: string, amount: number) => void
  onUpdateStatus: (clientId: string, status: ClientStatus) => void
}

type FilterType = "all" | "green" | "yellow" | "red"
type SortType = "amount-desc" | "amount-asc" | "date-desc" | "date-asc" | "name"

export function ClientList({ clients, onAddDebt, onPayment, onUpdateStatus }: ClientListProps) {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<FilterType>("all")
  const [sort, setSort] = useState<SortType>("amount-desc")
  const [paymentModal, setPaymentModal] = useState<{ client: Client; type: "debt" | "payment" } | null>(null)

  const filteredClients = clients
    .filter(client => {
      const matchesSearch = client.name.toLowerCase().includes(search.toLowerCase())
      const matchesFilter = filter === "all" || client.status === filter
      return matchesSearch && matchesFilter
    })
    .sort((a, b) => {
      switch (sort) {
        case "amount-desc":
          return b.amount - a.amount
        case "amount-asc":
          return a.amount - b.amount
        case "date-desc":
          return new Date(b.lastDate).getTime() - new Date(a.lastDate).getTime()
        case "date-asc":
          return new Date(a.lastDate).getTime() - new Date(b.lastDate).getTime()
        case "name":
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

  const getDaysAgo = (date: Date) => {
    const now = new Date()
    const diff = Math.floor((now.getTime() - new Date(date).getTime()) / (1000 * 60 * 60 * 24))
    if (diff === 0) return "Hoy"
    if (diff === 1) return "Ayer"
    return `Hace ${diff} dias`
  }

  const getStatusLabel = (status: ClientStatus) => {
    switch (status) {
      case "green": return "Buen pagador"
      case "yellow": return "Retrasado"
      case "red": return "Bloqueado"
    }
  }

  return (
    <>
      <Card className="overflow-hidden">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Lista de Morosos</h2>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar cliente..."
                className="pl-9 w-full sm:w-[200px]"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setFilter("all")}>
                  Todos
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setFilter("green")}>
                  <span className="h-2 w-2 rounded-full bg-success mr-2" />
                  Buenos pagadores
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilter("yellow")}>
                  <span className="h-2 w-2 rounded-full bg-warning mr-2" />
                  Retrasados
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilter("red")}>
                  <span className="h-2 w-2 rounded-full bg-destructive mr-2" />
                  Bloqueados
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Sort */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <ArrowUpDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setSort("amount-desc")}>
                  Mayor deuda primero
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSort("amount-asc")}>
                  Menor deuda primero
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setSort("date-desc")}>
                  Mas recientes
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSort("date-asc")}>
                  Mas antiguos
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setSort("name")}>
                  Por nombre
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* List */}
        <div className="divide-y divide-border">
          {filteredClients.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-muted-foreground">No se encontraron clientes</p>
            </div>
          ) : (
            filteredClients.map((client) => (
              <div 
                key={client.id} 
                className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {/* Status indicator */}
                  <div className={`h-3 w-3 rounded-full shrink-0 ${
                    client.status === "green" ? "bg-success" :
                    client.status === "yellow" ? "bg-warning" :
                    "bg-destructive"
                  }`} />
                  
                  <div className="min-w-0">
                    <p className="font-medium text-foreground truncate">{client.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {getDaysAgo(client.lastDate)}
                      {client.notes && ` • ${client.notes}`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                  <span className={`font-semibold text-sm sm:text-base ${
                    client.status === "red" ? "text-destructive" : "text-foreground"
                  }`}>
                    {formatCurrency(client.amount)}
                  </span>

                  {/* Quick actions */}
                  <div className="flex items-center gap-1">
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="h-8 hidden sm:flex bg-transparent"
                      onClick={() => setPaymentModal({ client, type: "debt" })}
                    >
                      <Plus className="h-3.5 w-3.5 mr-1" />
                      Fiado
                    </Button>
                    <Button 
                      size="sm" 
                      className="h-8 bg-accent text-accent-foreground hover:bg-accent/90 hidden sm:flex"
                      onClick={() => setPaymentModal({ client, type: "payment" })}
                    >
                      <CreditCard className="h-3.5 w-3.5 mr-1" />
                      Pago
                    </Button>

                    {/* More options */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem 
                          className="sm:hidden"
                          onClick={() => setPaymentModal({ client, type: "debt" })}
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Nuevo Fiado
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          className="sm:hidden"
                          onClick={() => setPaymentModal({ client, type: "payment" })}
                        >
                          <CreditCard className="h-4 w-4 mr-2" />
                          Registrar Pago
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="sm:hidden" />
                        <DropdownMenuItem onClick={() => onUpdateStatus(client.id, "green")}>
                          <CircleDot className="h-4 w-4 mr-2 text-success" />
                          Marcar como buen pagador
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onUpdateStatus(client.id, "yellow")}>
                          <CircleDot className="h-4 w-4 mr-2 text-warning" />
                          Marcar como retrasado
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onUpdateStatus(client.id, "red")}>
                          <CircleDot className="h-4 w-4 mr-2 text-destructive" />
                          Bloquear (no fiar)
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary */}
        <div className="flex items-center justify-between p-4 bg-muted/50 border-t border-border">
          <span className="text-sm text-muted-foreground">
            {filteredClients.length} cliente{filteredClients.length !== 1 ? "s" : ""}
          </span>
          <span className="font-semibold text-foreground">
            Total: {formatCurrency(filteredClients.reduce((sum, c) => sum + c.amount, 0))}
          </span>
        </div>
      </Card>

      {/* Payment Modal */}
      {paymentModal && (
        <PaymentModal
          client={paymentModal.client}
          type={paymentModal.type}
          onClose={() => setPaymentModal(null)}
          onSubmit={(amount) => {
            if (paymentModal.type === "debt") {
              onAddDebt(paymentModal.client.id, amount)
            } else {
              onPayment(paymentModal.client.id, amount)
            }
            setPaymentModal(null)
          }}
        />
      )}
    </>
  )
}
