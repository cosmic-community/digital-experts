import TeamMemberCard from '@/components/TeamMemberCard'
import { getTeamMembers } from '@/lib/cosmic'

export const metadata = {
  title: 'Team - Digital Experts',
  description: 'Meet our talented team',
}

export default async function TeamPage() {
  const team = await getTeamMembers()

  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">Our Team</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            The talented people behind our work
          </h1>
          <p className="text-lg text-gray-600">
            Meet the experts dedicated to bringing your vision to life.
          </p>
        </div>

        {team.length === 0 ? (
          <div className="text-center py-12 text-gray-500">No team members yet.</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
            {team.map(member => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}