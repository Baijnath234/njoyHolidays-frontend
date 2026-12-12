import { createFileRoute } from "@tanstack/react-router";
import AuthScreen from "@/components/auth/AuthScreen";

export const Route = createFileRoute("/signIn")({
  component: SignInPage,
});

function SignInPage() {
  return <AuthScreen initialMode="login" />;
}
