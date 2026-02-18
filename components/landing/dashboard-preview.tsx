"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, DollarSign, Users, AlertTriangle, TrendingUp } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

const mockClients = [
  { name: "Juan Perez", amount: 4500, days: 3, status: "green" },
  { name: "Maria Garcia", amount: 8200, days: 12, status: "yellow" },
  { name: "Carlos Lopez", amount: 15000, days: 25, status: "red" },
  { name: "Ana Martinez", amount: 2100, days: 1, status: "green" },
]

export function DashboardPreview() {
  return (
    <section id="demo" className="py-20 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
            Vista previa
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Asi de simple es tu panel de control
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Interfaz limpia, botones grandes, informacion clara
          </p>
        </div>

        {/* Dashboard Preview */}
        <div className="rounded-2xl bg-background border border-border shadow-2xl overflow-hidden">
          {/* Dashboard Header */}
          <div className="bg-primary px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-white/20 flex items-center justify-center">
                <DollarSign className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-semibold text-primary-foreground">NoTeOlvides</span>
            </div>
            <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Plus className="h-4 w-4 mr-1" />
              Nuevo Fiado
            </Button>
          </div>

          {/* Dashboard Content */}
          <div className="p-6">
            {/* KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <Card className="p-4 bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <DollarSign className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Deuda Total</p>
                    <p className="text-xl font-bold text-foreground">$29,800</p>
                  </div>
                </div>
              </Card>
              <Card className="p-4 bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Clientes</p>
                    <p className="text-xl font-bold text-foreground">24</p>
                  </div>
                </div>
              </Card>
              <Card className="p-4 bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">En riesgo</p>
                    <p className="text-xl font-bold text-foreground">3</p>
                  </div>
                </div>
              </Card>
              <Card className="p-4 bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-success" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Promedio</p>
                    <p className="text-xl font-bold text-foreground">$1,241</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Client List */}
            <div className="rounded-xl border border-border overflow-hidden">
              <div className="bg-muted/50 px-4 py-3 border-b border-border">
                <h3 className="font-semibold text-foreground">Lista de Morosos</h3>
              </div>
              <div className="divide-y divide-border">
                {mockClients.map((client, index) => (
                  <div key={index} className="px-4 py-3 flex items-center justify-between hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-3">
                      {/* Status indicator */}
                      <div className={`h-3 w-3 rounded-full ${
                        client.status === "green" ? "bg-success" :
                        client.status === "yellow" ? "bg-warning" :
                        "bg-destructive"
                      }`} />
                      <div>
                        <p className="font-medium text-foreground">{client.name}</p>
                        <p className="text-xs text-muted-foreground">Hace {client.days} dias</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`font-semibold ${
                        client.status === "red" ? "text-destructive" : "text-foreground"
                      }`}>
                        {formatCurrency(client.amount)}
                      </span>
                      <Button size="sm" variant="outline" className="h-8 bg-transparent">
                        Pago
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
