'use client';

import ProtectedRoute from '@/components/ProtectedRoute';
import ProfileCard from '@/components/ProfileCard';
import TaskList from '@/components/TaskList';

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-50">
        <header className="border-b border-slate-200 bg-white shadow-sm">
          <div className="mx-auto max-w-4xl px-4 py-4">
            <h1 className="text-xl font-bold text-slate-800">Task Dashboard</h1>
          </div>
        </header>
        <main className="mx-auto max-w-4xl px-4 py-8">
          <div className="mb-8">
            <ProfileCard />
          </div>
          <section>
            <h2 className="mb-4 text-lg font-semibold text-slate-800">Tasks</h2>
            <TaskList />
          </section>
        </main>
      </div>
    </ProtectedRoute>
  );
}
