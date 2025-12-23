export interface Template {
  id: string
  name: string
  description: string
  preview: string
  category: "traditional" | "modern" | "floral" | "minimal" | "royal"
}

export const templates: Template[] = [
  {
    id: "traditional",
    name: "Traditional Elegance",
    description: "Classic design with serif typography and elegant borders",
    preview: "/traditional-wedding-invitation-with-elegant-border.jpg",
    category: "traditional",
  },
  {
    id: "modern",
    name: "Modern Minimalist",
    description: "Clean lines and contemporary typography",
    preview: "/modern-minimal-wedding-invitation-with-clean-lines.jpg",
    category: "modern",
  },
  {
    id: "floral",
    name: "Floral Romance",
    description: "Delicate floral illustrations and soft colors",
    preview: "/floral-wedding-invitation-with-romantic-flowers.jpg",
    category: "floral",
  },
  {
    id: "minimal",
    name: "Simple & Chic",
    description: "Minimalist design with refined details",
    preview: "/minimalist-chic-wedding-invitation.jpg",
    category: "minimal",
  },
  {
    id: "royal",
    name: "Royal Luxe",
    description: "Ornate details and luxurious styling",
    preview: "/royal-luxury-wedding-invitation-with-ornate-detail.jpg",
    category: "royal",
  },
]

export function getTemplateById(id: string): Template | undefined {
  return templates.find((template) => template.id === id)
}
