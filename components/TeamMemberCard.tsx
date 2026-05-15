import Link from 'next/link'
import { TeamMember } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TeamMemberCard({ member }: { member: TeamMember }) {
  const name = getMetafieldValue(member.metadata?.name) || member.title
  const jobTitle = getMetafieldValue(member.metadata?.job_title)
  const photo = member.metadata?.photo

  return (
    <Link
      href={`/team/${member.slug}`}
      className="group block text-center"
    >
      <div className="relative overflow-hidden rounded-2xl bg-gray-100 mb-4 aspect-square">
        {photo ? (
          <img
            src={`${photo.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
            alt={name}
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl text-gray-300">
            👤
          </div>
        )}
      </div>
      <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-600 transition">
        {name}
      </h3>
      {jobTitle && <p className="text-sm text-gray-600 mt-1">{jobTitle}</p>}
    </Link>
  )
}