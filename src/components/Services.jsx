import React from 'react'

const Services = () => {
  return (
    <div>
      <section  id="services" className="py-20 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-12">
        Our Services
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-6">

        
        <div className="bg-white rounded shadow hover:shadow-lg overflow-hidden">
          <img
            src="/images/fork1.webp"
            alt="Heavy Material Lifting"
            className="h-40 sm:h-44 w-full object-contain sm:object-cover bg-gray-200"
          />
          <div className="p-5">
            <h3 className="font-bold mb-2">(a) Heavy Lifting</h3>
            <p className="text-gray-600 text-sm">
              Safe lifting of heavy industrial materials using proper equipment.
            </p>
          </div>
        </div>

       
        <div className="bg-white rounded shadow hover:shadow-lg overflow-hidden">
          <img
            src="/images/fork1.webp"
            alt="Warehouse Handling"
            className="h-40 sm:h-44 w-full object-contain sm:object-cover bg-gray-200"
          />
          <div className="p-5">
            <h3 className="font-bold mb-2">(b) Warehouse Handling</h3>
            <p className="text-gray-600 text-sm">
              Efficient loading, unloading and internal warehouse movement.
            </p>
          </div>
        </div>

     
        <div className="bg-white rounded shadow hover:shadow-lg overflow-hidden">
          <img
            src="/images/fork1.webp"
            alt="Packaging and Stacking"
            className="h-40 sm:h-44 w-full object-contain sm:object-cover bg-gray-200"
          />
          <div className="p-5">
            <h3 className="font-bold mb-2">(c) Packaging & Stacking</h3>
            <p className="text-gray-600 text-sm">
              Secure packaging and systematic stacking for safe transportation.
            </p>
          </div>
        </div>


        <div className="bg-white rounded shadow hover:shadow-lg overflow-hidden">
          <img
            src="/images/fork1.webp"
            alt="Industrial Shifting"
            className="h-40 sm:h-44 w-full object-contain sm:object-cover bg-gray-200"
          />
          <div className="p-5">
            <h3 className="font-bold mb-2">(d) Industrial Shifting</h3>
            <p className="text-gray-600 text-sm">
              Complete factory, plant and machinery shifting solutions.
            </p>
          </div>
        </div>

      </div>
    </section>

    </div>
  )
}

export default Services
