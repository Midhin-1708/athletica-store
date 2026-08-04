import heroImage from "../assets/images/hero.jpg";

function Hero() {
  return (
    <section id="Hero" className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24 flex flex-col-reverse lg:flex-row items-center gap-12">

        <div className="flex-1 text-center lg:text-left">
          <p className="text-blue-600 font-semibold uppercase tracking-widest mb-4">
            Premium Sports Collection
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Elevate Your Game with{" "}
            <span className="text-blue-600">Athletica</span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg leading-8 max-w-xl">
            Discover premium sports gear, footwear, and fitness equipment
            designed to help you train harder, play smarter, and perform your
            best every day.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition">
              Shop Now
            </button>

            <button className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition">
              Explore Products
            </button>
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          <img
            src={heroImage}
            alt="Athletica Sports"
            className="w-full max-w-lg rounded-2xl"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;