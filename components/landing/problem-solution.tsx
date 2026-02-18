import { X, Check } from "lucide-react"

export function ProblemSolutionSection() {
  const problems = [
    "Clientes fiados que se olvidan de pagar",
    "Libreta de papel que se pierde o se moja",
    "Discusiones sobre montos y fechas",
    "No sabes cuanto te deben en total",
  ]

  const solutions = [
    "Registro digital ordenado y seguro",
    "Historial completo de cada cliente",
    "Alertas automaticas de deudas viejas",
    "Dashboard con el total de deuda al instante",
  ]

  return (
    <section className="py-20 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Del caos al control total
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Deja atras los problemas del papel y pasa a un sistema moderno
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Problems */}
          <div className="rounded-2xl bg-destructive/5 border border-destructive/20 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10">
                <X className="h-5 w-5 text-destructive" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Antes de NoTeOlvides</h3>
            </div>
            <ul className="space-y-4">
              {problems.map((problem, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-destructive/10 mt-0.5">
                    <X className="h-3.5 w-3.5 text-destructive" />
                  </div>
                  <span className="text-muted-foreground">{problem}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="rounded-2xl bg-success/5 border border-success/20 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success/10">
                <Check className="h-5 w-5 text-success" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Con NoTeOlvides</h3>
            </div>
            <ul className="space-y-4">
              {solutions.map((solution, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success/10 mt-0.5">
                    <Check className="h-3.5 w-3.5 text-success" />
                  </div>
                  <span className="text-muted-foreground">{solution}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
