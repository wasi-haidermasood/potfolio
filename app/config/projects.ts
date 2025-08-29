export type Project = {
  title: string
  description: string
  tags: string[]
  image?: string
  link?: string
  repo?: string
}

export const projects: Project[] = [
  {
    title: "AI Background Remover",
    description: "Web app using a custom AI model to remove backgrounds.",
    tags: ["AI", "Next.js", "Tailwind"],
    image: "/bg remover.png",
    link: "#",
    repo: "#"
  },
  {
    title: "E-commerce Dashboard",
    description: "E-commerce Webiste ",
    tags: ["Next.js", "Charts", "Tailwind"],
    image: "/alalira.jpg",
    link: "https://alalira.shop/",
    repo: "#"
  },
]
