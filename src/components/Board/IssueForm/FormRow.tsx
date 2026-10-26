// interface FormRowParam {
//   label: string;
//   required?: boolean;
//   children: React.ReactNode;
// }

// // Thinking hwo would I make it reusable.
// export default function IssueRow({ label, required, children }: FormRowParam) {
//   return (
//     <div className="border-hairline flex items-center gap-4 border-b py-2">
//       <span className="text-body-sm text-muted shrink-0">
//         {required && <span className="text-danger ml-0.5">*</span>}
//         {label}
//       </span>
//       <div className="flex flex-1 justify-end">{children}</div>
//     </div>
//   );
// }
