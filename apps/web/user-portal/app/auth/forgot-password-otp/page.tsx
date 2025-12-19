import { AuthLayout } from "@/components/auth/auth-layout"
import { OTPForm } from "@/components/auth/otp-form"

export default function ForgotPasswordOTPPage() {
  return (
    <AuthLayout title="Check your email" subtitle="Enter the verification code">
      <OTPForm redirectTo="/auth/reset-password" />
    </AuthLayout>
  )
}
