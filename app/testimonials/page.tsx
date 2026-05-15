import TestimonialCard from '@/components/TestimonialCard'
import { getTestimonials } from '@/lib/cosmic'

export const metadata = {
  title: 'Testimonials - Digital Experts',
  description: 'Hear from our happy clients',
}

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials()

  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">Testimonials</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            What our clients are saying
          </h1>
          <p className="text-lg text-gray-600">
            Don't just take our word for it. Here's what the people we've worked with have to say.
          </p>
        </div>

        {testimonials.length === 0 ? (
          <div className="text-center py-12 text-gray-500">No testimonials yet.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}