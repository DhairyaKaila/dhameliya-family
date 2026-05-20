import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-[90%] max-w-[390px] mx-auto flex flex-col items-center">
        {/* Family Icon */}
        {/* <div className="text-8xl mb-8">👨‍👩‍👧</div> */}
        
        {/* Title */}
        <h1 className="text-3xl font-bold text-black text-center">
          Dhameliya Family
        </h1>
        
        <div className="h-[50px]"></div>
        
        {/* Buttons */}
        <div className="w-full flex flex-col gap-4">
          <Link
            href="/join"
            className="w-full bg-black text-white text-center rounded-2xl font-bold text-lg h-15 flex items-center justify-center"
          >
            Join Family
          </Link>
          <Link
            href="/login"
            className="w-full bg-black text-white text-center h-15 rounded-2xl font-bold text-lg flex items-center justify-center"
          >
            Login
          </Link>
          <Link
            href="/admin"
            className="w-full bg-black text-white text-center h-15 rounded-2xl font-bold text-lg flex items-center justify-center"
          >
            Admin Login
          </Link>
        </div>
      </div>
    </div>
  );
}
