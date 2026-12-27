import type { Metadata } from "next";
import { FormTransition } from "@/components/auth/form-transition";
import { RegisterForm } from "./register-form";

export const metadata: Metadata = { title: "Daftar | MoneyPlan" };

export default function RegisterPage() {
  return (
    <FormTransition>
      <RegisterForm />
    </FormTransition>
  );
}
