// app/case-studies/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCaseStudy, getMetafieldValue } from '@/lib/cosmic'

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const caseStudy = await getCaseStudy(slug)

  if (!caseStudy) notFound()

  const projectTitle = getMetafieldValue(caseStudy.metadata?.project_title) || caseStudy.title
  const clientName = getMetafieldValue(caseStudy.metadata?.client_name)
  const industry = getMetafieldValue(caseStudy.metadata?.industry)
  const challenge = getMetafieldValue(caseStudy.metadata?.challenge)
  const solution = getMetafieldValue(caseStudy.metadata?.solution)
  const results = getMetafieldValue(caseStudy.metadata?.results)
  const image = caseStudy.metadata?.featured_image
  const gallery = caseStudy.metadata?.gallery
  const relatedService = caseStudy.metadata?.related_service

  return (
    <article>
      <head>
        <meta
          name="cosmic-context"
          content={JSON.stringify({ object_id: caseStudy.id, object_type: 'case-studies' })}
        />
      </head>
      <div className="gradient-bg text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/case-studies" className="inline-flex items-center text-blue-200 hover:text-white mb-6 text-sm">
            ← Back to case studies
          </Link>
          {industry && (
            <span className="inline-block text-xs font-semibold text-white bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full mb-4">
              {industry}
            </span>
          )}
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">{projectTitle}</h1>
          {clientName && <p className="text-xl text-blue-100">Client: {clientName}</p>}
        </div>
      </div>

      {image && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
          <img
            src={`${image.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={projectTitle}
            width={1200}
            height={675}
            className="w-full rounded-2xl shadow-2xl"
          />
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {challenge && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center text-sm font-bold">!</span>
              The Challenge
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700" dangerouslySetInnerHTML={{ __html: challenge }} />
          </section>
        )}

        {solution && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold">💡</span>
              Our Solution
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700" dangerouslySetInnerHTML={{ __html: solution }} />
          </section>
        )}

        {results && (
          <section className="bg-green-50 rounded-2xl p-8 border border-green-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-green-100 text-green-600 flex items-center justify-center text-sm font-bold">✓</span>
              Results
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700" dangerouslySetInnerHTML={{ __html: results }} />
          </section>
        )}

        {gallery && Array.isArray(gallery) && gallery.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Project Gallery</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {gallery.map((img, i) => (
                <img
                  key={i}
                  src={`${img.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
                  alt={`Gallery ${i + 1}`}
                  width={400}
                  height={300}
                  className="w-full rounded-xl shadow-md"
                />
              ))}
            </div>
          </section>
        )}

        {relatedService && (
          <section className="border-t border-gray-200 pt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Related Service</h2>
            <Link
              href={`/services/${relatedService.slug}`}
              className="inline-flex items-center px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-semibold transition"
            >
              {relatedService.title} →
            </Link>
          </section>
        )}
      </div>
    </article>
  )
}