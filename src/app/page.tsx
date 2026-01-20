export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-r from-blue-400 to-purple-500 flex flex-col">
      
      {/* Header */}
      <header className="text-white py-12 px-6 text-center">
        <h1 className="text-5xl font-extrabold mb-4">Welcome to Your Learning Hub</h1>
        <p className="text-xl max-w-xl mx-auto">A place to explore, learn, and master web development with style.</p>
        <button className="mt-6 px-6 py-3 bg-white text-purple-500 font-semibold rounded-lg shadow-lg hover:bg-gray-100 transition">
          Get Started
        </button>
      </header>

      {/* Features Section */}
      <section className="flex flex-col md:flex-row justify-center items-center gap-8 py-16 px-6 bg-white">
        <div className="bg-blue-500 text-white rounded-lg p-8 shadow-lg flex-1 text-center hover:scale-105 transform transition">
          <h2 className="text-2xl font-bold mb-2">Interactive Lessons</h2>
          <p>Engaging content that makes learning easy and fun.</p>
        </div>
        <div className="bg-purple-500 text-white rounded-lg p-8 shadow-lg flex-1 text-center hover:scale-105 transform transition">
          <h2 className="text-2xl font-bold mb-2">Practice Projects</h2>
          <p>Build real projects to reinforce your knowledge.</p>
        </div>
        <div className="bg-green-500 text-white rounded-lg p-8 shadow-lg flex-1 text-center hover:scale-105 transform transition">
          <h2 className="text-2xl font-bold mb-2">Community Support</h2>
          <p>Learn together with others, share ideas, and grow faster.</p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-100 text-center py-16 px-6">
        <h2 className="text-3xl font-bold mb-4">Start Your Journey Today</h2>
        <p className="mb-6 text-gray-700 max-w-lg mx-auto">
          Dive into lessons, try hands-on projects, and become a web development pro!
        </p>
        <button className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-600 transition">
          Explore Now
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-purple-600 text-white text-center py-6">
        <p>© 2025 Your Learning Hub. All rights reserved.</p>
      </footer>
    </div>
  );
}