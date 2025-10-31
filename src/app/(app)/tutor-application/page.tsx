"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { subjects } from "@/lib/data"
import { Check } from "lucide-react"

const applicationFormSchema = z.object({
  subjects: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one subject.",
  }),
  statement: z
    .string()
    .min(50, {
      message: "Your statement must be at least 50 characters.",
    })
    .max(500, {
      message: "Your statement must not be longer than 500 characters.",
    }),
})

type ApplicationFormValues = z.infer<typeof applicationFormSchema>

// This can come from your database or API.
const defaultValues: Partial<ApplicationFormValues> = {
  subjects: [],
  statement: "",
}

export default function TutorApplicationPage() {
  const { toast } = useToast()

  const form = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationFormSchema),
    defaultValues,
  })

  function onSubmit(data: ApplicationFormValues) {
    toast({
      title: "Application Submitted!",
      description: (
        <div className="mt-2 w-[340px] rounded-md bg-slate-950 p-4 text-white">
          <p className="text-lg font-semibold">Thank you for applying.</p>
          <p>We have received your application and will review it shortly. You'll be notified of the outcome.</p>
        </div>
      ),
      action: <Check className="text-green-500" />
    })
    form.reset();
  }

  return (
    <Card>
        <CardHeader>
            <CardTitle>Become a Tutor</CardTitle>
            <CardDescription>
                Apply to become a peer tutor and help other students succeed. Select the subjects you're proficient in and tell us why you'd be a great tutor.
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
                    <FormLabel>Subjects</FormLabel>
                    <Select onValueChange={(value) => field.onChange([...(field.value || []), value])} defaultValue="">
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select subjects you can teach" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        {subjects.map(subject => (
                            <SelectItem key={subject.id} value={subject.name}>{subject.name}</SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                     <FormDescription>
                        You can select multiple subjects. Currently selected: {field.value?.join(', ') || 'None'}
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
                    <FormLabel>Personal Statement</FormLabel>
                    <FormControl>
                        <Textarea
                        placeholder="Tell us a little bit about yourself and your teaching philosophy..."
                        className="resize-none"
                        {...field}
                        />
                    </FormControl>
                    <FormDescription>
                        Why do you want to be a tutor? What makes you a good candidate?
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <Button type="submit">Submit Application</Button>
            </form>
            </Form>
        </CardContent>
    </Card>

  )
}
