"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { X, ArrowRight, ArrowLeft, Check, CreditCard, User, Mail, Lock, Phone, Store } from "lucide-react"

type Step = "register" | "plan" | "payment" | "success"

interface RegistrationModalProps {
  isOpen: boolean
  onClose: () => void
}

const plans = [
  {
    id: "monthly",
    name: "Mensual",
    price: 2.99,
    period: "/mes",
    description: "Pago mensual, cancela cuando quieras",
    popular: false,
  },
  {
    id: "annual",
    name: "Anual",
    price: 29.99,
    period: "/ano",
    description: "Ahorra 17% - equivale a $2.50/mes",
    popular: true,
  },
]

export function RegistrationModal({ isOpen, onClose }: RegistrationModalProps) {
  const [step, setStep] = useState<Step>("register")
  const [selectedPlan, setSelectedPlan] = useState("monthly")
  const [formData, setFormData] = useState({
    businessName: "",
    name: "",
    email: "",
    phone: "",
    password: "",
  })
  const [paymentData, setPaymentData] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    cardName: "",
  })
  const [isLoading, setIsLoading] = useState(false)

  if (!isOpen) return null

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    let formattedValue = value

    if (name === "cardNumber") {
      formattedValue = value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})/g, "$1 ").trim()
    } else if (name === "expiry") {
      formattedValue = value.replace(/\D/g, "").slice(0, 4).replace(/(\d{2})(\d)/, "$1/$2")
    } else if (name === "cvv") {
      formattedValue = value.replace(/\D/g, "").slice(0, 4)
    }

    setPaymentData((prev) => ({ ...prev, [name]: formattedValue }))
  }

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep("plan")
  }

  const handlePlanSelect = () => {
    setStep("payment")
  }

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)
    setStep("success")
  }

  const handleClose = () => {
    setStep("register")
    setFormData({
      businessName: "",
      name: "",
      email: "",
      phone: "",
      password: "",
    })
    setPaymentData({
      cardNumber: "",
      expiry: "",
      cvv: "",
      cardName: "",
    })
    setSelectedPlan("monthly")
    onClose()
  }

  const handleGoToDashboard = () => {
    handleClose()
    window.location.href = "/dashboard"
  }

  const selectedPlanDetails = plans.find((p) => p.id === selectedPlan)

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center gap-2 mb-6">
      {["register", "plan", "payment"].map((s, index) => (
        <React.Fragment key={s}>
          <div
            className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-colors ${
              step === s || (step === "success" && index < 3)
                ? "bg-primary text-primary-foreground"
                : step === "success" || 
                  (s === "register" && (step === "plan" || step === "payment")) ||
                  (s === "plan" && step === "payment")
                ? "bg-accent text-accent-foreground"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {(step === "success" || 
              (s === "register" && (step === "plan" || step === "payment")) ||
              (s === "plan" && step === "payment")) ? (
              <Check className="h-4 w-4" />
            ) : (
              index + 1
            )}
          </div>
          {index < 2 && (
            <div
              className={`w-12 h-0.5 ${
                (s === "register" && (step === "plan" || step === "payment" || step === "success")) ||
                (s === "plan" && (step === "payment" || step === "success"))
                  ? "bg-accent"
                  : "bg-muted"
              }`}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={handleClose} />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-card rounded-xl shadow-xl border border-border overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 px-6 py-4 bg-primary z-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-primary-foreground">
                {step === "register" && "Crear Cuenta"}
                {step === "plan" && "Elegir Plan"}
                {step === "payment" && "Metodo de Pago"}
                {step === "success" && "Registro Exitoso"}
              </h2>
              <p className="text-sm text-primary-foreground/80">
                {step === "register" && "Comienza tu prueba gratis de 14 dias"}
                {step === "plan" && "Selecciona tu plan despues de la prueba"}
                {step === "payment" && "No se cobrara hasta terminar la prueba"}
                {step === "success" && "Tu cuenta esta lista"}
              </p>
            </div>
            <button
              onClick={handleClose}
              className="p-1 rounded-lg hover:bg-white/20 text-primary-foreground transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {renderStepIndicator()}

          {/* Step 1: Registration */}
          {step === "register" && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="businessName" className="flex items-center gap-2">
                  <Store className="h-4 w-4" />
                  Nombre del negocio
                </Label>
                <Input
                  id="businessName"
                  name="businessName"
                  placeholder="Mi Kiosco"
                  value={formData.businessName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="name" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Tu nombre
                </Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Juan Perez"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Correo electronico
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="juan@ejemplo.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Telefono (opcional)
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+54 11 1234-5678"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="flex items-center gap-2">
                  <Lock className="h-4 w-4" />
                  Contrasena
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Minimo 6 caracteres"
                  value={formData.password}
                  onChange={handleInputChange}
                  minLength={6}
                  required
                />
              </div>

              <Button type="submit" className="w-full py-6 text-base bg-accent text-accent-foreground hover:bg-accent/90">
                Continuar
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Al registrarte, aceptas nuestros terminos de servicio y politica de privacidad.
              </p>
            </form>
          )}

          {/* Step 2: Plan Selection */}
          {step === "plan" && (
            <div className="space-y-4">
              <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
                <p className="text-sm text-foreground">
                  <span className="font-semibold">14 dias gratis</span> - Elige un plan ahora, pero no se te cobrara
                  hasta que termine tu prueba.
                </p>
              </div>

              <div className="space-y-3">
                {plans.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      selectedPlan === plan.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground">{plan.name}</span>
                          {plan.popular && (
                            <span className="px-2 py-0.5 text-xs font-medium bg-accent text-accent-foreground rounded-full">
                              Recomendado
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-bold text-foreground">${plan.price}</span>
                        <span className="text-sm text-muted-foreground">{plan.period}</span>
                      </div>
                    </div>
                    {selectedPlan === plan.id && (
                      <div className="mt-3 flex items-center gap-2 text-primary">
                        <Check className="h-4 w-4" />
                        <span className="text-sm font-medium">Seleccionado</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <div className="flex gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 py-6 bg-transparent"
                  onClick={() => setStep("register")}
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Atras
                </Button>
                <Button
                  type="button"
                  className="flex-1 py-6 text-base bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={handlePlanSelect}
                >
                  Continuar
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === "payment" && (
            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Plan seleccionado</span>
                  <span className="font-semibold text-foreground">
                    {selectedPlanDetails?.name} - ${selectedPlanDetails?.price}
                    {selectedPlanDetails?.period}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Se cobrara despues de los 14 dias de prueba gratis
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cardName" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Nombre en la tarjeta
                </Label>
                <Input
                  id="cardName"
                  name="cardName"
                  placeholder="JUAN PEREZ"
                  value={paymentData.cardName}
                  onChange={handlePaymentChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cardNumber" className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  Numero de tarjeta
                </Label>
                <Input
                  id="cardNumber"
                  name="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  value={paymentData.cardNumber}
                  onChange={handlePaymentChange}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry">Vencimiento</Label>
                  <Input
                    id="expiry"
                    name="expiry"
                    placeholder="MM/AA"
                    value={paymentData.expiry}
                    onChange={handlePaymentChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    name="cvv"
                    placeholder="123"
                    value={paymentData.cvv}
                    onChange={handlePaymentChange}
                    required
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 py-6 bg-transparent"
                  onClick={() => setStep("plan")}
                  disabled={isLoading}
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Atras
                </Button>
                <Button
                  type="submit"
                  className="flex-1 py-6 text-base bg-accent text-accent-foreground hover:bg-accent/90"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Procesando...
                    </span>
                  ) : (
                    <>
                      Iniciar Prueba Gratis
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <Lock className="h-3 w-3" />
                <span>Pago seguro con encriptacion SSL</span>
              </div>
            </form>
          )}

          {/* Step 4: Success */}
          {step === "success" && (
            <div className="text-center space-y-6 py-4">
              <div className="mx-auto w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                <Check className="h-8 w-8 text-accent-foreground" />
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground">Bienvenido a NoTeOlvides</h3>
                <p className="text-muted-foreground mt-2">
                  Tu cuenta ha sido creada exitosamente. Tienes 14 dias de prueba gratis para explorar todas las
                  funciones.
                </p>
              </div>

              <div className="p-4 bg-muted/50 rounded-lg text-left space-y-2">
                <p className="text-sm">
                  <span className="text-muted-foreground">Negocio:</span>{" "}
                  <span className="font-medium text-foreground">{formData.businessName}</span>
                </p>
                <p className="text-sm">
                  <span className="text-muted-foreground">Email:</span>{" "}
                  <span className="font-medium text-foreground">{formData.email}</span>
                </p>
                <p className="text-sm">
                  <span className="text-muted-foreground">Plan:</span>{" "}
                  <span className="font-medium text-foreground">
                    {selectedPlanDetails?.name} (despues de la prueba)
                  </span>
                </p>
              </div>

              <Button
                onClick={handleGoToDashboard}
                className="w-full py-6 text-base bg-accent text-accent-foreground hover:bg-accent/90"
              >
                Ir al Panel de Control
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
