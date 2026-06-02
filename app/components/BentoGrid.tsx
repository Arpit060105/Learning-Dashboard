import { Suspense } from 'react'
import HeroTile from './HeroTile'
import ActivityTile from './ActivityTile'
import CourseGrid from './CourseGrid'
import CourseCardSkeleton from './CourseCardSkeleton'
import AnimatedGrid from './AnimatedGrid'
import AnimatedTile from './AnimatedTile'

export default function BentoGrid() {
  return (
    <AnimatedGrid>

      {/* Hero — full width */}
      <AnimatedTile className="col-span-1 md:col-span-2 lg:col-span-3">
        <HeroTile />
      </AnimatedTile>

      {/* Activity tile */}
      <AnimatedTile className="col-span-1">
        <ActivityTile />
      </AnimatedTile>

      {/* Course cards */}
      <AnimatedTile className="col-span-1 md:col-span-1 lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Suspense
          fallback={
            <>
              <CourseCardSkeleton />
              <CourseCardSkeleton />
              <CourseCardSkeleton />
              <CourseCardSkeleton />
            </>
          }
        >
          <CourseGrid />
        </Suspense>
      </AnimatedTile>

    </AnimatedGrid>
  )
}