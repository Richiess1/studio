"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/logo";
import { useAuth, useUser } from "@/firebase";
import { useRouter } from "next/navigation";
import { initiateEmailSignUp } from "@/firebase/non-blocking-login";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { doc, getFirestore } from "firebase/firestore";
import { useEffect, useState } from "react";

export default function SignupPage() {
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");

  const handleSignup = async () => {
    try {
      initiateEmailSignUp(auth, email, password);
    } catch (error) {
      console.error("Error signing up:", error);
    }
  };

  useEffect(() => {
    if (!isUserLoading && user) {
      const db = getFirestore();
      const [firstName, lastName] = fullName.split(" ");

      const userDocRef = doc(db, "users", user.uid);
      setDocumentNonBlocking(
        userDocRef,
        {
          id: user.uid,
          role: "student",
        },
        { merge: true }
      );

      const studentDocRef = doc(db, "students", user.uid);
      setDocumentNonBlocking(
        studentDocRef,
        {
          id: user.uid,
          userId: user.uid,
          firstName: firstName || "",
          lastName: lastName || "",
          email: user.email,
          major: "No Declarado", // Default value
          year: 1, // Default value
        },
        { merge: true }
      );

      router.push("/dashboard");
    }
  }, [user, isUserLoading, router, fullName]);

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gray-100 dark:bg-gray-950">
      <Card className="mx-auto max-w-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Logo />
          </div>
          <CardTitle className="text-2xl font-headline">Regístrate</CardTitle>
          <CardDescription>
            Crea tu cuenta de estudiante para comenzar.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="full-name">Nombre Completo</Label>
              <Input
                id="full-name"
                placeholder="Maximiliano Robinson"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Correo Electrónico</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button onClick={handleSignup} className="w-full">
              Crear una cuenta
            </Button>
          </div>
          <div className="mt-4 text-center text-sm">
            ¿Ya tienes una cuenta?{" "}
            <Link href="/login" className="underline">
              Iniciar Sesión
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}