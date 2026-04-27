export default function Home() {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-center mb-6">
        Latest News 🗞️
      </h1>

      <div className="grid sm:grid-cols-2 gap-6">

        {/* Article 1 */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">
            Tech Innovation 2026
          </h2>
          <p className="text-gray-600">
            New advancements in AI and technology are shaping the future...
          </p>
        </div>

        {/* Article 2 */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">
            Health & Fitness Trends
          </h2>
          <p className="text-gray-600">
            Discover the latest trends in fitness and healthy living...
          </p>
        </div>

      </div>

    </div>
  );
}