import Link from 'next/link'
import Hero from '@/components/Hero'
import ServiceCard from '@/components/ServiceCard'
import TeamMemberCard from '@/components/TeamMemberCard'
import CaseStudyCard from '@/components/CaseStudyCard'
import TestimonialCard from '@/components/TestimonialCard'
import { getServices, getTeamMembers, getCaseStudies, getTestimonials } from '@/lib/cosmic'

export default async function HomePage() {
  const [services, team, caseStudies, testimonials] = await Promise.all([
    getServices(),
    getTeamMembers(),
    getCaseStudies(),
    getTestimonials(),
  ])

  return (
    <>
      <Hero />

      {/* Services */}
      {services.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-2">What we do</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Services</h2>
              </div>
              <Link href="/services" className="hidden sm:inline-flex items-center text-brand-600 font-semibold hover:text-brand-700">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.slice(0, 3).map(service => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Case Studies */}
      {caseStudies.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-2">Our work</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Case Studies</h2>
              </div>
              <Link href="/case-studies" className="hidden sm:inline-flex items-center text-brand-600 font-semibold hover:text-brand-700">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {caseStudies.slice(0, 3).map(cs => (
                <CaseStudyCard key={cs.id} caseStudy={cs} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Team */}
      {team.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-2">Our people</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Meet the Team</h2>
              </div>
              <Link href="/team" className="hidden sm:inline-flex items-center text-brand-600 font-semibold hover:text-brand-700">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {team.slice(0, 4).map(member => (
                <TeamMemberCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-2">Client love</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">What our clients say</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.slice(0, 3).map(t => (
                <TestimonialCard key={t.id} testimonial={t} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 gradient-bg text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to start your project?</h2>
          <p className="text-lg text-blue-100 mb-8">Let's discuss how we can help transform your business.</p>
          <Link href="/services" className="inline-flex items-center px-6 py-3 rounded-lg bg-white text-brand-900 font-semibold hover:bg-blue-50 transition shadow-lg">
            Get Started
          </Link>
        </div>
      </section>
    </>
  )
}