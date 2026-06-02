import Sidebar from './components/Sidebar'
import BentoGrid from './components/BentoGrid'

export default function Home() {
  return (
    <div
      className="flex gap-4 p-4 md:p-6 min-h-screen pb-24 md:pb-6"
      style={{ background: 'var(--background)' }}
    >
      <Sidebar />
      <main className="flex-1 overflow-auto min-w-0">
        <BentoGrid />
      </main>
    </div>
  )
}