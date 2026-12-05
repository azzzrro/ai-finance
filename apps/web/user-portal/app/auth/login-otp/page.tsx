import { AuthLayout } from "@/components/auth/auth-layout"
import { OTPForm } from "@/components/auth/otp-form"

export default function LoginOTPPage() {
  return (
    <AuthLayout title="Verify your identity" subtitle="Enter the verification code">
      <OTPForm redirectTo="/dashboard" showDemoHint />
    </AuthLayout>
  )
}
