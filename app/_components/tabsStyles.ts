export function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(" ");
}

export const tabStyles = {
  container: "flex items-stretch bg-white border-y border-gray-200 h-[4.6rem] w-full relative pr-[4.8rem]",
  scrollArea: "flex items-stretch overflow-hidden w-full h-full",
  base: "group flex items-center gap-[1rem] px-[1.6rem] h-full cursor-pointer select-none text-[1.3rem] transition-colors relative min-w-max max-w-[20rem] after:content-[''] after:absolute after:right-0 after:top-[1.2rem] after:bottom-[1.2rem] after:w-[0.1rem] after:bg-gray-300",
  active: "bg-gray-100 border-t-[0.3rem] border-blue-500 text-gray-900 font-medium after:hidden shadow-sm z-10",
  inactive: "bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-900",
  dragging: "bg-slate-500 text-white shadow-xl z-50 after:hidden",
  dropdownWrap: "absolute right-0 top-0 bottom-0 h-full",
  dropdownToggle: "w-[4.8rem] h-full flex items-center justify-center bg-blue-500 text-white hover:bg-blue-600 transition-colors shadow-sm",
  dropdownMenu: "absolute top-full right-0 mt-[0.4rem] w-[25.6rem] bg-white border border-gray-200 shadow-xl rounded-md overflow-hidden z-50",
  dropdownItem: "flex items-center justify-between px-[1.6rem] py-[1rem] hover:bg-gray-50 cursor-pointer group border-b border-gray-50 last:border-0",
};
