import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Search, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background relative overflow-hidden">
      {/* Decorative gradient blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <main className="flex-1 flex flex-col items-center justify-center p-6 relative z-10 text-center max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-8"
        >
          {/* Logo / Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-white/10 border border-border shadow-sm backdrop-blur-sm mb-4">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            <span className="text-sm font-medium text-foreground/80">
              Conectando Villa del Rosario
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-foreground text-balance">
            Villa<span className="text-primary">Empleo</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            La forma más rápida y sencilla de conectar personas que buscan trabajo con quienes necesitan contratar en nuestro municipio.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 w-full max-w-md mx-auto sm:max-w-none">
            <Link href="/post-job" className="w-full sm:w-auto">
              <Button 
                size="xl" 
                className="w-full sm:w-auto text-lg px-8 py-6 rounded-2xl shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all hover:-translate-y-1 font-bold"
              >
                <Briefcase className="mr-2 h-5 w-5" />
                Quiero Contratar
              </Button>
            </Link>

            <Link href="/jobs" className="w-full sm:w-auto">
              <Button 
                variant="outline" 
                size="xl" 
                className="w-full sm:w-auto text-lg px-8 py-6 rounded-2xl border-2 hover:bg-secondary/50 transition-all font-semibold"
              >
                <Search className="mr-2 h-5 w-5" />
                Busco Empleo
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Features / Benefits Grid (Subtle) */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 w-full text-left"
        >
          {[
            { title: "Sin Registro", desc: "Publica y busca sin crear cuentas ni contraseñas." },
            { title: "Contacto Directo", desc: "Conecta inmediatamente a través de WhatsApp." },
            { title: "100% Local", desc: "Enfocado exclusivamente en nuestra comunidad." },
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/50 dark:bg-white/5 border border-border/50 backdrop-blur-sm">
              <h3 className="font-bold text-lg mb-2 text-foreground">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </main>

      <footer className="py-6 text-center text-sm text-muted-foreground relative z-10">
        <p>© {new Date().getFullYear()} VillaEmpleo. Hecho con ❤️ para Villa del Rosario.</p>
      </footer>
    </div>
  );
}
