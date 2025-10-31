"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { subjects } from "@/lib/data";
import { Check } from "lucide-react";

const applicationFormSchema = z.object({
  subjects: z
    .array(z.string())
    .refine((value) => value.some((item) => item), {
      message: "Tienes que seleccionar al menos una asignatura.",
    }),
  statement: z
    .string()
    .min(50, {
      message: "Tu declaración debe tener al menos 50 caracteres.",
    })
    .max(500, {
      message: "Tu declaración no debe tener más de 500 caracteres.",
    }),
});

type ApplicationFormValues = z.infer<typeof applicationFormSchema>;

// This can come from your database or API.
const defaultValues: Partial<ApplicationFormValues> = {
  subjects: [],
  statement: "",
};

export default function TutorApplicationPage() {
  const { toast } = useToast();

  const form = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationFormSchema),
    defaultValues,
  });

  function onSubmit(data: ApplicationFormValues) {
    toast({
      title: "¡Solicitud Enviada!",
      description: (
        <div className="mt-2 w-[340px] rounded-md bg-slate-950 p-4 text-white">
          <p className="text-lg font-semibold">Gracias por solicitar.</p>
          <p>
            Hemos recibido tu solicitud y la revisaremos en breve. Serás
            notificado del resultado.
          </p>
        </div>
      ),
      action: <Check className="text-green-500" />,
    });
    form.reset();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Conviértete en Tutor</CardTitle>
        <CardDescription>
          Solicita convertirte en tutor y ayuda a otros estudiantes a tener
          éxito. Selecciona las asignaturas en las que eres competente y dinos
          por qué serías un gran tutor.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="subjects"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Asignaturas</FormLabel>
                  <Select
                    onValueChange={(value) =>
                      field.onChange([...(field.value || []), value])
                    }
                    defaultValue=""
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona las asignaturas que puedes enseñar" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {subjects.map((subject) => (
                        <SelectItem key={subject.id} value={subject.name}>
                          {subject.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    Puedes seleccionar múltiples asignaturas. Actualmente
                    seleccionadas: {field.value?.join(", ") || "Ninguna"}
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="statement"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Declaración Personal</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Cuéntanos un poco sobre ti y tu filosofía de enseñanza..."
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    ¿Por qué quieres ser tutor? ¿Qué te hace un buen candidato?
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit">Enviar Solicitud</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}