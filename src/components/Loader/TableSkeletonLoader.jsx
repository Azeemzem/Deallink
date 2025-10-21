import React from 'react'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

const TableSkeletonLoader = ({ rows = 8 }) => {
  const columns = [
    'Offer Name',
    'Views',
    'Original Price',
    'Discounted Price',
    'Redemptions',
    'Redemption Type',
  ]

  return (
    <div className='overflow-x-auto min-w-full'>
      <table className='min-w-full table-auto border border-gray-200'>
        <thead>
          <tr className='bg-gray-100'>
            {columns.map((col, index) => (
              <th
                key={index}
                className='text-left text-sm font-semibold text-gray-700 px-4 py-3 border-b'
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[...Array(rows)].map((_, rowIndex) => (
            <tr key={rowIndex} className='border-b'>
              {columns.map((_, colIndex) => (
                <td key={colIndex} className='px-4 py-2'>
                  <Skeleton height={24} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TableSkeletonLoader

// import React from 'react'
// import Skeleton from 'react-loading-skeleton'
// import 'react-loading-skeleton/dist/skeleton.css'

// example usage
{
  /* <TableSkeletonLoader
  columns={["Name", "Email", "Role", "Status"]}
  rows={10}
/> */
}

// or

{
  /* <TableSkeletonLoader rows={5} /> // Default 5 columns without headers */
}

// const TableSkeletonLoader = ({ columns = [], rows = 8 }) => {
//   return (
//     <div className="overflow-x-auto min-w-full">
//       <table className="min-w-full table-auto border border-gray-200">
//         {columns.length > 0 && (
//           <thead>
//             <tr className="bg-gray-100">
//               {columns.map((col, index) => (
//                 <th
//                   key={index}
//                   className="text-left text-sm font-semibold text-gray-700 px-4 py-3 border-b"
//                 >
//                   {col}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//         )}

//         <tbody>
//           {[...Array(rows)].map((_, rowIndex) => (
//             <tr key={rowIndex} className="border-b">
//               {(columns.length > 0 ? columns : Array(5).fill("")).map(
//                 (_, colIndex) => (
//                   <td key={colIndex} className="px-4 py-2">
//                     <Skeleton height={24} />
//                   </td>
//                 )
//               )}
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default TableSkeletonLoader;
