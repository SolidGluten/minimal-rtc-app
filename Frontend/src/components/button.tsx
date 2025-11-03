export default function Button({
  children,
  onClick,
}: {
  children?: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="px-2 py-1 bg-black rounded-lg text-white font-semibold hover:bg-gray-800 transition"
    >
      {children}
    </button>
  );
}
