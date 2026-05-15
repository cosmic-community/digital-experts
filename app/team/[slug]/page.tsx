// app/team/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getTeamMember, getMetafieldValue } from '@/lib/cosmic'

export default async function TeamMemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const member = await getTeamMember(slug)

  if (!member) notFound()

  const name = getMetafieldValue(member.metadata?.name) || member.title
  const jobTitle = getMetafieldValue(member.metadata?.job_title)
  const bio = getMetafieldValue(member.metadata?.bio)
  const email = getMetafieldValue(member.metadata?.email)
  const linkedin = getMetafieldValue(member.metadata?.linkedin_url)
  const expertise = getMetafieldValue(member.metadata?.expertise)
  const photo = member.metadata?.photo

  return (
    <div className="py-16">
      <head>
        <meta
          name="cosmic-context"
          content={JSON.stringify({ object_id: member.id, object_type: 'team-members' })}
        />
      </head>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/team" className="inline-flex items-center text-brand-600 hover:text-brand-700 mb-8 text-sm font-medium">
          ← Back to team
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="md:col-span-1">
            {photo ? (
              <img
                src={`${photo.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
                alt={name}
                width={400}
                height={400}
                className="w-full rounded-2xl shadow-lg"
              />
            ) : (
              <div className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center text-8xl">
                👤
              </div>
            )}
          </div>
          <div className="md:col-span-2">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{name}</h1>
            {jobTitle && <p className="text-xl text-brand-600 mb-6">{jobTitle}</p>}
            {bio && (
              <div className="prose max-w-none text-gray-700 mb-6" dangerouslySetInnerHTML={{ __html: bio }} />
            )}
            <div className="flex flex-wrap gap-3">
              {email && (
                <a href={`mailto:${email}`} className="inline-flex items-center px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition">
                  ✉️ Email
                </a>
              )}
              {linkedin && (
                <a href={linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition">
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>

        {expertise && (
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Expertise</h2>
            <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: expertise }} />
          </div>
        )}
      </div>
    </div>
  )
}