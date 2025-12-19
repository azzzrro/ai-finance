import { OnboardingLayout } from "@/components/onboarding/onboarding-layout"
import { InvestmentProfile } from "@/components/onboarding/investment-profile"

export default function InvestmentProfilePage() {
  return (
    <OnboardingLayout
      step={2}
      totalSteps={3}
      title="Set Your Investment Profile"
      subtitle="Configure your trading limits and targets"
    >
      <InvestmentProfile />
    </OnboardingLayout>
  )
}
