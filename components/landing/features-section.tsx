import { 
  Clock, 
  BarChart3, 
  Bell, 
  Smartphone, 
  Search, 
  Users,
  CircleDot,
  FileDown
} from "lucide-react"

const features = [
  {
    icon: Clock,
    title: "Registro en 10 segundos",
    description: "Nombre, monto, fecha. Solo eso. Sin formularios complicados.",
  },
  {
    icon: BarChart3,
    title: "Dashboard visual",
    description: "Graficos de deudas totales y por cliente. Todo de un vistazo.",
  },
  {
    icon: Bell,
    title: "Alertas suaves",
    description: "Te avisa cuando una deuda es vieja o supera el limite.",
  },
  {
    icon: Smartphone,
    title: "Multi-dispositivo",
    description: "Usalo en celular, tablet o PC. Siempre sincronizado.",
  },
  {
    icon: Search,
    title: "Busqueda rapida",
    description: "Encuentra cualquier cliente o monto al instante.",
  },
  {
    icon: Users,
    title: "Semaforo de clientes",
    description: "Verde: buen pagador. Amarillo: retrasado. Rojo: bloqueado.",
  },
  {
    icon: CircleDot,
    title: "Pagos parciales",
    description: "Registra abonos y ve el saldo pendiente en tiempo real.",
  },
  {
    icon: FileDown,
    title: "Exportar reportes",
    description: "Descarga tu lista de morosos en PDF o Excel.",
  },
]

export function FeaturesSection() {
  return (
    <section id="caracteristicas" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-medium text-secondary mb-4">
            Caracteristicas
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Todo lo que necesitas para controlar tu negocio
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Funciones pensadas para el mostrador. Rapidas, simples y sin vueltas.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group rounded-xl bg-card border border-border p-6 hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
