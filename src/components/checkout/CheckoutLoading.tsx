export function CheckoutLoading() {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-12">
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="border border-border bg-background"
          >
            <div className="h-16 animate-pulse border-b border-border bg-surface/40" />
            <div className="space-y-4 p-6">
              <div className="h-10 animate-pulse bg-surface" />
              <div className="h-10 animate-pulse bg-surface" />
            </div>
          </div>
        ))}
      </div>
      <div className="h-fit animate-pulse border border-border bg-background">
        <div className="h-16 border-b border-border bg-surface/40" />
        <div className="space-y-3 p-6">
          <div className="h-12 bg-surface" />
          <div className="h-12 bg-surface" />
          <div className="mt-4 h-14 bg-surface" />
        </div>
      </div>
    </div>
  );
}
