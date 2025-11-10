function About() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">About Shop</h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Shop is a modern e-commerce experience focused on curated, design-driven products. We combine premium
          materials, thoughtful craftsmanship, and effortless convenience to help you elevate your everyday life.
        </p>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Our catalog is refreshed regularly with handpicked items that balance form and function—from smart devices to
          home essentials. This demo showcases how a storefront and admin dashboard can work together seamlessly.
        </p>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Built with React, Vite, Tailwind, Zustand, and React Router, Shop demonstrates how a performant frontend can be
          paired with lightweight state management to deliver delightful customer and admin experiences.
        </p>
      </div>
    </div>
  );
}

export default About;
