"use client"

import { useState } from "react"
import { KPICards } from "@/components/dashboard/kpi-cards"
import { ClientList } from "@/components/dashboard/client-list"
import { QuickAddForm } from "@/components/dashboard/quick-add-form"
import { type Client, type ClientStatus } from "@/lib/types"

// Mock data for demonstration
const initialClients: Client[] = [
  { id: "1", name: "Juan Perez", amount: 4500, lastDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), status: "green", notes: "Paga los viernes" },
  { id: "2", name: "Maria Garcia", amount: 8200, lastDate: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000), status: "yellow", notes: "" },
  { id: "3", name: "Carlos Lopez", amount: 15000, lastDate: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000), status: "red", notes: "Limite excedido" },
  { id: "4", name: "Ana Martinez", amount: 2100, lastDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), status: "green", notes: "Vecina del edificio" },
  { id: "5", name: "Pedro Sanchez", amount: 6800, lastDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), status: "yellow", notes: "" },
  { id: "6", name: "Laura Rodriguez", amount: 3400, lastDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), status: "green", notes: "Compra diario" },
  { id: "7", name: "Diego Fernandez", amount: 12500, lastDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000), status: "red", notes: "Llamar para cobrar" },
  { id: "8", name: "Sofia Ruiz", amount: 1800, lastDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), status: "green", notes: "" },
]

export default function DashboardPage() {
  const [clients, setClients] = useState<Client[]>(initialClients)
  const [showAddForm, setShowAddForm] = useState(false)

  const totalDebt = clients.reduce((sum, client) => sum + client.amount, 0)
  const clientsWithDebt = clients.length
  const averageDebt = clientsWithDebt > 0 ? Math.round(totalDebt / clientsWithDebt) : 0
  const atRiskClients = clients.filter(c => c.status === "red").length

  const handleAddClient = (name: string, amount: number, notes: string) => {
    const newClient: Client = {
      id: Date.now().toString(),
      name,
      amount,
      lastDate: new Date(),
      status: "green" as ClientStatus,
      notes,
    }
    setClients([newClient, ...clients])
    setShowAddForm(false)
  }

  const handleAddDebt = (clientId: string, amount: number) => {
    setClients(clients.map(client => {
      if (client.id === clientId) {
        const newAmount = client.amount + amount
        return { ...client, amount: newAmount, lastDate: new Date() }
      }
      return client
    }))
  }

  const handlePayment = (clientId: string, amount: number) => {
    setClients(clients.map(client => {
      if (client.id === clientId) {
        const newAmount = Math.max(0, client.amount - amount)
        return { ...client, amount: newAmount }
      }
      return client
    }).filter(client => client.amount > 0))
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
          <h1 className="text-2xl font-bold text-foreground">Panel de Control</h1>
          <p className="text-muted-foreground">Resumen de fiados y morosos de hoy</p>
        </div>
      </div>

      {/* Quick Add Form */}
      <QuickAddForm 
        isOpen={showAddForm}
        onToggle={() => setShowAddForm(!showAddForm)}
        onSubmit={handleAddClient}
        existingClients={clients.map(c => c.name)}
      />

      {/* KPI Cards */}
      <KPICards 
        totalDebt={totalDebt}
        clientsWithDebt={clientsWithDebt}
        atRiskClients={atRiskClients}
        averageDebt={averageDebt}
      />

      {/* Client List */}
      <ClientList 
        clients={clients}
        onAddDebt={handleAddDebt}
        onPayment={handlePayment}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  )
}
