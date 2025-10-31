import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowRight,
  BookOpenCheck,
  Bot,
  GanttChartSquare,
  Users,
} from "lucide-react";
import { Logo } from "@/components/logo";

export default function Home() {
  const features = [
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Registro Sencillo",
      description:
        "Los estudiantes pueden registrarse fácilmente para recibir tutorías, mientras que los estudiantes de último año calificados pueden postularse para convertirse en tutores.",
    },
    {
      icon: <Bot className="h-8 w-8 text-primary" />,
      title: "Emparejamiento con IA",
      description:
        "Nuestro sistema inteligente sugiere los mejores tutores para los estudiantes según la asignatura, la disponibilidad y las reseñas anteriores.",
    },
    {
      icon: <GanttChartSquare className="h-8 w-8 text-primary" />,
      title: "Paneles Personalizados",
      description:
        "Los estudiantes y tutores obtienen paneles dedicados para administrar horarios, ver asignaciones y seguir el progreso.",
    },
    {
      icon: <BookOpenCheck className="h-8 w-8 text-primary" />,
      title: "Supervisión Administrativa",
      description:
        "Un panel de administración completo para gestionar usuarios, aprobar tutores y garantizar la calidad.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <Logo />
            </Link>
          </div>
          <nav className="flex flex-1 items-center space-x-6 text-sm font-medium"></nav>
          <div className="flex items-center justify-end space-x-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Iniciar Sesión</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">
                Regístrate <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="container grid items-center gap-6 pb-8 pt-6 md:py-10">
          <div className="mx-auto flex max-w-[980px] flex-col items-center gap-2 text-center">
            <h1 className="font-headline text-3xl font-bold leading-tight tracking-tighter md:text-6xl">
              Desbloquea tu Potencial Académico con{" "}
              <span className="text-primary">TutorLink</span>
            </h1>
            <p className="max-w-[700px] text-lg text-muted-foreground">
              La plataforma de tutorías dedicada de tu universidad. Conecta con
              compañeros tutores, programa sesiones y destaca en tus estudios.
            </p>
          </div>
          <div className="mx-auto flex w-full max-w-sm items-center space-x-2">
            <Button asChild size="lg" className="w-full">
              <Link href="/signup">
                Comienza Gratis
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
        <section
          id="features"
          className="container space-y-6 bg-slate-50/50 py-8 md:py-12 lg:py-24"
        >
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold leading-[1.1] sm:text-3xl md:text-5xl">
              Características
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              TutorLink está repleto de funciones diseñadas para que las
              tutorías sean eficaces y accesibles para todos en la comunidad
              universitaria.
            </p>
          </div>
          <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
            {features.map((feature, i) => (
              <Card
                key={i}
                className="transition-transform hover:scale-105 hover:shadow-lg"
              >
                <CardHeader>
                  {feature.icon}
                  <CardTitle className="font-headline pt-2">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <footer className="py-6 md:px-8 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Construido por Tus Amigos en el Estudio.
          </p>
        </div>
      </footer>
    </div>
  );
}