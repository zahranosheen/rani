export default function HomePage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* ✅ Home Section */}
      <section className="py-16 bg-white shadow-md">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold text-blue-700 mb-4">
            Welcome to Tech World
          </h1>
          <p className="text-lg text-gray-700">
            Explore the latest computers, laptops, and accessories with us.
          </p>
        </div>
      </section>

      {/* ✅ About Section */}
      <section className="py-16 bg-gray-100 shadow-inner">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-700 mb-4">About Us</h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Tech World is dedicated to providing high-quality computers and
            gadgets. Our mission is to bring the latest technology at affordable
            prices for students, professionals, and businesses.
          </p>
        </div>
      </section>

      {/* ✅ Contact Section */}
      <section className="py-16 bg-white shadow-md">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-700 mb-4">Contact Us</h2>
          <p className="text-lg text-gray-700">
            📧 Email: support@techworld.com
          </p>
          <p className="text-lg text-gray-700">📞 Phone: +92 300 1234567</p>
          <p className="text-lg text-gray-700">
            🏢 Address: Main Market, Lahore, Pakistan
          </p>
        </div>
      </section>
    </div>
  );
}
