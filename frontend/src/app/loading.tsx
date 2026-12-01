import { Container } from "@/components/ui";

export default function Loading() {
  return (
    <div className="py-20">
      <Container>
        <div className="animate-pulse space-y-6">
          <div className="h-8 w-64 rounded bg-slate-200" />
          <div className="h-4 w-96 max-w-full rounded bg-slate-200" />
          <div className="grid gap-6 pt-4 md:grid-cols-3">
            <div className="h-56 rounded-brand bg-slate-200" />
            <div className="h-56 rounded-brand bg-slate-200" />
            <div className="h-56 rounded-brand bg-slate-200" />
          </div>
        </div>
      </Container>
    </div>
  );
}
