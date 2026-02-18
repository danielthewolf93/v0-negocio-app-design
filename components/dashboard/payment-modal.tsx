"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { X } from "lucide-react"
import { type Client } from "@/lib/types"
import { formatCurrency } from "@/lib/utils"

interface PaymentModalProps {
  client: Client
  type: "debt" | "payment"
  onClose: () => void
  onSubmit: (amount: number) => void
}

const quickAmounts = [500, 1000, 2000, 5000]

export function PaymentModal({ client, type, onClose, onSubmit }: PaymentModalProps) {
  const [amount, setAmount] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const numAmount = Number.parseFloat(amount)
    if (numAmount > 0) {
      onSubmit(numAmount)
    }
  }

  const handleQuickAmount = (value: number) => {
    setAmount(value.toString())
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative w-full max-w-md bg-card rounded-xl shadow-xl border border-border overflow-hidden">
        {/* Header */}
        <div className={`px-6 py-4 ${type === "debt" ? "bg-primary" : "bg-accent"}`}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className={`text-lg font-semibold ${type === "debt" ? "text-primary-foreground" : "text-accent-foreground"}`}>
                {type === "debt" ? "Nuevo Fiado" : "Registrar Pago"}
              </h2>
              <p className={`text-sm ${type === "debt" ? "text-primary-foreground/80" : "text-accent-foreground/80"}`}>
                {client.name}
              </p>
            </div>
            <button 
              onClick={onClose}
              className={`p-1 rounded-lg transition-colors ${
                type === "debt" 
                  ? "hover:bg-white/20 text-primary-foreground" 
                  : "hover:bg-black/10 text-accent-foreground"
              }`}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Current debt display */}
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <span className="text-sm text-muted-foreground">Deuda actual</span>
            <span className="text-lg font-semibold text-foreground">
              {formatCurrency(client.amount)}
            </span>
          </div>

          {/* Amount input */}
          <div className="space-y-2">
            <Label htmlFor="amount">
              {type === "debt" ? "Monto a fiar" : "Monto del pago"}
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
              <Input
                id="amount"
                type="number"
                placeholder="0"
                className="pl-8 text-lg"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="1"
                step="1"
                autoFocus
              />
            </div>
          </div>

          {/* Quick amounts */}
          <div className="space-y-2">
            <Label className="text-muted-foreground">Montos rapidos</Label>
            <div className="grid grid-cols-4 gap-2">
              {quickAmounts.map((value) => (
                <Button
                  key={value}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickAmount(value)}
                  className={amount === value.toString() ? "border-primary bg-primary/10" : ""}
                >
                  {formatCurrency(value)}
                </Button>
              ))}
            </div>
          </div>

          {/* Pay full amount option for payments */}
          {type === "payment" && client.amount > 0 && (
            <Button
              type="button"
              variant="outline"
              className="w-full bg-transparent"
              onClick={() => handleQuickAmount(client.amount)}
            >
              Pagar todo ({formatCurrency(client.amount)})
            </Button>
          )}

          {/* New total preview */}
          {amount && Number.parseFloat(amount) > 0 && (
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <span className="text-sm text-muted-foreground">Nueva deuda</span>
              <span className={`text-lg font-semibold ${
                type === "payment" ? "text-success" : "text-foreground"
              }`}>
                {formatCurrency(Math.max(0, type === "debt" 
                  ? client.amount + Number.parseFloat(amount) 
                  : client.amount - Number.parseFloat(amount)
                ))}
              </span>
            </div>
          )}

          {/* Submit button */}
          <Button 
            type="submit" 
            className={`w-full py-6 text-base ${
              type === "debt" 
                ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                : "bg-accent text-accent-foreground hover:bg-accent/90"
            }`}
            disabled={!amount || Number.parseFloat(amount) <= 0}
          >
            {type === "debt" ? "Registrar Fiado" : "Registrar Pago"}
          </Button>
        </form>
      </div>
    </div>
  )
}
