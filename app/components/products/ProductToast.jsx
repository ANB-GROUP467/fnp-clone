export default function ProductToast({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 left-1/2 z-[150] w-max max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-full bg-[#172033] px-5 py-3 text-center text-sm text-white shadow-xl"
    >
      {message}
    </div>
  );
}
