import { AuthLayout } from "@/components/auth/auth-layout"
import { OTPForm } from "@/components/auth/otp-form"

export default function SignupOTPPage() {
  return (
    <AuthLayout title="Verify your email" subtitle="Enter the verification code">
      <OTPForm redirectTo="/onboarding/platform" />
    </AuthLayout>
  )
}
