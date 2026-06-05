import { PrivacyPolicyCard } from "@/components/privacy-policy-card"

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4 md:p-8">
      <main className="w-full flex justify-center">
        <PrivacyPolicyCard />
      </main>
    </div>
  )
}
