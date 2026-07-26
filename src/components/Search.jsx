export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="
            w-full
            rounded-xl
            bg-yellow-100
            px-4
            py-3
            outline-none
            transition-all
            duration-300
            focus:ring-2
            focus:ring-yellow-300
            "
    />
  );
}
