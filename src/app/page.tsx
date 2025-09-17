const Home = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center py-16">
      <img
        src="img.jpg"
        alt="Nature"
        className="w-80 h-52 object-cover rounded-xl shadow-md" // chhota size
      />
      <h1 className="text-4xl font-bold mt-8">Welcome</h1>
      <p className="mt-4 text-lg text-gray-600">
        This is the second simple site built with Next.js 15 + TailwindCSS.
      </p>
    </section>
  )
}

export default Home
