import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { tutorApplications, users, subjects } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Check, X } from "lucide-react";

export default function AdminPage() {
  return (
    <Tabs defaultValue="applications">
      <div className="flex items-center">
        <TabsList>
          <TabsTrigger value="applications">Solicitudes de Tutor</TabsTrigger>
          <TabsTrigger value="users">Usuarios</TabsTrigger>
          <TabsTrigger value="subjects">Asignaturas</TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="applications">
        <Card>
          <CardHeader>
            <CardTitle>Solicitudes de Tutor</CardTitle>
            <CardDescription>
              Revisa y aprueba o rechaza las solicitudes de estudiantes que
              quieren convertirse en tutores.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Estudiante</TableHead>
                  <TableHead>Asignaturas</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tutorApplications.map((app) => {
                  const student = users.find((u) => u.id === app.studentId);
                  const studentAvatar = PlaceHolderImages.find(
                    (img) => img.id === student?.avatar
                  );
                  return (
                    <TableRow key={app.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage
                              src={studentAvatar?.imageUrl}
                              alt={student?.name}
                              data-ai-hint={studentAvatar?.imageHint}
                            />
                            <AvatarFallback>
                              {student?.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{student?.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {student?.email}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{app.subjects.join(", ")}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            app.status === "pending"
                              ? "secondary"
                              : app.status === "approved"
                              ? "default"
                              : "destructive"
                          }
                        >
                          {app.status === "pending"
                            ? "Pendiente"
                            : app.status === "approved"
                            ? "Aprobado"
                            : "Rechazado"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {app.status === "pending" && (
                          <div className="flex gap-2 justify-end">
                            <Button variant="outline" size="icon">
                              <Check className="h-4 w-4" />
                              <span className="sr-only">Aprobar</span>
                            </Button>
                            <Button variant="destructive" size="icon">
                              <X className="h-4 w-4" />
                              <span className="sr-only">Rechazar</span>
                            </Button>
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="users">
        <Card>
          <CardHeader>
            <CardTitle>Usuarios</CardTitle>
            <CardDescription>
              Gestiona todos los usuarios de la plataforma.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Rol</TableHead>
                  <TableHead>Año</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => {
                  const userAvatar = PlaceHolderImages.find(
                    (img) => img.id === user.avatar
                  );
                  return (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage
                              src={userAvatar?.imageUrl}
                              alt={user.name}
                              data-ai-hint={userAvatar?.imageHint}
                            />
                            <AvatarFallback>
                              {user.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            user.role === "admin" ? "destructive" : "secondary"
                          }
                        >
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>{user.year}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="subjects">
        <Card>
          <CardHeader>
            <CardTitle>Asignaturas</CardTitle>
            <CardDescription>
              Gestiona todas las asignaturas de tutoría disponibles.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre de la Asignatura</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subjects.map((subject) => (
                  <TableRow key={subject.id}>
                    <TableCell className="font-medium">{subject.name}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        Editar
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}