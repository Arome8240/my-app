import React from 'react'

export default function Grid() {
  return (
      
     <div className="relative bg-gray-200 py-20 h-250">
       <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
            Why Choose Us
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide the best web solutions with speed, security, scalability, and support you can rely on.
          </p>
        </div>
  <div className="absolute inset-x-1  flex justify-center">
    {/* GRID WRAPPER */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 w-310  px-0">
      
      {/* CARD 1 */}
      <div className="bg-blue-100 rounded shadow p-8 flex flex-col items-center text-center hover:shadow-lg transition-transform duration-100 w-150 h-[310px]">
        <div className="bg-gray-100 w-28 h-28 rounded-full flex items-center justify-center mb-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-700">Logo</h3>
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-3">Card Title</h3>
        <p className="text-gray-600 text-base">Card body content goes here.</p>
      </div>

      {/* CARD 2 */}
      <div className="bg-red-100 rounded shadow p-8 flex flex-col items-center text-center hover:shadow-lg transition-transform duration-300 w-150 h-[310px]">
        <div className="bg-gray-100 w-28 h-28 rounded-full flex items-center justify-center mb-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-700">Logo</h3>
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-3">Card Title</h3>
        <p className="text-gray-600 text-base">Card body content goes here.</p>
      </div>
      {/* CARD 1 */}
      <div className="bg-purple-100 rounded shadow p-8 flex flex-col items-center text-center hover:shadow-lg transition-transform duration-300 w-150 h-[350px]">
        <div className="bg-gray-100 w-28 h-28 rounded-full flex items-center justify-center mb-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-700">Logo</h3>
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-3">Card Title</h3>
        <p className="text-gray-600 text-base">Card body content goes here.</p>
      </div>

      {/* CARD 2 */}
      <div className="bg-green-100 rounded shadow p-8 flex flex-col items-center text-center hover:shadow-lg transition-transform duration-300 w-150 h-[350px]">
        <div className="bg-gray-100 w-28 h-28 rounded-full flex items-center justify-center mb-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-700">Logo</h3>
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-3">Card Title</h3>
        <p className="text-gray-600 text-base">Card body content goes here.</p>
      </div>
    </div>
  </div>
</div>
  )
}
