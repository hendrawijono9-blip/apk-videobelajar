function CourseCard({ image, title, description, instructor, job, price }) {
  return (
    <article className="flex flex-wrap md:flex-col gap-3 bg-white border border-gray-200 rounded-xl p-4">
      <img src={image} alt={title} className="w-20 h-20 md:w-full md:h-48 object-cover rounded-lg bg-gray-200" />

      <div className="flex-1 min-w-0">
        <h3 className="font-heading font-semibold md:text-lg">{title}</h3>
        <p className="hidden md:block text-gray-500 my-2 line-clamp-2">{description}</p>
        <p className="font-bold text-sm mt-1">{instructor}</p>
        <p className="text-gray-500 text-sm">{job}</p>
      </div>

      <div className="w-full flex justify-between items-center">
        <span className="text-gray-500 text-sm">
          <span className="text-amber-400 text-lg">★★★</span>
          <span className="text-gray-300 text-lg">★★</span> 3.5 (86)
        </span>
        <span className="text-primary font-bold text-xl">{price}</span>
      </div>
    </article>
  )
}

export default CourseCard