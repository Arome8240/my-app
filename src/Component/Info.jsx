import React from 'react'

export default function info() {
  return (
    <section className="py-16 bg-gray-100 h-150">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
            Comprehensive Research and Innovation Solutions
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide the best web solutions with speed, security, scalability, and support you can rely on.
          </p>
        </div>

        {/* Card Grid */}
        <div className="flex flex-wrap justify-center gap-6">
          {/* Card 1 */}
           <div className="bg-white w-85 h-70 p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <div className="bg-gray-100 w-28 h-28 rounded-full flex items-center justify-center mb-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-700">Logo</h3>
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-3">Card Title</h3>
        <p className="text-gray-600 text-base">Card body content goes here.</p>
          </div>

          {/* Card 2 */}
          <div className="bg-white w-80 p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <div className="bg-gray-100 w-28 h-28 rounded-full flex items-center justify-center mb-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-700">Logo</h3>
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-3">Card Title</h3>
        <p className="text-gray-600 text-base">Card body content goes here.</p>
          </div>

          {/* Card 3 */}
          <div className="bg-white w-80 p-6 rounded-xl shadow-md hover:shadow-lg transition">
             <div className="bg-gray-100 w-28 h-28 rounded-full flex items-center justify-center mb-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-700">Logo</h3>
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-3">Card Title</h3>
        <p className="text-gray-600 text-base">Card body content goes here.</p>
          </div>
          {/* Card 4 */}
          <div className="bg-white w-80 p-6 rounded-xl shadow-md hover:shadow-lg transition">
             <div className="bg-gray-100 w-28 h-28 rounded-full flex items-center justify-center mb-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-700">Logo</h3>
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-3">Card Title</h3>
        <p className="text-gray-600 text-base">Card body content goes here.</p>
          </div>
        </div>

      </div>
    </section>
  )
};
