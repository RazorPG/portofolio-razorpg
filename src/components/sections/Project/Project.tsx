import ProjectCard from "@/src/components/ui/ProjectCard"

const PROJECTS = [
  {
    title: "Kicau Mania Speed",
    description:
      "sebuah permainan interaktif berbasis web yang memanfaatkan teknologi pendeteksi gerakan tangan (Hand Tracking) menggunakan webcam. Dalam game ini, pemain ditantang untuk melakukan gerakan mengayunkan tangan secepat mungkin untuk mendapatkan skor tertinggi!",
    imageSrc: "/images/thumbs/kicau-mania-speed.png",
    imageAlt: "Kicau Mania Speed",
    techStack: ["Next.js", "Tailwind CSS", "MongoDB", "Clerk"],
    repoUrl: "https://github.com/RazorPG/kicau-mania-speed",
    demoUrl: "https://kicau-mania-speed.vercel.app/",
  },
  {
    title: "Sketchly",
    description:
      "aplikasi whiteboard berbasis web untuk membuat, mengelola, dan menggambar di workspace digital. Aplikasi ini dibangun dengan Next.js, Clerk untuk autentikasi, Prisma untuk akses database PostgreSQL, dan canvas SVG untuk menggambar bebas di dalam workspace.",
    imageSrc: "/images/thumbs/sketchly.png",
    imageAlt: "Sketchly",
    techStack: ["Next.js", "Clerk", "Prisma", "PostgreSQL", "Tailwind CSS"],
    repoUrl: "https://github.com/RazorPG/sketchly",
    demoUrl: "https://sketchly-liart.vercel.app/",
  },
  {
    title: "Morgans News",
    description:
      "Platform berita online dengan fitur personalisasi, kategori, dan sistem komentar. Aplikasi ini juga memiliki fitur admin untuk membuat berita",
    imageSrc: "/images/thumbs/morgans-news.png",
    imageAlt: "Morgans News",
    techStack: [
      "React",
      "Next.js",
      "Node.js",
      "MongoDB",
      "Express",
      "Tailwind CSS",
      "TypeScript",
    ],
    repoUrl: "https://github.com/RazorPG/fe-morgans-news",
    demoUrl: "https://morgans-news.vercel.app/",
  },
  {
    title: "Ngalor Ngidul Net",
    description:
      "Aplikasi untuk mengisi waktu luang dengan melontarkan pikiran random dari postingan. Aplikasi seperti media sosial dengan fitur posting, komentar, dan like untuk berbagi pikiran random dengan pengguna lain.",
    imageSrc: "/images/thumbs/ngalor-ngidul-net.png",
    imageAlt: "Ngalor Ngidul Net",
    techStack: ["EJS", "Express", "Node.js", "MongoDB", "Bootstrap"],
    repoUrl: "https://github.com/RazorPG/ngalor-ngidul-net",
    demoUrl: "https://ngalor-ngidul-net.vercel.app/",
  },
  {
    title: "Chat App",
    description:
      "Aplikasi chat realtime dengan room system, online presence, dan notifikasi pesan instan.",
    imageSrc: "/images/thumbs/chat-app.png",
    imageAlt: "Chat App",
    techStack: ["Vue", "Nuxt.js", "Tailwind CSS", "MongoDB"],
    repoUrl: "https://github.com/RazorPG/chat-app",
    demoUrl: "https://chat-app-green-nine-80.vercel.app",
  },
  {
    title: "Calculator App",
    description:
      "Aplikasi kalkulator dengan fitur dasar, history, dan mode gelap untuk pengalaman pengguna yang nyaman.",
    imageSrc: "/images/thumbs/calculator-app.png",
    imageAlt: "Calculator App",
    techStack: ["Vue.js", "Tailwind CSS"],
    repoUrl: "https://github.com/RazorPG/calculator-app",
    demoUrl: "https://calculator-app-five-iota.vercel.app/",
  },
  {
    title: "Todo List App",
    description:
      "Aplikasi daftar tugas dengan fitur penambahan, penghapusan, dan penandaian tugas selesai.",
    imageSrc: "/images/thumbs/todo-list-app.png",
    imageAlt: "Todo List App",
    techStack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    repoUrl: "https://github.com/RazorPG/todo-list-app",
    demoUrl: "https://to-do-list-app-navy-seven.vercel.app/",
  },
  {
    title: "Calculator Love App",
    description:
      "Aplikasi kalkulator cinta untuk menghitung kecocokan antara dua nama berdasarkan algoritma pengacakan sederhana",
    imageSrc: "/images/thumbs/calculator-love-app.png",
    imageAlt: "Calculator Love App",
    techStack: ["HTML", "CSS", "JavaScript"],
    repoUrl: "#",
    demoUrl: "https://calculator-love-one.vercel.app/",
  },
]

export default function Project() {
  return (
    <section
      id="project"
      className="flex flex-col justify-center items-center w-full"
    >
      <h2 className="text-3xl md:text-4xl font-semibold text-[#d7ffe8] after:content-[''] after:block after:w-full after:h-1 after:bg-[#10B981] after:rounded-full after:mt-2">
        Project
      </h2>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            imageSrc={project.imageSrc}
            imageAlt={project.imageAlt}
            techStack={project.techStack}
            repoUrl={project.repoUrl}
            demoUrl={project.demoUrl}
          />
        ))}
      </div>
    </section>
  )
}
