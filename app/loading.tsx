import CourseCardSkeleton from './components/CourseCardSkeleton'

export default function Loading() {
  return (
    <div
      className="flex gap-4 p-6 min-h-screen"
      style={{ background: 'var(--background)' }}
    >
      {/* Sidebar skeleton */}
      <div
        className="rounded-2xl shrink-0 animate-pulse"
        style={{
          width: '220px',
          height: 'calc(100vh - 48px)',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
        }}
      />

      {/* Main content skeleton */}
      <div className="flex-1 grid gap-4" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {/* Hero skeleton */}
        <div
          className="col-span-3 rounded-2xl animate-pulse"
          style={{
            height: '120px',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
          }}
        />

        {/* Activity skeleton */}
        <div
          className="col-span-1 rounded-2xl animate-pulse"
          style={{
            height: '300px',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
          }}
        />

        {/* Course card skeletons */}
        <div className="col-span-2 grid grid-cols-2 gap-4">
          <CourseCardSkeleton />
          <CourseCardSkeleton />
          <CourseCardSkeleton />
          <CourseCardSkeleton />
        </div>
      </div>
    </div>
  )
}