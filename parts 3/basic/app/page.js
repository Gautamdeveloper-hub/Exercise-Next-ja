import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[87vh] py-2 text-3xl text-white bg-slate-900">
   i am home page
     
     <image  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU4QxOlUUb1Nz97A3_91K7Y4akIvaz3A4eYOEPV6CMzK7Zzjpkaceb9rM&s" alt="n"  height={100} width={100} />
    </div>
  );
}
