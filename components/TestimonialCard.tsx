import { Testimonial } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const quote = getMetafieldValue(testimonial.metadata?.quote)
  const clientName = getMetafieldValue(testimonial.metadata?.client_name)
  const clientTitle = getMetafieldValue(testimonial.metadata?.client_title)
  const company = getMetafieldValue(testimonial.metadata?.company)
  const rating = testimonial.metadata?.rating
  const photo = testimonial.metadata?.client_photo

  const renderStars = () => {
    const ratingNum = typeof rating === 'number' ? rating : parseInt(getMetafieldValue(rating)) || 0
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < ratingNum ? 'text-yellow-400' : 'text-gray-200'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300">
      <div className="flex mb-4">{renderStars()}</div>
      {quote && (
        <p className="text-gray-700 mb-6 italic leading-relaxed">"{quote}"</p>
      )}
      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        {photo && (
          <img
            src={`${photo.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
            alt={clientName}
            width={48}
            height={48}
            className="w-12 h-12 rounded-full object-cover"
          />
        )}
        <div>
          {clientName && <p className="font-semibold text-gray-900">{clientName}</p>}
          {(clientTitle || company) && (
            <p className="text-sm text-gray-600">
              {clientTitle}{clientTitle && company && ', '}{company}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}