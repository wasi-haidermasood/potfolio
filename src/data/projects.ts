export type Project = {
  title: string
  description: string
  tags: string[]
  image?: string
  link?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    title: "Project One",
    description: "Description of project one.",
    tags: ["Next.js", "Tailwind"],
    image: "/preview.jpg",
    link: "#",
    featured: true
  },
  {
    title: "Project Two",
    description: "Description of project two.",
    tags: ["React", "Node"],
    image: "/preview.jpg",
    link: "#",
    featured: false
  }
]
