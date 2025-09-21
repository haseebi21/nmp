// src/app/page.tsx

"use client";

import React from "react";

const Home = () => {
  return (
    <main className="flex min-h-screen flex-col items-center bg-gray-100 px-6 py-12">
      {/* Hero Section */}
      <section className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-4">
          Kabron ki Duniya
        </h1>
        <p className="text-gray-700 max-w-2xl mx-auto">
          Kabrein insaan ki zindagi ka aakhri manzil hoti hain. Yeh humein 
          zindagi ki asliyat, sabr aur guzarne wale waqt ki yaad dilati hain. 
          Har qabar ek kahani aur yaad ko apne andar samaye hoti hai.
        </p>
      </section>

      {/* Cards Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {/* Card 1 */}
        <div className="bg-white shadow-md rounded-lg p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Qabristan
          </h2>
          <p className="text-gray-600 text-sm">
            Qabristan wo jagah hai jahan insaan ki aakhri aramgah hoti hai. 
            Ye silence aur ibarat ka markaz hota hai.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white shadow-md rounded-lg p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Yaadain
          </h2>
          <p className="text-gray-600 text-sm">
            Har qabar apne andar ek puri zindagi, yaadain aur lamhe samaye hoti hai 
            jo hamesha logon ke dil mai rehti hain.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white shadow-md rounded-lg p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Ibrat
          </h2>
          <p className="text-gray-600 text-sm">
            Kabrein insaan ko yaad dilati hain ke zindagi fani hai aur hamesha 
            nek amal ki taraf rujoo karna chahiye.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Home;