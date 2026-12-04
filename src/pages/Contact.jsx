import React, { useState } from 'react'
import emailjs from '@emailjs/browser'

import {
  FaMessage,
  FaEnvelope,
  FaPhone,
  FaLocationDot,
  FaCheck,
  FaPaperPlane
} from 'react-icons/fa6'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus('')

    try {
      await emailjs.send(
        'service_1232l5d',
        'template_979ay6l',
        {
          from_name: formData.name,
          from_email: formData.email,
          reply_to: formData.email,
          message: formData.message
        },
        'POVJxK3b0I7lm5a7D'
      )

      setStatus('Your message has been sent successfully!')
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      console.error('EmailJS Error:', error)
      setStatus('Message could not be sent. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const services = [
    'Responsive Website Design',
    'Frontend Web Development',
    'Modern UI Design'
  ]

  return (
    <section
      id="contact"
      className="min-h-screen px-5 md:px-10 py-16 bg-[#f8f6f1]"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <p className="text-orange-500 font-semibold tracking-[3px] text-sm">
            GET IN TOUCH
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
            Contact Me
          </h1>

          <p className="text-gray-500 mt-4">
            Let's work together and create something amazing!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Contact Information */}
          <div className="bg-gray-900 text-white rounded-3xl p-8 md:p-10">
            <h2 className="text-2xl font-bold mb-3">
              Let's talk about your project
            </h2>

            <p className="text-gray-300 leading-7 mb-10">
              Have a project in mind or need a website? I'd love
              to hear from you.
            </p>

            <div className="space-y-7">

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-orange-400 text-xl" />
                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <p>safasultan296@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FaPhone className="text-orange-400 text-xl" />
                <div>
                  <p className="text-gray-400 text-sm">Phone</p>
                  <p>+92 3260690805</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FaLocationDot className="text-orange-400 text-xl" />
                <div>
                  <p className="text-gray-400 text-sm">Location</p>
                  <p>Lahore, Pakistan</p>
                </div>
              </div>

            </div>

            <div className="border-t border-gray-700 mt-10 pt-8">
              <h3 className="text-xl font-bold mb-5">My Services</h3>

              <div className="space-y-4">
                {services.map((service) => (
                  <p key={service} className="flex items-center gap-3 text-gray-300">
                    <FaCheck className="text-orange-400" />
                    {service}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-lg border border-orange-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Send Me a Message
            </h2>

            <p className="text-gray-500 mb-8">
              Fill out the form below and I'll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-orange-400"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-orange-400"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  rows="5"
                  required
                  className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-orange-400 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 bg-gray-900 text-white py-4 rounded-xl font-semibold hover:bg-orange-500 transition duration-300 disabled:opacity-60"
              >
                {loading ? 'Sending...' : 'Send Message'}
                <FaPaperPlane />
              </button>

              {status && (
                <p className="text-center text-sm text-gray-700">
                  {status}
                </p>
              )}

            </form>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact