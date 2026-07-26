// import React from 'react'

// export default function Filter({ category, setCategory, categories }) {
//   return (
//     <select
//     value={category}
//     onChange={(e) => setCategory(e.target.value)}
//     className='border border-yellow-300 rounded-full bg-yellow-100 p-4 text-gray-700'
// >
//     {/* <option value="all">All</option> */}

//     {categories.map((cat) => (
//         <option key={cat} value={cat} className='bg-white '>
//             {cat}
//         </option>
//     ))}
// </select>
//   )
// }































import { Listbox } from "@headlessui/react";

export default function Filter({
  categories,
  category,
  setCategory,
}) {
  return (
    <div className="w-60">
      <Listbox value={category} onChange={setCategory}>
        <div className="relative">

          <Listbox.Button
            className="
              w-full
              rounded-xl
              border
              border-gray-300
              bg-yellow-100
              px-4
              py-3
              text-left
              shadow-sm
            "
          >
            {category}
          </Listbox.Button>

          <Listbox.Options
            className="
              absolute
              mt-2
              w-full
              rounded-xl
              bg-white
              shadow-lg
              border
              border-gray-200
              overflow-hidden
            "
          >
            {categories.map((cat) => (
              <Listbox.Option
                key={cat}
                value={cat}
                className={({ active }) =>
                  `cursor-pointer px-4 py-3 ${
                    active
                      ? "bg-yellow-300"
                      : "bg-white"
                  }`
                }
              >
                {cat}
              </Listbox.Option>
            ))}
          </Listbox.Options>

        </div>
      </Listbox>
    </div>
  );
}