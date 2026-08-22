import BackButton from "./BackBtn";

export default function TermsPageHeader({ title }) {
  return (
    <header className="fixed inset-x-0 top-0 z-20 mx-auto flex h-[54px] items-center gap-2 bg-white px-3 sm:h-[60px] sm:px-8 lg:left-1/2 lg:right-auto lg:h-auto lg:w-[72%] lg:-translate-x-1/2 lg:bg-transparent lg:px-0 lg:pt-14 xl:w-[66.5%] xl:max-w-[1280px]">
      <BackButton />
      <h1 className="text-[16px] font-bold leading-none text-[#10182c] sm:text-[18px] lg:text-[42px] lg:leading-tight">
        {title}
      </h1>
    </header>
  );
}
