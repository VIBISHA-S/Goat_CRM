import { LeadForm } from "@/components/lead-form";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 py-12 md:py-24 relative z-10">

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-6">
          <div className="inline-block border border-primary/30 px-4 py-1 rounded-full bg-primary/5 text-primary text-sm font-medium tracking-wide mb-4">
            GOAT MASTERMIND COHORT
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
            Dominate Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-primary to-yellow-600">
              Media Presence
            </span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Stop being invisible. Join the exclusive cohort designed to build your authority, trust, and client base through world-class video strategy.
          </p>
        </div>

        {/* Form Section */}
        <div className="max-w-3xl mx-auto">
          <LeadForm />
        </div>

        {/* Footer */}
        <div className="mt-20 text-center text-zinc-600 text-sm">
          <p>&copy; {new Date().getFullYear()} Goat Mastermind. All rights reserved.</p>
        </div>

      </div>
    </main>
  );
}
