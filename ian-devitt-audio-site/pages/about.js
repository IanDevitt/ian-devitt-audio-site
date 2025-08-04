export default function About() {
  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">About Me</h1>
      <p className="mb-4">
        Hi, I'm Ian Devitt, a podcast producer and audio engineer. I help creators deliver professional audio experiences.
      </p>
      <a href="/resume.pdf" className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600">
        Download Resume
      </a>
    </div>
  )
}
