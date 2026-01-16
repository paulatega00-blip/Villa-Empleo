import { type Job } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Briefcase, MessageCircle, DollarSign, Clock } from "lucide-react";
import { motion } from "framer-motion";

interface JobCardProps {
  job: Job;
  index: number;
}

export function JobCard({ job, index }: JobCardProps) {
  const handleContact = () => {
    const message = `Hola, vi tu oferta de empleo "${job.title}" en VillaEmpleo y me gustaría tener más información.`;
    const url = `https://wa.me/${job.contact.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Card className="h-full flex flex-col group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-border/50 bg-card overflow-hidden">
        <CardHeader className="pb-3 space-y-2">
          <div className="flex justify-between items-start gap-4">
            <h3 className="font-display font-bold text-xl text-foreground leading-tight group-hover:text-primary transition-colors">
              {job.title}
            </h3>
            <Badge variant="secondary" className="shrink-0 font-medium">
              {job.type}
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="flex-grow space-y-4">
          <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed">
            {job.description}
          </p>
          
          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground pt-2">
            {job.pay && (
              <div className="flex items-center gap-1.5 px-2 py-1 bg-green-50 text-green-700 rounded-md font-medium dark:bg-green-900/20 dark:text-green-300">
                <DollarSign className="w-4 h-4" />
                <span>{job.pay}</span>
              </div>
            )}
            <div className="flex items-center gap-1.5 px-2 py-1 bg-secondary rounded-md">
              <Clock className="w-4 h-4" />
              <span>Publicado recientemente</span>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="pt-2">
          <Button 
            onClick={handleContact}
            className="w-full bg-green-600 hover:bg-green-700 text-white gap-2 font-semibold shadow-md shadow-green-600/20"
            size="lg"
          >
            <MessageCircle className="w-5 h-5" />
            Contactar por WhatsApp
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
