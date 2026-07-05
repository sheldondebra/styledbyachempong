export function CartLoading() {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-12">
      <div className="space-y-4">
        {[1, 2].map((i) => (
          <div
            key={i}
            className="flex gap-5 border border-border bg-background p-5 md:gap-6 md:p-6"
          >
            <div className="h-32 w-24 shrink-0 animate-pulse bg-surface md:h-36 md:w-28" />
            <div className="flex flex-1 flex-col justify-between py-1">
              <div className="space-y-3">
                <div className="h-4 w-2/3 animate-pulse bg-surface" />
                <div className="h-3 w-1/4 animate-pulse bg-surface" />
              </div>
              <div className="h-9 w-28 animate-pulse bg-surface" />
            </div>
          </div>
        ))}
      </div>
      <div className="h-fit animate-pulse border border-border bg-background">
        <div className="h-16 border-b border-border bg-surface/40" />
        <div className="space-y-4 p-6">
          <div className="h-3 w-full bg-surface" />
          <div className="h-3 w-3/4 bg-surface" />
          <div className="mt-6 h-12 w-full bg-surface" />
        </div>
      </div>
    </div>
  );
}
