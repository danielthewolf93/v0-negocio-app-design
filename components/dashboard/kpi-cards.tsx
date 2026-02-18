import { Card } from "@/components/ui/card"
import { DollarSign, Users, AlertTriangle, TrendingUp } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

interface KPICardsProps {
  totalDebt: number
  clientsWithDebt: number
  atRiskClients: number
  averageDebt: number
}

export function KPICards({ totalDebt, clientsWithDebt, atRiskClients, averageDebt }: KPICardsProps) {
  const kpis = [
    {
      label: "Deuda Total",
      value: formatCurrency(totalDebt),
      icon: DollarSign,
      color: "primary",
    },
    {
      label: "Clientes con Deuda",
      value: clientsWithDebt.toString(),
      icon: Users,
      color: "secondary",
    },
    {
      label: "En Riesgo",
      value: atRiskClients.toString(),
      icon: AlertTriangle,
      color: "destructive",
    },
    {
      label: "Deuda Promedio",
      value: formatCurrency(averageDebt),
      icon: TrendingUp,
      color: "success",
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi) => (
        <Card key={kpi.label} className="p-4 lg:p-6">
          <div className="flex items-center gap-3 lg:gap-4">
            <div className={`h-10 w-10 lg:h-12 lg:w-12 rounded-xl flex items-center justify-center shrink-0 ${
              kpi.color === "primary" ? "bg-primary/10" :
              kpi.color === "secondary" ? "bg-secondary/10" :
              kpi.color === "destructive" ? "bg-destructive/10" :
              "bg-success/10"
            }`}>
              <kpi.icon className={`h-5 w-5 lg:h-6 lg:w-6 ${
                kpi.color === "primary" ? "text-primary" :
                kpi.color === "secondary" ? "text-secondary" :
                kpi.color === "destructive" ? "text-destructive" :
                "text-success"
              }`} />
            </div>
            <div>
              <p className="text-xs lg:text-sm text-muted-foreground">{kpi.label}</p>
              <p className="text-xl lg:text-2xl font-bold text-foreground">{kpi.value}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
