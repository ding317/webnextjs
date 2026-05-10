export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-800 to-blue-900 flex items-center justify-center">
      <div className="text-center text-white max-w-4xl">
        <h1 className="text-6xl font-bold mb-6 leading-tight" style={{ textShadow: "4px 4px 8px rgba(133, 109, 32, 0.5)" }}>
          About Unity
        </h1>
        <p className="text-xl mb-8 opacity-90" style={{ textShadow: "4px 4px 8px rgba(9, 90, 145, 0.3)" }}>
          Learn more about our platform for software developers and interactive applications.
        </p>
      </div>
    </div>
  );
}