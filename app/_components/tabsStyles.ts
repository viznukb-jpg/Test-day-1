// Utility for class composition (minimal cn)
export function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(" ");
}

export const tabStyles = {
  container: "flex items-stretch bg-white border-b border-gray-200 h-[46px] w-full relative pr-12",
  scrollArea: "flex items-stretch overflow-x-auto no-scrollbar w-full h-full",
  base: "group flex items-center gap-2.5 px-4 h-full cursor-pointer select-none text-[13px] transition-colors relative min-w-max max-w-[200px] after:content-[''] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:h-[40%] after:w-[1px] after:bg-gray-300",
  active: "bg-gray-100 border-t-[3px] border-blue-500 text-gray-900 font-medium after:hidden shadow-sm z-10",
  inactive: "bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-900",
  dropdownWrap: "absolute right-0 top-0 bottom-0 h-full",
  dropdownToggle: "w-12 h-full flex items-center justify-center bg-blue-500 text-white hover:bg-blue-600 transition-colors shadow-sm",
  dropdownMenu: "absolute top-full right-0 mt-1 w-64 bg-white border border-gray-200 shadow-xl rounded-md overflow-hidden z-50",
  dropdownItem: "flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 cursor-pointer group border-b border-gray-50 last:border-0",
};
