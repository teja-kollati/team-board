// import React from 'react';

// const BoardCard = ({ role, updatedAt, title, taskCount, members }) => {
//   const isOwner = role.toLowerCase() === 'owner';

//   return (
//     <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer">
//       {/* Header: Role Badge & Last Updated */}
//       <div className="flex justify-between items-center mb-3">
//         <span
//           className={`text-xs font-semibold px-2 py-0.5 rounded ${
//             isOwner
//               ? 'bg-green-100 text-green-800'
//               : 'bg-slate-100 text-slate-600'
//           }`}
//         >
//           {role}
//         </span>
//         <span className="text-xs text-slate-500">{updatedAt}</span>
//       </div>

//       {/* Body: Title & Task Count */}
//       <h3 className="text-base font-semibold text-slate-900 mb-1">{title}</h3>
//       <p className="text-xs text-slate-500 mb-4">{taskCount} tasks</p>

//       {/* Footer: Member Avatars */}
//       <div className="flex gap-1.5">
//         {members.map((member, index) => (
//           <div
//             key={index}
//             className={w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center ${member.color}}
//           >
//             {member.initials}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// // Example Usage
// export default function BoardsGrid() {
//   const defaultMembers = [
//     { initials: 'AK', color: 'bg-blue-100 text-blue-800' },
//     { initials: 'RS', color: 'bg-emerald-100 text-emerald-800' },
//     { initials: 'MP', color: 'bg-amber-100 text-amber-800' },
//   ];

//   const boards = [
//     {
//       id: 1,
//       role: 'Owner',
//       updatedAt: 'Updated today',
//       title: 'Website redesign',
//       taskCount: 12,
//       members: defaultMembers,
//     },
//     {
//       id: 2,
//       role: 'Member',
//       updatedAt: 'Updated last week',
//       title: 'Hiring pipeline',
//       taskCount: 7,
//       members: defaultMembers,
//     },
//   ];

//   return (
//     <div className="p-6 bg-slate-50 min-h-screen">
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
//         {boards.map((board) => (
//           <BoardCard key={board.id} {...board} />
//         ))}
//       </div>
//     </div>
//   );
// }