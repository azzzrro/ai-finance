import { OnboardingLayout } from "@/components/onboarding/onboarding-layout"
import { PlatformSelection } from "@/components/onboarding/platform-selection"

export default function PlatformSelectionPage() {
  return (
    <OnboardingLayout
      step={1}
      totalSteps={3}
      title="Select Your Trading Platform"
      subtitle="Choose the platforms you use for trading"
    >
      <PlatformSelection />
    </OnboardingLayout>
  )
}
