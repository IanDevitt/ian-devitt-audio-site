export default function Contact() {
  return (
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Contact Me</h1>
      <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" className="space-y-4">
        <input type="text" name="name" placeholder="Your Name" className="w-full p-2 rounded text-black" required />
        <input type="email" name="email" placeholder="Your Email" className="w-full p-2 rounded text-black" required />
        <textarea name="message" placeholder="Your Message" className="w-full p-2 rounded text-black" rows="4" required></textarea>
        <button type="submit" className="bg-teal-500 text-white px-4 py-2 rounded hover:bg-teal-600">Send</button>
      </form>
    </div>
  )
}
