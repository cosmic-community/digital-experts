import ServiceCard from '@/components/ServiceCard'
import { getServices } from '@/lib/cosmic'

export const metadata = {
  title: 'Services - Digital Experts',
  description: 'Explore our professional services',
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">Services</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            How we can help your business grow
          </h1>
          <p className="text-lg text-gray-600">
            From strategy to execution, we deliver comprehensive digital solutions tailored to your needs.
          </p>
        </div>

        {services.length === 0 ? (
          <div className="text-center py-12 text-gray-500">No services available yet.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}