import React from "react";
import jobs from "../assets/jobs.png";
import offer from "../assets/offer.png";
import interview from "../assets/interview.png";

function Layout() {
  const cards = [
    {
      id: 1,
      title: "Total Jobs",
      img: jobs,
      number: 12,
      color: "from-indigo-500 to-indigo-700",
    },
    {
      id: 2,
      title: "Interviews",
      img: interview,
      number: 5,
      color: "from-emerald-500 to-emerald-700",
    },
    {
      id: 3,
      title: "Offers",
      img: offer,
      number: 3,
      color: "from-pink-500 to-pink-700",
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br px-6 py-10 md:px-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-9000 tracking-tight">
          Job Dashboard
        </h1>
        <p className="text-gray-600 mt-2 text-base md:text-lg">
          Track your applications, interviews, and offers  here
        </p>
      </div>

      {/* Cards */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {cards.map((card) => (
          <div
            key={card.id}
            className="group relative p-[2px] rounded-3xl bg-gradient-to-r hover:scale-[1.03] transition-transform duration-300"
          >
            <div className="h-full rounded-3xl bg-gray-900/80 backdrop-blur-md border border-gray-800 shadow-xl p-6 flex flex-col items-center justify-between">
              {/* Image */}
              <div className="mb-6">
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-24 h-24 object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-300">
                  {card.title}
                </h3>
                <div
                  className={`mt-2 text-5xl font-extrabold bg-gradient-to-r ${card.color} text-transparent bg-clip-text`}
                >
                  {card.number}
                </div>
              </div>

              {/* Footer accent */}
              <div className="mt-6 w-full h-1 rounded-full bg-gray-800 overflow-hidden">
                <div className={`h-full w-2/3 bg-gradient-to-r ${card.color}`} />
              </div>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}

export default Layout;
