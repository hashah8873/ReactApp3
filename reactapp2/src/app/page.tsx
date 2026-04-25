// Home Page with styling

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center text-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        Welcome to My Portfolio
      </h1>

      <p className="text-lg text-gray-700 mb-2">
        Hello! My name is Hiba 👋
      </p>

      <p className="text-gray-600">
        I am a Web Developer specializing in React and Next.js.
      </p>
    </main>
  );
}