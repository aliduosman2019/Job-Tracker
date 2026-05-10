import React from 'react'


import jobs from '../assets/jobs.png'
import interview from '../assets/interview.png'
import offer from '../assets/offer.png'

const cards = [
  {
    id: 1,
    title: 'Total Applications',
    img: jobs,
    number: 12,
    color: 'from-indigo-500 to-indigo-700',
  },
  {
    id: 2,
    title: 'Interviews',
    img: interview,
    number: 2,
    color: 'from-emerald-500 to-emerald-700',
  },
  {
    id: 3,
    title: 'Offers',
    img: offer,
    number: 3,
    color: 'from-pink-500 to-pink-700',
  },
  {
    id: 4,
    title: 'Rejected',
    img: offer,
    number: 1,
    color: 'from-violet-500 to-violet-700',
  },
]

function Application() {
  return (
    <section className="w-full px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
          Application Overview
        </h1>

        <p className="mt-2 text-lg text-gray-500">
          Track your application activity
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.id}
            className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${card.color} p-[2px] shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl`}
          >
            {/* Inner Card */}
            <div className="flex h-full flex-col items-center justify-between rounded-3xl bg-gray-900 p-6">
              {/* Image */}
              <div className="mb-5 flex justify-center">
                <img
                  src={card.img}
                  alt={card.title}
                  className="h-24 w-24 object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="text-center">
                <h2 className="mb-2 text-lg font-semibold text-gray-300">
                  {card.title}
                </h2>

                <p
                  className={`bg-gradient-to-r ${card.color} bg-clip-text text-5xl font-extrabold text-transparent`}
                >
                  {card.number}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Application