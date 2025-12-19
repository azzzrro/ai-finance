import { AuthLayout } from "@/components/auth/auth-layout"
import { SignupForm } from "@/components/auth/signup-form"

export default function SignupPage() {
  return (
    <AuthLayout title="Create your account" subtitle="Start your trading journey today">
      <SignupForm />
    </AuthLayout>
  )
}
