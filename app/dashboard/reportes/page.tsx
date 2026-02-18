"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts"
import { Download, TrendingUp, TrendingDown, Users, DollarSign } from "lucide-react"
import { formatCurrency, formatNumber } from "@/lib/utils"

// Mock data for charts
const topMorosos = [
  { name: "Carlos L.", amount: 15000 },
  { name: "Diego F.", amount: 12500 },
  { name: "Maria G.", amount: 8200 },
  { name: "Pedro S.", amount: 6800 },
  { name: "Juan P.", amount: 4500 },
  { name: "Laura R.", amount: 3400 },
  { name: "Ana M.", amount: 2100 },
  { name: "Sofia R.", amount: 1800 },
]

const deudaEvolucion = [
  { date: "1 Ene", total: 42000 },
  { date: "8 Ene", total: 45500 },
  { date: "15 Ene", total: 48200 },
  { date: "22 Ene", total: 44800 },
  { date: "29 Ene", total: 51300 },
  { date: "5 Feb", total: 49800 },
  { date: "12 Feb", total: 54300 },
]

const statusDistribution = [
  { name: "Buenos pagadores", value: 12, color: "#4ade80" },
  { name: "Retrasados", value: 8, color: "#fbbf24" },
  { name: "Bloqueados", value: 4, color: "#f87171" },
]

const monthlyStats = [
  { month: "Oct", fiados: 28500, pagos: 22000 },
  { month: "Nov", fiados: 32000, pagos: 28500 },
  { month: "Dic", fiados: 45000, pagos: 38000 },
  { month: "Ene", fiados: 38000, pagos: 31000 },
]

const tooltipStyle = {
  backgroundColor: "white",
  border: "1px solid #e5e7eb",
  borderRadius: "8px",
  padding: "8px 12px",
}

export default function ReportesPage() {
  const totalDeuda = 54300
  const clientesActivos = 24
  const deudaPromedio = Math.round(totalDeuda / clientesActivos)
  const crecimientoMensual = 12.5

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Reportes</h1>
          <p className="text-muted-foreground">Analisis y estadisticas de tu negocio</p>
        </div>
        <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
          <Download className="h-4 w-4 mr-2" />
          Exportar Reporte
        </Button>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <DollarSign className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Deuda Total</p>
              <p className="text-xl font-bold text-foreground">{formatCurrency(totalDeuda)}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-secondary/10 flex items-center justify-center">
              <Users className="h-5 w-5 text-secondary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Clientes Activos</p>
              <p className="text-xl font-bold text-foreground">{clientesActivos}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-accent-foreground" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Promedio/Cliente</p>
              <p className="text-xl font-bold text-foreground">{formatCurrency(deudaPromedio)}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${
              crecimientoMensual > 0 ? "bg-destructive/10" : "bg-green-500/10"
            }`}>
              {crecimientoMensual > 0 ? (
                <TrendingUp className="h-5 w-5 text-destructive" />
              ) : (
                <TrendingDown className="h-5 w-5 text-green-600" />
              )}
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Crecimiento Mensual</p>
              <p className={`text-xl font-bold ${crecimientoMensual > 0 ? "text-destructive" : "text-green-600"}`}>
                {crecimientoMensual > 0 ? "+" : ""}{crecimientoMensual}%
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Morosos Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Top 10 Clientes Morosos</CardTitle>
            <CardDescription>Clientes con mayor deuda acumulada</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={topMorosos}
                  layout="vertical"
                  margin={{ top: 5, right: 30, left: 60, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                  <XAxis type="number" tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
                  <YAxis type="category" dataKey="name" width={60} />
                  <Tooltip 
                    formatter={(value: number) => [formatCurrency(value), "Deuda"]}
                    contentStyle={tooltipStyle}
                  />
                  <Bar 
                    dataKey="amount" 
                    fill="#2A5C99"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Debt Evolution Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Evolucion de Deuda Total</CardTitle>
            <CardDescription>Ultimos 30 dias</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={deudaEvolucion}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
                  <Tooltip 
                    formatter={(value: number) => [formatCurrency(value), "Deuda Total"]}
                    contentStyle={tooltipStyle}
                  />
                  <Line
                    type="monotone"
                    dataKey="total"
                    stroke="#7E57C2"
                    strokeWidth={3}
                    dot={{ fill: "#7E57C2", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Distribucion por Estado</CardTitle>
            <CardDescription>Semaforo de clientes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number, name: string) => [`${value} clientes`, name]}
                    contentStyle={tooltipStyle}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {statusDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Comparison */}
        <Card>
          <CardHeader>
            <CardTitle>Fiados vs Pagos Mensuales</CardTitle>
            <CardDescription>Comparacion de los ultimos 4 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={monthlyStats}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
                  <Tooltip 
                    formatter={(value: number) => [formatCurrency(value)]}
                    contentStyle={tooltipStyle}
                  />
                  <Legend />
                  <Bar dataKey="fiados" fill="#FF6B35" radius={[4, 4, 0, 0]} name="Fiados" />
                  <Bar dataKey="pagos" fill="#FFD700" radius={[4, 4, 0, 0]} name="Pagos" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
