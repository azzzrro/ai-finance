import { OnboardingLayout } from "@/components/onboarding/onboarding-layout"
import { ConfirmationScreen } from "@/components/onboarding/confirmation-screen"

export default function ConfirmationPage() {
  return (
    <OnboardingLayout
      step={3}
      totalSteps={3}
      title="Review & Confirm"
      subtitle="Review your settings before getting started"
    >
      <ConfirmationScreen />
    </OnboardingLayout>
  )
}
