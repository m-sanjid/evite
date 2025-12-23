import { z } from "zod"

// Invitation font options
export const fontOptions = {
  serif: ["Playfair Display", "Crimson Text", "Lora", "Merriweather"],
  sans: ["Montserrat", "Poppins", "Inter", "Open Sans"],
  script: ["Great Vibes", "Allura", "Dancing Script", "Parisienne"],
} as const

// Color theme options
export const colorThemes = {
  champagne: {
    primary: "oklch(0.92 0.03 25)", // Soft champagne
    secondary: "oklch(0.88 0.04 145)", // Sage green
    accent: "oklch(0.65 0.08 15)", // Dusty rose
    background: "oklch(0.99 0.005 85)",
    foreground: "oklch(0.25 0.015 30)",
  },
  dustyRose: {
    primary: "oklch(0.75 0.08 15)", // Dusty rose
    secondary: "oklch(0.88 0.04 145)", // Sage
    accent: "oklch(0.82 0.025 85)", // Cream
    background: "oklch(0.99 0.005 85)",
    foreground: "oklch(0.25 0.015 30)",
  },
  sage: {
    primary: "oklch(0.75 0.05 145)", // Sage green
    secondary: "oklch(0.92 0.03 25)", // Champagne
    accent: "oklch(0.65 0.08 15)", // Dusty rose
    background: "oklch(0.99 0.005 85)",
    foreground: "oklch(0.25 0.015 30)",
  },
  classic: {
    primary: "oklch(0.25 0.015 30)", // Deep charcoal
    secondary: "oklch(0.95 0.01 85)", // Ivory
    accent: "oklch(0.82 0.025 85)", // Gold
    background: "oklch(0.99 0.005 85)",
    foreground: "oklch(0.25 0.015 30)",
  },
} as const

// Template types
export const templateTypes = ["traditional", "modern", "floral", "minimal", "royal"] as const

// Zod schema for invitation data
export const invitationSchema = z.object({
  id: z.string().optional(),
  slug: z.string().optional(),
  templateId: z.enum(templateTypes),

  // Couple information
  bride: z.string().min(1, "Bride's name is required"),
  groom: z.string().min(1, "Groom's name is required"),

  // Event details
  date: z.string().min(1, "Wedding date is required"),
  time: z.string().min(1, "Wedding time is required"),
  venue: z.string().min(1, "Venue is required"),
  address: z.string().optional(),

  // Content
  message: z.string().optional(),
  rsvpMessage: z.string().optional(),
  additionalNotes: z.string().optional(),

  // Design customization
  theme: z.enum(Object.keys(colorThemes) as [string, ...string[]]),
  primaryFont: z.string(),
  secondaryFont: z.string(),
  accentFont: z.string(),

  // Layout options
  showDivider: z.boolean().default(true),
  showDecorations: z.boolean().default(true),
  backgroundColor: z.string().optional(),

  // Metadata
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
})

export type Invitation = z.infer<typeof invitationSchema>

// Default invitation values
export const defaultInvitation: Invitation = {
  templateId: "traditional",
  bride: "",
  groom: "",
  date: "",
  time: "",
  venue: "",
  address: "",
  message: "Together with their families, invite you to celebrate their wedding",
  rsvpMessage: "Kindly respond by",
  additionalNotes: "",
  theme: "champagne",
  primaryFont: "Playfair Display",
  secondaryFont: "Montserrat",
  accentFont: "Great Vibes",
  showDivider: true,
  showDecorations: true,
}
