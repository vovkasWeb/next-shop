import Image from "next/image";
import iconSearch from "../../../public/icons-header/icon-search.svg";

const InputBlock = () => {
  return (
    <div className="relative min-w-[261px] flex-grow">
      <input
        type="text"
        placeholder="Найти товар"
        className="w-full h-10 rounded py-2 pl-4 pr-12 outline outline-(--color-primary) focus:shadow-(--shadow-button-default) text-[#8f8f8f] text-base leading-[150%]"
      />
      <button
        type="button"
        aria-label="Поиск"
        className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer"
      >
        <Image
          src={iconSearch}
          alt=""
          width={24}
          height={24}
          className="object-contain w-6 h-6"
        />
      </button>
    </div>
  );
};

export default InputBlock
