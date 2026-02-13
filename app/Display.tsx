"use client";


interface DisplayProps {
  label: string;
  amount: number;
}

const Display = ({ label, amount }: DisplayProps) => {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-3xl font-bold text-black">{label}</span>
      <div className="w-full p-5 bg-pink-200 text-3xl font-bold text-center rounded-md min-h-[80px] flex items-center justify-center text-black border border-pink-300">
        {amount > 0 ? amount.toLocaleString() : "0"}
      </div>
    </div>
  );
};

export default Display;