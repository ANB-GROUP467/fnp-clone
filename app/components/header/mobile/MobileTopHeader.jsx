// import CityDeliveryDropdown from "../Citydeliverydropdown";

// export default function MobileTopHeader({
//   mobileCategories,
//   menuData,
//   onOpenAllGifts,
//   onOpenCategory,
//   deliveryOpen,
//   onToggleDelivery,
//   country,
//   city,
//   locationView,
//   countrySearch,
//   filteredCountries,
//   onSetLocationView,
//   onSetCountrySearch,
//   onSelectCountry,
//   onSelectCity,
// }) {
//   return (
//     <div className="md:hidden">
//       <div className="flex items-center justify-between bg-white px-4 py-3">
//         <CityDeliveryDropdown
//           variant="mobile"
//           isOpen={deliveryOpen}
//           onToggle={onToggleDelivery}
//           country={country}
//           city={city}
//           locationView={locationView}
//           countrySearch={countrySearch}
//           filteredCountries={filteredCountries}
//           onSetLocationView={onSetLocationView}
//           onSetCountrySearch={onSetCountrySearch}
//           onSelectCountry={onSelectCountry}
//           onSelectCity={onSelectCity}
//         />

//         <button className="flex items-center gap-1.5 rounded-full border border-[#e1d8c3] bg-white px-3 py-1.5 text-[13px] text-gray-700">
//           <span>🌐</span>
//           العربية
//         </button>
//       </div>

//       <div className="rounded-b-3xl bg-[#fdf6e3]">
//         <div className="sticky top-0 z-40 flex gap-2 overflow-x-auto bg-[#fdf6e3] px-3 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//           {mobileCategories.map((item, index) => (
//             <button
//               type="button"
//               key={item.name}
//               onClick={() => {
//                 if (index === 0) {
//                   onOpenAllGifts();
//                 } else if (menuData[item.name]) {
//                   onOpenCategory(item.name);
//                 }
//               }}
//               className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-2 transition active:scale-95 ${
//                 index === 0
//                   ? "border-[#8aaa19] bg-[#f5f8e8]"
//                   : "border-[#e1d8c3] bg-white"
//               }`}
//             >
//               <span className="text-[18px] leading-none">{item.icon}</span>
//               <span
//                 className={`text-[13px] ${
//                   index === 0
//                     ? "font-semibold text-[#3f5a0a]"
//                     : "font-medium text-gray-800"
//                 }`}
//               >
//                 {item.name}
//               </span>
//             </button>
//           ))}
//         </div>

//         <div className="px-4 pb-4 pt-1">
//           <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-sm">
//             <span className="text-gray-500">🔍</span>
//             <input
//               type="text"
//               placeholder="Search 'anniversary gifts' 💐"
//               className="w-full bg-transparent text-[13px] text-gray-700 outline-none placeholder:text-gray-400"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
