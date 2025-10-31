import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { sessions } from "@/lib/data";
import { cn } from "@/lib/utils";

const timeSlots = Array.from({ length: 10 }, (_, i) => `${i + 8}:00`); // 8am to 5pm
const days = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];

// Mock function to check if a slot is booked
const isBooked = (day: string, time: string) => {
  // This is a mock. In a real app, you'd check against actual session data.
  return sessions.some((session) => {
    const sessionDate = new Date(session.dateTime);
    const sessionDay = sessionDate.toLocaleString("es-ES", {
      weekday: "long",
    });
    const sessionTime = sessionDate.getHours();
    return (
      sessionDay.charAt(0).toUpperCase() + sessionDay.slice(1) === day &&
      sessionTime === parseInt(time.split(":")[0])
    );
  });
};

export default function SchedulePage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-bold">Horario Semanal</h1>
        <p className="text-muted-foreground">
          Consulta los huecos disponibles y tus sesiones programadas.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Disponibilidad de Tutorías</CardTitle>
          <CardDescription>
            Este calendario muestra todas las sesiones de tutoría programadas
            para esta semana. Los tutores pueden bloquear los horarios no
            disponibles.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-6 border-t border-l">
            <div className="border-b border-r p-2 font-semibold text-center bg-muted">
              Hora
            </div>
            {days.map((day) => (
              <div
                key={day}
                className="border-b border-r p-2 font-semibold text-center bg-muted"
              >
                {day}
              </div>
            ))}

            {timeSlots.map((time) => (
              <>
                <div
                  key={time}
                  className="border-b border-r p-2 font-semibold text-center bg-muted"
                >
                  {time}
                </div>
                {days.map((day) => {
                  const booked = isBooked(day, time);
                  const bookedSession = booked
                    ? sessions.find((session) => {
                        const sessionDate = new Date(session.dateTime);
                        const sessionDay = sessionDate.toLocaleString("es-ES", {
                          weekday: "long",
                        });
                        return (
                          sessionDay.charAt(0).toUpperCase() +
                            sessionDay.slice(1) ===
                            day &&
                          sessionDate.getHours() === parseInt(time.split(":")[0])
                        );
                      })
                    : null;

                  return (
                    <div
                      key={`${day}-${time}`}
                      className={cn(
                        "h-20 border-b border-r p-2 text-xs relative flex flex-col justify-start items-start",
                        booked
                          ? "bg-primary/20"
                          : "bg-background hover:bg-accent/50 cursor-pointer transition-colors"
                      )}
                    >
                      {booked && bookedSession ? (
                        <div className="bg-primary text-primary-foreground rounded-lg p-2 w-full h-full text-center flex flex-col justify-center">
                          <p className="font-bold">{bookedSession.subject}</p>
                          <p className="text-xs">Reservado</p>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">
                          Disponible
                        </span>
                      )}
                    </div>
                  );
                })}
              </>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}