import CaseStudyCard from '@/components/CaseStudyCard'
import { getCaseStudies } from '@/lib/cosmic'

export const metadata = {
  title: 'Case Studies - Digital Experts',
  description: 'Explore our recent client work',
}

export default async function CaseStudiesPage() {
  const caseStudies = await getCaseStudies()

  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">Case Studies</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Real results for real clients
          </h1>
          <p className="text-lg text-gray-600">
            Explore how we've helped companies across industries achieve their goals.
          </p>
        </div>

        {caseStudies.length === 0 ? (
          <div className="text-center py-12 text-gray-500">No case studies available yet.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map(cs => (
              <CaseStudyCard key={cs.id} caseStudy={cs} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}