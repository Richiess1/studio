import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { sessions, users } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Video } from "lucide-react";
import Link from "next/link";

// For demonstration, we'll hardcode the student and their tutor.
const currentStudent = users.find((u) => u.role === "student")!;
const assignedTutor = users.find((u) => u.id === "tutor-1")!;
const studentSessions = sessions.filter(
  (s) => s.studentId === currentStudent.id
);
const tutorAvatar = PlaceHolderImages.find(
  (img) => img.id === assignedTutor.avatar
);

export default function DashboardPage() {
  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
        <Card className="sm:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="font-headline">
              ¡Bienvenido de nuevo, {currentStudent.name}!
            </CardTitle>
            <CardDescription className="max-w-lg text-balance leading-relaxed">
              Aquí tienes un resumen de tus actividades de tutoría. Sigue así y
              aprovecha al máximo tus sesiones.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button asChild>
              <Link href="/tutor-application">
                Conviértete en Tutor <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Tu Tutor</CardDescription>
            <CardTitle className="text-2xl font-bold flex items-center gap-3">
              <Avatar>
                <AvatarImage
                  src={tutorAvatar?.imageUrl}
                  alt={assignedTutor.name}
                  data-ai-hint={tutorAvatar?.imageHint}
                />
                <AvatarFallback>
                  {assignedTutor.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              {assignedTutor.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">
              Se especializa en {assignedTutor.subjects?.join(", ")}
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
              Enviar un Mensaje
            </Button>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Próxima Sesión</CardDescription>
            <CardTitle className="text-2xl font-bold">
              {new Date(studentSessions[0].dateTime).toLocaleDateString()}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">
              a las{" "}
              {new Date(studentSessions[0].dateTime).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}{" "}
              para {studentSessions[0].subject}
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full">
              <Video className="mr-2 h-4 w-4" /> Unirse a la Sesión
            </Button>
          </CardFooter>
        </Card>
      </div>
      <Card>
        <CardHeader className="px-7">
          <CardTitle>Próximas Sesiones</CardTitle>
          <CardDescription>
            Un resumen de tus sesiones de tutoría programadas.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asignatura</TableHead>
                <TableHead className="hidden sm:table-cell">Tutor</TableHead>
                <TableHead className="hidden sm:table-cell">Estado</TableHead>
                <TableHead className="hidden md:table-cell">Fecha</TableHead>
                <TableHead className="text-right">Hora</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {studentSessions.map((session) => {
                const tutor = users.find((u) => u.id === session.tutorId);
                return (
                  <TableRow key={session.id}>
                    <TableCell>
                      <div className="font-medium">{session.subject}</div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {tutor?.name}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <Badge
                        className="text-xs"
                        variant={
                          session.status === "Scheduled"
                            ? "secondary"
                            : "default"
                        }
                      >
                        {session.status === "Scheduled"
                          ? "Programada"
                          : session.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {new Date(session.dateTime).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      {new Date(session.dateTime).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}