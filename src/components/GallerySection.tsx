// // 1️⃣ React imports
// import { useState } from "react";

// // 2️⃣ Image imports
// import French1 from "../assets/images/French1.jpg";
// import Ombre1 from "../assets/images/Ombre1.jpg";
// import Cateye1 from "../assets/images/Cateye1.jpg";
// import Cateye2 from "../assets/images/Cateye2.jpg";
// import Glitter1 from "../assets/images/Glitter1.jpg";
// import Glitter2 from "../assets/images/Glitter2.jpg";
// import Glitter3 from "../assets/images/Glitter3.jpg";
// import Marbel1 from "../assets/images/Marbel1.jpg";
// import Marbel2 from "../assets/images/Marbel2.jpg";
// import Marbel3 from "../assets/images/Marbel3.jpg";
// import spider1 from "../assets/images/spider1.jpg";
// import Chrom1 from "../assets/images/Chrom1.jpg";
// import Gel1 from "../assets/images/Gel1.jpg";
// import Gel2 from "../assets/images/Gel2.jpg";


// // 3️⃣ Categories
// const categories = [
//   "All",
//   "French nails",
//   "Ombre Nails",
//   "Cat Eye (Magnetic) Nails",
//   "Glitter",
//   "Marble Nails",
//   "Spider Gel Nails",
//    "Chrome Nails",      // ✅ added
//   "Gel Paint",  
// ];

// // 4️⃣ Portfolio Data
// const portfolioItems = [
//   {
//     id: 1,
//     category: "French nails",
//     image: French1,
//     title: "Classic French",
//   },
//   {
//     id: 2,
//     category: "Ombre Nails",
//     image: Ombre1,
//     title: "Pink Ombre",
//   },
//   {
//     id: 3,
//     category: "Cat Eye (Magnetic) Nails",
//     image: Cateye1,
//     title: "Magnetic Shine",
//   },
//   {
//     id: 4,
//     category: "Glitter",
//     image: Glitter1,
//     title: "Golden Sparkle",
//   },
 
//   {
//     id: 5,
//     category: "Marble Nails",
//     image: Marbel1,
//     title: "White Marble",
//   },
//   {
//     id: 6,
//     category: "Spider Gel Nails",
//     image: spider1,
//     title: "Black Web Design",
//   },
//   {
//     id: 7,
//     category: "Glitter",
//     image: Glitter2,
//     title: "Silver and Golden Sparkle",
//   },
//   {
//     id: 8,
//     category: "Cat Eye (Magnetic) Nails",
//     image: Cateye2,
//     title: "Nude Magnetic Shine",
//   },
//    {
//     id: 9,
//     category: ["Marble Nails", "Glitter"],
//     image: Marbel2,
//     title: "Pink Marble",
//   },
//    {
//     id: 10,
//     category: "Marble Nails",
//     image: Marbel3,
//     title: "Purple Marble",
//   },
//   {
//   id: 11,
//   category: "Chrome Nails",
//   image: Chrom1,
//   title: "Silver Chrome",
// },
// {
//   id: 12,
//   category: "Gel Paint",
//   image: Gel1,
//   title: "Floral Gel Art",
// },
// {
//   id: 13,
//   category: "Gel Paint",
//   image: Gel2,
//   title: "Abstract Gel Design",
// },
//  {
//     id: 14,
//     category: "Glitter",
//     image: Glitter3,
//     title: "Golden Sparkle",
//   },
// ];

// // 5️⃣ Component
// export function GallerySection() {
//   const [activeCategory, setActiveCategory] = useState("All");

//   const filteredItems =
//     activeCategory === "All"
//       ? portfolioItems
//       : portfolioItems.filter((item) => item.category === activeCategory);

//   return (
//     <section id="gallery" className="py-20 px-4 bg-white">
//       <div className="max-w-7xl mx-auto">
//         {/* Section Title */}
//         <div className="text-center mb-12">
//           <h2 className="text-4xl md:text-5xl font-serif text-[#8B4C5C] mb-4">
//             Our Portfolio
//           </h2>
//           <p className="text-gray-600 max-w-2xl mx-auto">
//             Explore our beautiful nail art designs and find inspiration for your
//             next manicure
//           </p>
//         </div>

//         {/* Category Filter Buttons */}
//         <div className="flex flex-wrap justify-center gap-3 mb-12">
//           {categories.map((category) => (
//             <button
//               key={category}
//               onClick={() => setActiveCategory(category)}
//               className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
//                 activeCategory === category
//                   ? "bg-[#8B4C5C] text-white shadow-lg scale-105"
//                   : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//               }`}
//             >
//               {category}
//             </button>
//           ))}
//         </div>

//         {/* Portfolio Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {filteredItems.map((item) => (
//             <div
//               key={item.id}
//               className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
//             >
//               <img
//                 src={item.image}
//                 alt={item.title}
//                 className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                 <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
//                   <h3 className="text-2xl font-serif mb-2">{item.title}</h3>
//                   <p className="text-sm text-gray-200">{item.category}</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }




// 1️⃣ React imports
import { useState } from "react";

// 2️⃣ Image imports
import French1 from "../assets/images/French1.jpg";
import french2 from "../assets/images/french2.jpg";
import french3 from "../assets/images/french3.webp";

import Ombre1 from "../assets/images/Ombre1.jpg";

import Cateye1 from "../assets/images/Cateye1.jpg";
import Cateye2 from "../assets/images/Cateye2.jpg";

import Glitter1 from "../assets/images/Glitter1.jpg";
import Glitter2 from "../assets/images/Glitter2.jpg";
import Glitter3 from "../assets/images/Glitter3.jpg";
import Glitter4 from "../assets/images/Glitter4.jpg";
import Glitter5 from "../assets/images/Glitter5.jpg";
import Glitter6 from "../assets/images/Glitter6.jpg";
import Glitter7 from "../assets/images/Glitter7.jpg";



import Marbel1 from "../assets/images/Marbel1.jpg";
import Marbel2 from "../assets/images/Marbel2.jpg";
import Marbel3 from "../assets/images/Marbel3.jpg";

import spider1 from "../assets/images/spider1.jpg";
import spider2 from "../assets/images/spider2.jpg";

import Chrom1 from "../assets/images/Chrom1.jpg";
import Chrom2 from "../assets/images/Chrom2.jpg";
import Chrom3 from "../assets/images/Chrom3.jpg";
import Chrom4 from "../assets/images/Chrom4.jpg";
import chrom5 from "../assets/images/chrom5.jpg";




import Gel1 from "../assets/images/Gel1.jpg";
import Gel2 from "../assets/images/Gel2.jpg";
import Gel3 from "../assets/images/Gel3.jpg";
import Gel4 from "../assets/images/Gel4.jpg";



// 3️⃣ Categories
const categories = [
  "All",
  "French nails",
  "Ombre Nails",
  "Cat Eye (Magnetic) Nails",
  "Glitter",
  "Marble Nails",
  "Spider Gel Nails",
  "Chrome Nails",
  "Gel Paint",
];

// 4️⃣ Portfolio Data
const portfolioItems = [
  { id: 1, category: "French nails", image: French1, title: "Classic French" },
  { id: 2, category: "Ombre Nails", image: Ombre1, title: "Pink Ombre" },
  { id: 3, category: "Cat Eye (Magnetic) Nails", image: Cateye1, title: "Magnetic Shine" },
  { id: 4, category: "Glitter", image: Glitter1, title: "Golden Sparkle" },
  { id: 5, category: "Marble Nails", image: Marbel1, title: "White Marble" },
  { id: 6, category: "Spider Gel Nails", image: spider1, title: "Black Web Design" },
  { id: 7, category: "Glitter", image: Glitter2, title: "Silver and Golden Sparkle" },
  { id: 8, category: "Cat Eye (Magnetic) Nails", image: Cateye2, title: "Nude Magnetic Shine" },

  // ✅ Multiple Category Image
  {
    id: 9,
    category: ["Marble Nails", "Glitter"],
    image: Marbel2,
    title: "Pink Marble",
  },

  { id: 10, category: "Marble Nails", image: Marbel3, title: "Purple Marble" },
  { id: 11, category: "Chrome Nails", image: Chrom1, title: "Silver Chrome" },
  { id: 12, category: "Gel Paint", image: Gel1, title: "Floral Gel Art" },
  { id: 13, category: "Gel Paint", image: Gel2, title: "Abstract Gel Design" },
  { id: 14, category: "Glitter", image: Glitter3, title: "Golden Sparkle" },
  { id: 15, category: ["French nails", "Glitter"], image: french2, title: "Classic French & glitter" },
  { id: 16, category: "Spider Gel Nails", image: spider2, title: "Black Web Design" },
    { id: 17, category: "Glitter", image: Glitter4, title: "Silver and Golden Sparkle" },
    { id: 18 , category: "Glitter", image: Glitter5, title: "Silver and Golden Sparkle" },
  { id: 19, category: "Chrome Nails", image: Chrom2, title: "Chrome Nails" },
    { id: 20, category: "Chrome Nails", image: Chrom3, title: "chrom nail" },
  { id: 21, category: "Chrome Nails", image: Chrom4, title: "Chrome nailv" },
  { id: 22, category: "French nails", image: french3, title: "Classic French" },
    { id: 23 , category: "Glitter", image: Glitter6, title: "Silver and Golden Sparkle" },
    { id: 24 , category: "Glitter", image: Glitter7, title: "Silver and Golden Sparkle" },
  { id: 25, category: "Chrome Nails", image: chrom5, title: "Chrome nailv" },
  { id: 26, category: "Gel Paint", image: Gel3, title: "Abstract Gel Design" },
  { id: 26, category: "Gel Paint", image: Gel4, title: "Abstract Gel Design" },




];

// 5️⃣ Component
export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All");

  // ✅ Updated Filter Logic
  const filteredItems =
    activeCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) =>
          Array.isArray(item.category)
            ? item.category.includes(activeCategory)
            : item.category === activeCategory
        );

  return (
    <section id="gallery" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif text-[#8B4C5C] mb-4">
            Our Portfolio
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our beautiful nail art designs and find inspiration for your next manicure
          </p>
        </div>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-[#8B4C5C] text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  
                  <h3 className="text-2xl font-serif mb-2">{item.title}</h3>

                  {/* ✅ Show Multiple Categories Properly */}
                  <p className="text-sm text-gray-200">
                    {Array.isArray(item.category)
                      ? item.category.join(", ")
                      : item.category}
                  </p>

                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}