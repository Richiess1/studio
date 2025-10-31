"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { users, subjects, reviews, type User } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { getTutorSuggestions } from "@/app/actions";
import { Bot, Sparkles, UserCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

// Mock data for student requests
const studentRequests = [
  {
    studentId: "student-1",
    subject: "Calculus I",
    request: "I'm struggling with derivatives and integrals, need someone who can explain concepts clearly with examples.",
  },
  {
    studentId: "student-2",
    subject: "Introduction to Python",
    request: "I am a complete beginner and need help with basic syntax, loops, and data structures. A patient tutor would be great.",
  },
];

export default function TutorRequestsPage() {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGetSuggestions = async (request: (typeof studentRequests)[0]) => {
    setIsLoading(true);
    setSuggestions([]);

    const tutorAvailability = users
      .filter((u) => u.role === "tutor" && u.subjects?.includes(request.subject))
      .map((t) => `${t.name}: ${t.availability}`)
      .join("\n");

    const studentReviews = reviews
      .map(
        (r) =>
          `Tutor ${
            users.find((u) => u.id === r.tutorId)?.name
          }: ${r.comment} (Rating: ${r.rating}/5)`
      )
      .join("\n");

    const suggestedTutorNames = await getTutorSuggestions({
      studentRequest: request.request,
      subject: request.subject,
      tutorAvailability,
      studentReviews,
    });
    
    setSuggestions(suggestedTutorNames);
    setIsLoading(false);
  };
  
  const handleAssign = (tutorName: string) => {
    toast({
        title: "Tutor Assigned!",
        description: `${tutorName} has been assigned to the student.`,
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI-Powered Tutor Matching</CardTitle>
        <CardDescription>
          Review student tutoring requests and use AI to find the perfect
          tutor match.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Request</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {studentRequests.map((request) => {
              const student = users.find((u) => u.id === request.studentId)!;
              const studentAvatar = PlaceHolderImages.find(
                (p) => p.id === student.avatar
              );
              return (
                <TableRow key={request.studentId}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage
                          src={studentAvatar?.imageUrl}
                          alt={student.name}
                          data-ai-hint={studentAvatar?.imageHint}
                        />
                        <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{student.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{request.subject}</TableCell>
                  <TableCell className="max-w-xs truncate">
                    {request.request}
                  </TableCell>
                  <TableCell className="text-right">
                    <Dialog onOpenChange={() => setSuggestions([])}>
                      <DialogTrigger asChild>
                        <Button variant="outline">Match Tutor</Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[625px]">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2"><Sparkles className="text-primary"/> AI Matcher</DialogTitle>
                          <DialogDescription>
                            Find the best tutor for{" "}
                            <span className="font-semibold text-foreground">
                              {student.name}
                            </span>{" "}
                            in{" "}
                            <span className="font-semibold text-foreground">
                              {request.subject}
                            </span>
                            .
                          </DialogDescription>
                        </DialogHeader>
                        <div className="text-sm">
                            <p className="font-semibold">Student's Request:</p>
                            <p className="text-muted-foreground p-2 bg-muted rounded-md mt-1">"{request.request}"</p>
                        </div>
                        <div className="mt-4">
                            <h3 className="font-semibold mb-2">Suggested Tutors</h3>
                            {isLoading ? (
                                <div className="space-y-3">
                                    <Skeleton className="h-[76px] w-full rounded-xl" />
                                    <Skeleton className="h-[76px] w-full rounded-xl" />
                                </div>
                            ) : suggestions.length > 0 ? (
                                <div className="grid gap-4">
                                {suggestions.map((tutorName, i) => {
                                    const tutor = users.find(u => u.name === tutorName);
                                    if (!tutor) return null;
                                    const tutorAvatar = PlaceHolderImages.find(p => p.id === tutor.avatar);
                                    return (
                                        <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                                            <div className="flex items-center gap-3">
                                                 <Avatar>
                                                    <AvatarImage src={tutorAvatar?.imageUrl} alt={tutor.name} data-ai-hint={tutorAvatar?.imageHint} />
                                                    <AvatarFallback>{tutor.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-bold">{tutor.name}</p>
                                                    <p className="text-xs text-muted-foreground">{tutor.subjects?.join(', ')}</p>
                                                </div>
                                            </div>
                                            <Button size="sm" onClick={() => handleAssign(tutor.name)}>
                                                <UserCheck className="h-4 w-4 mr-2" /> Assign
                                            </Button>
                                        </div>
                                    )
                                })}
                                </div>
                            ) : (
                                <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg">
                                    <Bot className="mx-auto h-8 w-8 mb-2" />
                                    <p>AI suggestions will appear here.</p>
                                </div>
                            )}
                        </div>
                        <DialogFooter>
                            <Button variant="default" onClick={() => handleGetSuggestions(request)} disabled={isLoading}>
                                 {isLoading ? 'Thinking...' : <><Bot className="h-4 w-4 mr-2" /> Get AI Suggestions</>}
                            </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
