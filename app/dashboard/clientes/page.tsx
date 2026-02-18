"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Search, 
  Plus,
  User,
  Calendar,
  DollarSign,
  FileText,
  CircleDot
} from "lucide-react"
import { type Client, type ClientStatus } from "@/lib/types"
import { formatCurrency } from "@/lib/utils"
import { PaymentModal } from "@/components/dashboard/payment-modal"

// Mock data
const initialClients: Client[] = [
  { id: "1", name: "Juan Perez", amount: 4500, lastDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), status: "green", notes: "Paga los viernes" },
  { id: "2", name: "Maria Garcia", amount: 8200, lastDate: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000), status: "yellow", notes: "" },
  { id: "3", name: "Carlos Lopez", amount: 15000, lastDate: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000), status: "red", notes: "Limite excedido" },
  { id: "4", name: "Ana Martinez", amount: 2100, lastDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), status: "green", notes: "Vecina del edificio" },
  { id: "5", name: "Pedro Sanchez", amount: 6800, lastDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), status: "yellow", notes: "" },
  { id: "6", name: "Laura Rodriguez", amount: 3400, lastDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), status: "green", notes: "Compra diario" },
]

export default function ClientesPage() {
  const [clients, setClients] = useState<Client[]>(initialClients)
  const [search, setSearch] = useState("")
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)
  const [paymentModal, setPaymentModal] = useState<{ client: Client; type: "debt" | "payment" } | null>(null)

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(search.toLowerCase())
  )

  const getDaysAgo = (date: Date) => {
    const now = new Date()
    const diff = Math.floor((now.getTime() - new Date(date).getTime()) / (1000 * 60 * 60 * 24))
    if (diff === 0) return "Hoy"
    if (diff === 1) return "Ayer"
    return `Hace ${diff} dias`
  }

  const getStatusConfig = (status: ClientStatus) => {
    switch (status) {
      case "green":
        return { label: "Buen pagador", color: "bg-success", textColor: "text-success" }
      case "yellow":
        return { label: "Retrasado", color: "bg-warning", textColor: "text-warning" }
      case "red":
        return { label: "Bloqueado", color: "bg-destructive", textColor: "text-destructive" }
    }
  }

  const handlePayment = (clientId: string, amount: number) => {
    setClients(clients.map(client => {
      if (client.id === clientId) {
        const newAmount = Math.max(0, client.amount - amount)
        return { ...client, amount: newAmount }
      }
      return client
    }).filter(client => client.amount > 0))
    setSelectedClient(null)
  }

  const handleAddDebt = (clientId: string, amount: number) => {
    setClients(clients.map(client => {
      if (client.id === clientId) {
        return { ...client, amount: client.amount + amount, lastDate: new Date() }
      }
      return client
    }))
  }

  const handleUpdateStatus = (clientId: string, status: ClientStatus) => {
    setClients(clients.map(client => {
      if (client.id === clientId) {
        return { ...client, status }
      }
      return client
    }))
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Clientes</h1>
          <p className="text-muted-foreground">Gestiona la informacion de tus clientes</p>
        </div>
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Cliente
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Buscar cliente..."
          className="pl-10"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Client Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredClients.map((client) => {
          const statusConfig = getStatusConfig(client.status)
          return (
            <Card 
              key={client.id} 
              className="p-5 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedClient(client)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{client.name}</h3>
                    <div className="flex items-center gap-1.5">
                      <div className={`h-2 w-2 rounded-full ${statusConfig.color}`} />
                      <span className={`text-xs ${statusConfig.textColor}`}>{statusConfig.label}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                    <DollarSign className="h-3.5 w-3.5" />
                    Deuda total
                  </span>
                  <span className={`font-semibold ${client.status === "red" ? "text-destructive" : "text-foreground"}`}>
                    {formatCurrency(client.amount)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    Ultimo fiado
                  </span>
                  <span className="text-sm text-foreground">{getDaysAgo(client.lastDate)}</span>
                </div>
                {client.notes && (
                  <div className="flex items-start gap-1.5 pt-2 border-t border-border">
                    <FileText className="h-3.5 w-3.5 text-muted-foreground mt-0.5" />
                    <span className="text-xs text-muted-foreground">{client.notes}</span>
                  </div>
                )}
              </div>

              <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="flex-1 bg-transparent"
                  onClick={(e) => {
                    e.stopPropagation()
                    setPaymentModal({ client, type: "debt" })
                  }}
                >
                  <Plus className="h-3.5 w-3.5 mr-1" />
                  Fiado
                </Button>
                <Button 
                  size="sm" 
                  className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={(e) => {
                    e.stopPropagation()
                    setPaymentModal({ client, type: "payment" })
                  }}
                >
                  Pago
                </Button>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Client Detail Modal */}
      {selectedClient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSelectedClient(null)} />
          <Card className="relative w-full max-w-lg overflow-hidden">
            <div className="bg-primary px-6 py-4">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-white/20 flex items-center justify-center">
                  <User className="h-7 w-7 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-primary-foreground">{selectedClient.name}</h2>
                  <p className="text-primary-foreground/80">{getStatusConfig(selectedClient.status).label}</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">Deuda Total</p>
                  <p className="text-2xl font-bold text-foreground">{formatCurrency(selectedClient.amount)}</p>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">Ultimo Fiado</p>
                  <p className="text-2xl font-bold text-foreground">{getDaysAgo(selectedClient.lastDate)}</p>
                </div>
              </div>

              {selectedClient.notes && (
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Notas</p>
                  <p className="text-foreground">{selectedClient.notes}</p>
                </div>
              )}

              {/* Status buttons */}
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Cambiar estado</p>
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    variant={selectedClient.status === "green" ? "default" : "outline"}
                    className={selectedClient.status === "green" ? "bg-success text-success-foreground" : ""}
                    onClick={() => handleUpdateStatus(selectedClient.id, "green")}
                  >
                    <CircleDot className="h-3.5 w-3.5 mr-1" />
                    Buen pagador
                  </Button>
                  <Button 
                    size="sm" 
                    variant={selectedClient.status === "yellow" ? "default" : "outline"}
                    className={selectedClient.status === "yellow" ? "bg-warning text-warning-foreground" : ""}
                    onClick={() => handleUpdateStatus(selectedClient.id, "yellow")}
                  >
                    <CircleDot className="h-3.5 w-3.5 mr-1" />
                    Retrasado
                  </Button>
                  <Button 
                    size="sm" 
                    variant={selectedClient.status === "red" ? "default" : "outline"}
                    className={selectedClient.status === "red" ? "bg-destructive text-destructive-foreground" : ""}
                    onClick={() => handleUpdateStatus(selectedClient.id, "red")}
                  >
                    <CircleDot className="h-3.5 w-3.5 mr-1" />
                    Bloqueado
                  </Button>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-border">
                <Button 
                  variant="outline" 
                  className="flex-1 bg-transparent"
                  onClick={() => {
                    setSelectedClient(null)
                    setPaymentModal({ client: selectedClient, type: "debt" })
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Nuevo Fiado
                </Button>
                <Button 
                  className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={() => {
                    setSelectedClient(null)
                    setPaymentModal({ client: selectedClient, type: "payment" })
                  }}
                >
                  Registrar Pago
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Payment Modal */}
      {paymentModal && (
        <PaymentModal
          client={paymentModal.client}
          type={paymentModal.type}
          onClose={() => setPaymentModal(null)}
          onSubmit={(amount) => {
            if (paymentModal.type === "debt") {
              handleAddDebt(paymentModal.client.id, amount)
            } else {
              handlePayment(paymentModal.client.id, amount)
            }
            setPaymentModal(null)
          }}
        />
      )}
    </div>
  )
}
