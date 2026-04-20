"use client"

import { FaDiscord, FaGithub, FaInstagram } from "react-icons/fa"
import { FiMail, FiSend } from "react-icons/fi"
import type { ComponentType } from "react"
import { useState, type ChangeEvent, type FormEvent } from "react"

type ContactItem = {
  label: string
  value: string
  href: string
  icon: ComponentType<{ className?: string }>
}

const CONTACT_ITEMS: ContactItem[] = [
  {
    label: "Instagram",
    value: "rfd_hlmi08",
    href: "https://instagram.com/rfd_hlmi08",
    icon: FaInstagram,
  },
  {
    label: "GitHub",
    value: "RazorPG",
    href: "https://github.com/RazorPG",
    icon: FaGithub,
  },
  {
    label: "Discord",
    value: "rapid22",
    href: "https://discord.com/",
    icon: FaDiscord,
  },
  {
    label: "Email",
    value: "rafidhilmi0504@gmail.com",
    href: "mailto:rafidhilmi0504@gmail.com",
    icon: FiMail,
  },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState<{
    type: "success" | "error"
    text: string
  } | null>(null)

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitMessage(null)
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = (await response.json()) as { message?: string }

      if (!response.ok) {
        throw new Error(result.message ?? "Gagal mengirim pesan.")
      }

      setSubmitMessage({
        type: "success",
        text: "Pesan berhasil dikirim. Terima kasih sudah menghubungi saya.",
      })
      setFormData({ name: "", email: "", message: "" })
    } catch (error) {
      setSubmitMessage({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "Terjadi kesalahan saat mengirim pesan.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="w-full">
      <h2 className="mx-auto w-fit text-3xl md:text-4xl font-semibold text-[#d7ffe8] after:mt-2 after:block after:h-1 after:w-full after:rounded-full after:bg-[#10B981] after:content-['']">
        Contact
      </h2>

      <div className="mt-10 grid w-full grid-cols-1 gap-8 lg:grid-cols-2">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="text-lg md:text-xl font-medium text-[#1de7a6]"
            >
              Nama
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Nama Anda"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-[#0e8f67]/80 bg-[#181a1f] px-5 py-4 text-xl text-[#d7ffe8] outline-none transition-colors placeholder:text-[#8a98a3] focus:border-[#20dca0]"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-lg md:text-xl font-medium text-[#1de7a6]"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="email@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-[#0e8f67]/80 bg-[#181a1f] px-5 py-4 text-xl text-[#d7ffe8] outline-none transition-colors placeholder:text-[#8a98a3] focus:border-[#20dca0]"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="message"
              className="text-lg md:text-xl font-medium text-[#1de7a6]"
            >
              Pesan
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Tulis pesan Anda di sini..."
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full resize-none rounded-xl border border-[#0e8f67]/80 bg-[#181a1f] px-5 py-4 text-lg md:text-xl text-[#d7ffe8] outline-none transition-colors placeholder:text-[#8a98a3] focus:border-[#20dca0]"
            />
          </div>

          {submitMessage ? (
            <p
              className={`rounded-xl border px-4 py-3 text-base md:text-lg ${
                submitMessage.type === "success"
                  ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-300"
                  : "border-red-500/50 bg-red-500/10 text-red-300"
              }`}
            >
              {submitMessage.text}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#18c78f] p-3 md:px-6 md:py-4 text-lg md:text-xl font-medium text-[#02241a] transition-colors hover:bg-[#20dca0] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FiSend className="text-xl" />
            {isSubmitting ? "Mengirim..." : "Kirim Pesan"}
          </button>
        </form>

        <div>
          <h3 className="mb-5 text-lg md:text-xl font-semibold text-[#1de7a6]">
            Connect With Me
          </h3>
          <div className="space-y-4">
            {CONTACT_ITEMS.map(item => {
              const Icon = item.icon

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-5 rounded-xl border border-[#0e8f67]/80 bg-[#181a1f] px-5 py-2 transition-colors hover:border-[#1de7a6]"
                >
                  <span className="inline-flex h-10 w-10 md:h-14 md:w-14 items-center justify-center rounded-full bg-[#18c78f] text-[#03271d]">
                    <Icon className="text-xl md:text-3xl" />
                  </span>

                  <span className="flex flex-col">
                    <span className="text-lg text-[#1de7a6]">{item.label}</span>
                    <span className="text-base text-[#b4c1c9]">
                      {item.value}
                    </span>
                  </span>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
