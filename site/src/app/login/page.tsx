import { LoginForm } from "@/components/LoginForm";

export const metadata = {
  title: "Customer Login",
  description: "Sign in to your Jobline dashboard to review calls, bookings and recovered revenue.",
  alternates: { canonical: "/login" },
  robots: { index: false },
};

export default function Login() {
  return (
    <section className="min-h-[640px] bg-ink pt-[150px] pb-[120px]">
      <div className="wrap max-w-[460px]">
        <LoginForm />
      </div>
    </section>
  );
}
