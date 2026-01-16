import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertJobSchema } from "@shared/schema";
import { type JobInput } from "@shared/routes";
import { useCreateJob } from "@/hooks/use-jobs";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChevronLeft, Loader2, Send } from "lucide-react";
import { motion } from "framer-motion";

export default function PostJob() {
  const [, setLocation] = useLocation();
  const createJob = useCreateJob();

  const form = useForm<JobInput>({
    resolver: zodResolver(insertJobSchema),
    defaultValues: {
      title: "",
      type: "Tiempo completo",
      pay: "",
      description: "",
      contact: "",
    },
  });

  const onSubmit = (data: JobInput) => {
    createJob.mutate(data, {
      onSuccess: () => {
        setLocation("/jobs");
      },
    });
  };

  return (
    <div className="min-h-screen bg-secondary/30 p-4 md:p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-2 mb-8">
          <Link href="/">
            <Button variant="ghost" size="icon" className="hover:bg-background/80">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-2xl font-display font-bold">Publicar nueva oferta</h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="border-none shadow-xl">
            <CardHeader className="bg-primary/5 pb-8 pt-6">
              <CardTitle className="text-2xl text-primary">Detalles del Empleo</CardTitle>
              <CardDescription>
                Completa la información para encontrar al candidato ideal en Villa del Rosario.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 md:p-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Cargo o Puesto</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Ej: Auxiliar Contable, Mesero, Vendedor..." 
                            className="h-12 text-lg bg-background"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-semibold">Tipo de Trabajo</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="h-12 bg-background">
                                <SelectValue placeholder="Selecciona el tipo" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Tiempo completo">Tiempo completo</SelectItem>
                              <SelectItem value="Medio tiempo">Medio tiempo</SelectItem>
                              <SelectItem value="Por días">Por días</SelectItem>
                              <SelectItem value="Por horas">Por horas</SelectItem>
                              <SelectItem value="Remoto">Remoto</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="pay"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-semibold">
                            Pago <span className="text-muted-foreground font-normal text-sm">(Opcional)</span>
                          </FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Ej: $1.300.000, A convenir..." 
                              className="h-12 bg-background"
                              {...field}
                              value={field.value || ""} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Descripción</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Describe las responsabilidades, requisitos y horarios..." 
                            className="min-h-[120px] resize-none bg-background text-base"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="contact"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">WhatsApp o Teléfono</FormLabel>
                        <FormControl>
                          <Input 
                            type="tel" 
                            placeholder="Ej: 3101234567" 
                            className="h-12 text-lg bg-background"
                            {...field} 
                          />
                        </FormControl>
                        <FormDescription>
                          Los candidatos te contactarán directamente a este número.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="pt-4">
                    <Button 
                      type="submit" 
                      className="w-full h-14 text-lg font-bold rounded-xl shadow-lg shadow-primary/25 transition-all hover:-translate-y-1 hover:shadow-xl"
                      disabled={createJob.isPending}
                    >
                      {createJob.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Publicando...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-5 w-5" />
                          Publicar Oferta
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
