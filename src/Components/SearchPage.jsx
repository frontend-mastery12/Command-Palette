import { GoSearch } from "react-icons/go";
import { MdKeyboardCommandKey } from "react-icons/md";

const SearchPage = () => {
  return (
    <div className="min-h-30 w-full flex items-center justify-center p-4 absolute bottom-140 right-0 left-0">
      <div className="flex h-15 items-center w-130 max-w-2xl gap-3 px-4 py-3 bg-[#2d2d2d] border border-[#494949] rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:border-[#5d5d5d] transition-all duration-200 group">
        <GoSearch className="w-6 h-6 text-[#b3b3b3]" />

        <input
          type="text"
          placeholder="Press ctrl + k to open seachbar"
          className="flex-1 text-[17px] font-medium text-[#b1b1b1] outline-none placeholder:text-[#b1b1b1]"
        />

        <div className="flex items-center gap-1.5 px-4 py-2 bg-[#404040] border border-[#616161] rounded-md shadow-sm">
          <MdKeyboardCommandKey className="w-5.5 h-5.5 text-[#ffffff]" />
          <span className="text-[18px] font-semibold text-[#ffffff] leading-none">
            K
          </span>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
