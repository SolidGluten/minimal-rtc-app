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
      className="px-4 py-2 bg-black rounded-full text-white font-semibold hover:bg-gray-800 transition"
    >
      {children}
    </button>
  );
}
