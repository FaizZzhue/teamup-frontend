export function EnergyBackdrop() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#cfd4d8] via-[#262d13] to-[#0b0c0e]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b9db34]/55 blur-[90px]" />
      <div className="pointer-events-none absolute left-[24%] top-[44%] h-44 w-44 rounded-full bg-[#d4f56b]/70 blur-xl" />
      <div className="pointer-events-none absolute right-[22%] top-[48%] h-52 w-52 rounded-full bg-[#9ab826]/65 blur-2xl" />
      <div className="pointer-events-none absolute left-[42%] top-[58%] h-36 w-36 rounded-full bg-[#313a14]/85 blur-lg" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0b0c0e] via-[#0b0c0e]/85 to-transparent" />
    </>
  );
}
