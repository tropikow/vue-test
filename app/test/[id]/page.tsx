import TestRunner from "@/components/TestRunner";

export default async function TestPage({ params }: PageProps<"/test/[id]">) {
  const { id } = await params;
  return (
    <main className="min-h-screen bg-slate-50">
      <TestRunner sessionId={id} />
    </main>
  );
}
