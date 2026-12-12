import { createFileRoute } from "@tanstack/react-router";
import AuthScreen from "@/components/auth/AuthScreen";

export const Route = createFileRoute("/signUp")({
  component: SignUpPage,
});

function SignUpPage() {
  return <AuthScreen initialMode="register" />;
}
