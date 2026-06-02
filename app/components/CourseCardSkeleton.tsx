export default function CourseCardSkeleton() {
  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-4"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
      }}
    >
      {/* Icon skeleton */}
      <div
        className="w-10 h-10 rounded-xl animate-pulse"
        style={{ background: 'var(--surface-2)' }}
      />

      {/* Text skeletons */}
      <div className="flex flex-col gap-2 flex-1">
        <div
          className="h-4 rounded-lg animate-pulse"
          style={{ background: 'var(--surface-2)', width: '80%' }}
        />
        <div
          className="h-3 rounded-lg animate-pulse"
          style={{ background: 'var(--surface-2)', width: '40%' }}
        />
      </div>

      {/* Progress bar skeleton */}
      <div
        className="w-full h-1.5 rounded-full animate-pulse"
        style={{ background: 'var(--surface-2)' }}
      />
    </div>
  )
}