import { Navbar } from "@/components/dashboard/navbar"
import { SuggestionsTable } from "@/components/suggestions/suggestions-table"

export default function SuggestionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto p-6 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Suggestions History</h1>
            <p className="text-muted-foreground mt-1">View all your past AI trading suggestions and their outcomes</p>
          </div>
          <SuggestionsTable />
        </div>
      </main>
    </div>
  )
}
