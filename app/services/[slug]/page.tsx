// app/services/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getService } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = await getService(slug)

  if (!service) notFound()

  const name = getMetafieldValue(service.metadata?.name) || service.title
  const description = getMetafieldValue(service.metadata?.short_description)
  const icon = getMetafieldValue(service.metadata?.icon) || '✨'
  const content = getMetafieldValue(service.metadata?.content)
  const benefits = getMetafieldValue(service.metadata?.key_benefits)
  const price = getMetafieldValue(service.metadata?.starting_price)
  const image = service.metadata?.featured_image

  return (
    <article>
      <head>
        <meta
          name="cosmic-context"
          content={JSON.stringify({ object_id: service.id, object_type: 'services' })}
        />
      </head>
      <div className="gradient-bg text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/services" className="inline-flex items-center text-blue-200 hover:text-white mb-6 text-sm">
            ← Back to services
          </Link>
          <div className="text-6xl mb-6">{icon}</div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">{name}</h1>
          {description && <p className="text-xl text-blue-100">{description}</p>}
          {price && (
            <div className="mt-6 inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
              Starting at <span className="font-bold">{price}</span>
            </div>
          )}
        </div>
      </div>

      {image && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
          <img
            src={`${image.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={name}
            width={1200}
            height={675}
            className="w-full rounded-2xl shadow-2xl"
          />
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {content && (
          <div className="prose prose-lg max-w-none mb-12" dangerouslySetInnerHTML={{ __html: content }} />
        )}

        {benefits && (
          <div className="bg-brand-50 rounded-2xl p-8 border border-brand-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Benefits</h2>
            <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: benefits }} />
          </div>
        )}
      </div>
    </article>
  )
}