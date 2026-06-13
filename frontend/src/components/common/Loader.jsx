export default function Loader({ text = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4">
      <div className="w-10 h-10 border-2 border-gold/20 border-t-gold rounded-full animate-spin" />
      <p className="text-parchment/40 text-sm font-body tracking-widest">{text}</p>
    </div>
  );
}
