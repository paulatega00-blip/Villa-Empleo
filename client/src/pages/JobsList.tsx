import { useJobs } from "@/hooks/use-jobs";
import { JobCard } from "@/components/JobCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { ChevronLeft, PlusCircle, Briefcase } from "lucide-react";

export default function JobsList() {
  const { data: jobs, isLoading, isError } = useJobs();

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md px-4 py-4 md:px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="-ml-2 hover:bg-secondary">
                <ChevronLeft className="h-6 w-6" />
              </Button>
            </Link>
            <h1 className="text-xl md:text-2xl font-display font-bold text-foreground">
              Empleos Disponibles
            </h1>
          </div>
          
          <Link href="/post-job">
            <Button size="sm" className="hidden md:flex font-semibold shadow-md shadow-primary/20">
              <PlusCircle className="mr-2 h-4 w-4" />
              Publicar Empleo
            </Button>
            <Button size="icon" className="md:hidden rounded-full shadow-md">
              <PlusCircle className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-4 md:p-8">
        
        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-[300px] rounded-2xl border p-6 space-y-4">
                <div className="flex justify-between">
                  <Skeleton className="h-8 w-1/2" />
                  <Skeleton className="h-6 w-20" />
                </div>
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <div className="pt-8">
                  <Skeleton className="h-12 w-full rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div className="text-center py-20">
            <p className="text-destructive font-semibold text-lg">Error al cargar los empleos.</p>
            <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
              Reintentar
            </Button>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && jobs?.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center px-4">
            <div className="bg-secondary p-6 rounded-full mb-6">
              <Briefcase className="w-12 h-12 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold font-display text-foreground mb-2">No hay empleos aún</h2>
            <p className="text-muted-foreground max-w-md mb-8">
              Sé el primero en publicar una oferta de trabajo en Villa del Rosario.
            </p>
            <Link href="/post-job">
              <Button size="lg" className="font-bold shadow-lg shadow-primary/20">
                <PlusCircle className="mr-2 h-5 w-5" />
                Publicar Ahora
              </Button>
            </Link>
          </div>
        )}

        {/* Jobs Grid */}
        {!isLoading && !isError && jobs && jobs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job, index) => (
              <JobCard key={job.id} job={job} index={index} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
