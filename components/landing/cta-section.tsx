"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Check } from "lucide-react"
import { RegistrationModal } from "./registration-modal"

const benefits = [
  "Sin tarjeta de credito",
  "Configuracion en 2 minutos",
  "Soporte en espanol",
]

export function CTASection() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <section id="precios" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-primary overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          </div>

          <div className="px-8 py-16 sm:px-16 sm:py-20 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground text-balance">
              Empieza a controlar tus fiados hoy
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Prueba NoTeOlvides gratis por 14 dias. Sin compromisos, sin letra chica.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-accent">
                    <Check className="h-3 w-3 text-accent-foreground" />
                  </div>
                  <span className="text-sm text-primary-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg" 
                className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 text-base px-8 py-6"
                onClick={() => setIsModalOpen(true)}
              >
                Probar Demo Gratis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto text-base px-8 py-6 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground bg-transparent"
                asChild
              >
                <Link href="#demo">
                  Ver demo primero
                </Link>
              </Button>
            </div>

            {/* Registration Modal */}
            <RegistrationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

            {/* Pricing hint */}
            <p className="mt-8 text-sm text-primary-foreground/60">
              Despues de la prueba: solo $2.99/mes para tu kiosco
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
