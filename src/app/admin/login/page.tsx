import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";

const labels = {
  loginTitle: "Write — Admin Login",
  loginSubtitle:
    "Enter your password to create and manage fashion blog posts.",
  password: "Password",
  signIn: "Sign In",
  signingIn: "Signing in...",
  invalidPassword: "Wrong password. Please try again.",
};

export default function AdminLoginPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
      <Suspense
        fallback={
          <p className="text-center text-muted text-sm">Loading...</p>
        }
      >
        <LoginForm labels={labels} />
      </Suspense>
      <p className="text-center text-muted text-xs mt-8 max-w-sm mx-auto">
        Default password (change in .env):{" "}
        <code className="text-charcoal bg-blush/40 px-1 rounded">nazia123</code>
      </p>
    </div>
  );
}
