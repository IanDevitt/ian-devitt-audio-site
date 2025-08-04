export default function Portfolio() {
  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Portfolio</h1>
      <p className="mb-4">Audio samples will be embedded here.</p>
      <audio controls className="w-full">
        <source src="/sample.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </div>
  )
}
