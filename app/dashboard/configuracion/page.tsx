"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { 
  Store, 
  Bell, 
  Shield, 
  DollarSign,
  Save
} from "lucide-react"

export default function ConfiguracionPage() {
  const [businessName, setBusinessName] = useState("Mi Kiosco")
  const [ownerName, setOwnerName] = useState("Juan Dueno")
  const [debtLimit, setDebtLimit] = useState("10000")
  const [alertDays, setAlertDays] = useState("7")
  const [notifications, setNotifications] = useState(true)
  const [autoBlock, setAutoBlock] = useState(false)

  const handleSave = () => {
    // Save settings logic would go here
    alert("Configuracion guardada correctamente")
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Configuracion</h1>
        <p className="text-muted-foreground">Personaliza tu cuenta y preferencias</p>
      </div>

      {/* Business Info */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Store className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle>Informacion del Negocio</CardTitle>
              <CardDescription>Datos basicos de tu kiosco</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="business-name">Nombre del Negocio</Label>
              <Input
                id="business-name"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Mi Kiosco"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="owner-name">Nombre del Dueno</Label>
              <Input
                id="owner-name"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="Tu nombre"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Debt Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center">
              <DollarSign className="h-5 w-5 text-secondary" />
            </div>
            <div>
              <CardTitle>Limites de Fiado</CardTitle>
              <CardDescription>Configura los limites para tus clientes</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="debt-limit">Limite Maximo de Deuda ($)</Label>
              <Input
                id="debt-limit"
                type="number"
                value={debtLimit}
                onChange={(e) => setDebtLimit(e.target.value)}
                placeholder="10000"
              />
              <p className="text-xs text-muted-foreground">
                Se mostrara alerta cuando un cliente supere este monto
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="alert-days">Dias para Alerta de Retraso</Label>
              <Input
                id="alert-days"
                type="number"
                value={alertDays}
                onChange={(e) => setAlertDays(e.target.value)}
                placeholder="7"
              />
              <p className="text-xs text-muted-foreground">
                Cliente se marca como retrasado despues de estos dias
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <Bell className="h-5 w-5 text-accent-foreground" />
            </div>
            <div>
              <CardTitle>Notificaciones</CardTitle>
              <CardDescription>Configura las alertas del sistema</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Alertas de Deuda Alta</Label>
              <p className="text-sm text-muted-foreground">
                Recibir notificaciones cuando un cliente supere el limite
              </p>
            </div>
            <Switch
              checked={notifications}
              onCheckedChange={setNotifications}
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Bloqueo Automatico</Label>
              <p className="text-sm text-muted-foreground">
                Bloquear clientes automaticamente al superar el limite
              </p>
            </div>
            <Switch
              checked={autoBlock}
              onCheckedChange={setAutoBlock}
            />
          </div>
        </CardContent>
      </Card>

      {/* Security */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-destructive/10 flex items-center justify-center">
              <Shield className="h-5 w-5 text-destructive" />
            </div>
            <div>
              <CardTitle>Seguridad</CardTitle>
              <CardDescription>Protege tu cuenta</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="current-password">Contrasena Actual</Label>
              <Input
                id="current-password"
                type="password"
                placeholder="********"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-password">Nueva Contrasena</Label>
              <Input
                id="new-password"
                type="password"
                placeholder="********"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button 
          onClick={handleSave}
          className="bg-accent text-accent-foreground hover:bg-accent/90 px-8"
        >
          <Save className="h-4 w-4 mr-2" />
          Guardar Cambios
        </Button>
      </div>
    </div>
  )
}
