export default function Projects() {
  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        My Projects
      </h1>

      <div className="space-y-4">
        <div className="p-4 bg-white shadow rounded">
          <h2 className="font-semibold">Focus Tracker App</h2>
          <p className="text-gray-600">
            A React app to track focus sessions.
          </p>
        </div>

        <div className="p-4 bg-white shadow rounded">
          <h2 className="font-semibold">Portfolio Website</h2>
          <p className="text-gray-600">
            Built using Next.js and Tailwind CSS.
          </p>
        </div>
      </div>
    </div>
  );
}