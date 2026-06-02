import { supabase } from '../lib/supabase'
import type { Course } from '../lib/supabase'
import CourseCard from './CourseCard'

export default async function CourseGrid() {
  // This fetch happens on the SERVER — never exposes keys to browser
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: true })

  // Graceful error handling
  if (error) {
    return (
      <div
        className="rounded-2xl p-5 flex items-center justify-center col-span-2"
        style={{
          background: 'var(--surface)',
          border: '1px solid #ef444433',
          minHeight: '200px',
        }}
      >
        <div className="text-center">
          <p className="text-sm font-medium" style={{ color: '#ef4444' }}>
            Failed to load courses
          </p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
            {error.message}
          </p>
        </div>
      </div>
    )
  }

  const courses = data as Course[]

  return (
    <>
      {courses.map((course, index) => (
        <CourseCard key={course.id} course={course} index={index} />
      ))}
    </>
  )
}