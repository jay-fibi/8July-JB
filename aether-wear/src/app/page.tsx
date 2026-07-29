export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center space-y-8">
          <h1 className="text-6xl font-bold tracking-tight">
            Aether Wear
          </h1>
          <p className="text-2xl text-gray-600 dark:text-gray-400">
            Minimal. Timeless. Premium.
          </p>
          <div className="flex gap-4 justify-center mt-8">
            <a
              href="/shop"
              className="px-8 py-3 bg-black text-white rounded-md hover:bg-gray-800 transition"
            >
              Shop Now
            </a>
            <a
              href="/about"
              className="px-8 py-3 border border-black rounded-md hover:bg-gray-50 transition"
            >
              Learn More
            </a>
          </div>
        </div>

        <section className="mt-24">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {['Men', 'Women', 'Accessories'].map((category) => (
              <div
                key={category}
                className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center hover:scale-105 transition cursor-pointer"
              >
                <h3 className="text-2xl font-semibold">{category}</h3>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 text-center">
          <h2 className="text-3xl font-bold mb-4">Why Choose Aether Wear?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Premium Quality</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Crafted from the finest materials for lasting comfort and style.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Timeless Design</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Classic pieces that transcend trends and seasons.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Sustainable</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Committed to ethical production and environmental responsibility.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
