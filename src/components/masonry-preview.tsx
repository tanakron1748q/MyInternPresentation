import Image from "next/image";

export function MasonryPreview({ priority = false }: { priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-portfolio-control border border-[#cecece] bg-white">
      <div
        className="flex items-center gap-1 h-7.25 px-3 border-be border-[#ddd] bg-[#f2f2f2] *:size-1.5 *:rounded-[50%] *:bg-[#a5a5a5]"
        aria-hidden="true"
      >
        <span /><span /><span />
      </div>
      <Image
        className="block h-auto w-full"
        src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/case-studies/codesmash/masonry.jpg`}
        alt="การ์ดภาพสถาปัตยกรรมขนาดต่างกัน เรียงชิดกันเป็นกลุ่ม"
        width={1080}
        height={491}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        unoptimized
      />
    </div>
  );
}
