import Link from "next/link";

export default function HomePage() {
  return (
    <main className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Insurance Advisor</h1>
        <p className="text-muted-foreground">
          Answer a few questions and get tailored insurance guidance for your one-owner business.
        </p>
      </div>
      <div>
        <Link
          href="/questionnaire"
          className="inline-flex items-center rounded-md bg-foreground px-4 py-2 text-background hover:opacity-90"
        >
          Start Assessment
        </Link>
      </div>
    </main>
  );
}
