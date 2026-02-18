"use client"

import React from "react"

import { useState, useRef, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus, X, Check, User, DollarSign, FileText } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

interface QuickAddFormProps {
  isOpen: boolean
  onToggle: () => void
  onSubmit: (name: string, amount: number, notes: string) => void
  existingClients: string[]
}

const quickAmounts = [1000, 2000, 5000, 10000]

export function QuickAddForm({ isOpen, onToggle, onSubmit, existingClients }: QuickAddFormProps) {
  const [name, setName] = useState("")
  const [amount, setAmount] = useState("")
  const [notes, setNotes] = useState("")
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const nameInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen && nameInputRef.current) {
      nameInputRef.current.focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (name.length > 0) {
      const filtered = existingClients.filter(client => 
        client.toLowerCase().includes(name.toLowerCase())
      )
      setSuggestions(filtered.slice(0, 5))
      setShowSuggestions(filtered.length > 0)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }, [name, existingClients])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const numAmount = Number.parseFloat(amount)
    if (name.trim() && numAmount > 0) {
      onSubmit(name.trim(), numAmount, notes.trim())
      setName("")
      setAmount("")
      setNotes("")
    }
  }

  const handleSelectSuggestion = (suggestion: string) => {
    setName(suggestion)
    setShowSuggestions(false)
  }

  if (!isOpen) {
    return (
      <Button 
        onClick={onToggle}
        className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 py-6 text-base"
      >
        <Plus className="h-5 w-5 mr-2" />
        Nuevo Fiado
      </Button>
    )
  }

  return (
    <Card className="overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-primary">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-white/20 flex items-center justify-center">
            <Plus className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-primary-foreground">Registrar Nuevo Fiado</h2>
            <p className="text-sm text-primary-foreground/80">Completa los datos del cliente</p>
          </div>
        </div>
        <button 
          onClick={onToggle}
          className="p-2 rounded-lg hover:bg-white/20 text-primary-foreground transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Name field */}
          <div className="space-y-2 relative">
            <Label htmlFor="client-name" className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              Nombre del Cliente
            </Label>
            <Input
              ref={nameInputRef}
              id="client-name"
              placeholder="Juan Perez"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              className="text-base"
            />
            {/* Autocomplete suggestions */}
            {showSuggestions && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-10 overflow-hidden">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    type="button"
                    className="w-full px-3 py-2 text-left text-sm hover:bg-muted transition-colors"
                    onClick={() => handleSelectSuggestion(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Amount field */}
          <div className="space-y-2">
            <Label htmlFor="amount" className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              Monto Fiado
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
              <Input
                id="amount"
                type="number"
                placeholder="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-8 text-base"
                min="1"
                step="1"
              />
            </div>
            {/* Quick amounts */}
            <div className="flex gap-1 flex-wrap">
              {quickAmounts.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setAmount(value.toString())}
                  className={`px-2 py-1 text-xs rounded border transition-colors ${
                    amount === value.toString() 
                      ? "bg-primary text-primary-foreground border-primary" 
                      : "bg-muted/50 text-muted-foreground border-border hover:bg-muted"
                  }`}
                >
                  {formatCurrency(value)}
                </button>
              ))}
            </div>
          </div>

          {/* Notes field */}
          <div className="space-y-2">
            <Label htmlFor="notes" className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-muted-foreground" />
              Notas (opcional)
            </Label>
            <Textarea
              id="notes"
              placeholder="Ej: Paga los viernes..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="resize-none h-[42px] min-h-[42px]"
              rows={1}
            />
          </div>

          {/* Submit button */}
          <div className="flex items-end">
            <Button 
              type="submit" 
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 py-5"
              disabled={!name.trim() || !amount || Number.parseFloat(amount) <= 0}
            >
              <Check className="h-5 w-5 mr-2" />
              Registrar Fiado
            </Button>
          </div>
        </div>
      </form>
    </Card>
  )
}
