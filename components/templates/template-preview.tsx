"use client"
import { Heart, MapPin, Calendar, Clock } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Invitation } from "@/lib/invitation-schema"
import { colorThemes } from "@/lib/invitation-schema"

interface TemplatePreviewProps {
  invitation: Invitation
  className?: string
}

export function TemplatePreview({ invitation, className }: TemplatePreviewProps) {
  const theme = colorThemes[invitation.theme as keyof typeof colorThemes]

  const templates = {
    traditional: <TraditionalTemplate invitation={invitation} theme={theme} />,
    modern: <ModernTemplate invitation={invitation} theme={theme} />,
    floral: <FloralTemplate invitation={invitation} theme={theme} />,
    minimal: <MinimalTemplate invitation={invitation} theme={theme} />,
    royal: <RoyalTemplate invitation={invitation} theme={theme} />,
  }

  return (
    <div
      className={cn("relative overflow-hidden rounded-lg bg-white shadow-xl transition-all", className)}
      style={{
        fontFamily: `var(--font-serif)`,
        backgroundColor: theme.background,
        color: theme.foreground,
      }}
    >
      {templates[invitation.templateId as keyof typeof templates]}
    </div>
  )
}

interface TemplateComponentProps {
  invitation: Invitation
  theme: typeof colorThemes.champagne
}

function TraditionalTemplate({ invitation, theme }: TemplateComponentProps) {
  return (
    <div className="flex min-h-[600px] flex-col items-center justify-center gap-8 p-12">
      {/* Decorative top border */}
      {invitation.showDecorations && (
        <div className="absolute top-0 left-0 right-0 h-24">
          <svg className="h-full w-full" viewBox="0 0 800 100" fill="none">
            <path
              d="M0 50 Q 100 30, 200 50 T 400 50 T 600 50 T 800 50"
              stroke={theme.primary}
              strokeWidth="1"
              fill="none"
              opacity="0.4"
            />
          </svg>
        </div>
      )}

      {/* Names with accent font */}
      <div className="text-center">
        <h1
          className="text-6xl font-normal tracking-wide"
          style={{
            fontFamily: "var(--font-script)",
            color: theme.accent,
          }}
        >
          {invitation.bride || "Bride Name"}
        </h1>
        <div className="my-6 flex items-center justify-center gap-4" style={{ color: theme.primary }}>
          <div className="h-px w-16 bg-current" />
          <Heart className="size-5 fill-current" />
          <div className="h-px w-16 bg-current" />
        </div>
        <h1
          className="text-6xl font-normal tracking-wide"
          style={{
            fontFamily: "var(--font-script)",
            color: theme.accent,
          }}
        >
          {invitation.groom || "Groom Name"}
        </h1>
      </div>

      {/* Message */}
      <p
        className="max-w-md text-center text-sm leading-relaxed"
        style={{
          fontFamily: "var(--font-sans)",
          color: theme.foreground,
        }}
      >
        {invitation.message}
      </p>

      {invitation.showDivider && (
        <div className="flex items-center gap-4" style={{ color: theme.primary }}>
          <div className="h-px w-24 bg-current opacity-40" />
          <div className="size-2 rotate-45 bg-current opacity-40" />
          <div className="h-px w-24 bg-current opacity-40" />
        </div>
      )}

      {/* Event details */}
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="flex items-center gap-2" style={{ color: theme.primary }}>
          <Calendar className="size-4" />
          <span className="text-sm font-medium" style={{ fontFamily: "var(--font-sans)" }}>
            {invitation.date || "Wedding Date"}
          </span>
        </div>
        <div className="flex items-center gap-2" style={{ color: theme.primary }}>
          <Clock className="size-4" />
          <span className="text-sm font-medium" style={{ fontFamily: "var(--font-sans)" }}>
            {invitation.time || "Wedding Time"}
          </span>
        </div>
        <div className="flex items-center gap-2" style={{ color: theme.primary }}>
          <MapPin className="size-4" />
          <span className="text-sm font-medium" style={{ fontFamily: "var(--font-sans)" }}>
            {invitation.venue || "Wedding Venue"}
          </span>
        </div>
      </div>

      {/* Decorative bottom border */}
      {invitation.showDecorations && (
        <div className="absolute bottom-0 left-0 right-0 h-24 rotate-180">
          <svg className="h-full w-full" viewBox="0 0 800 100" fill="none">
            <path
              d="M0 50 Q 100 30, 200 50 T 400 50 T 600 50 T 800 50"
              stroke={theme.primary}
              strokeWidth="1"
              fill="none"
              opacity="0.4"
            />
          </svg>
        </div>
      )}
    </div>
  )
}

function ModernTemplate({ invitation, theme }: TemplateComponentProps) {
  return (
    <div className="flex min-h-[600px] flex-col gap-6 p-12">
      {/* Modern header with color block */}
      <div className="absolute top-0 left-0 right-0 h-3" style={{ backgroundColor: theme.accent }} />

      <div className="flex flex-1 flex-col justify-center gap-8">
        {/* Names with modern sans font */}
        <div>
          <h1
            className="text-5xl font-semibold uppercase tracking-wider"
            style={{
              fontFamily: "var(--font-sans)",
              color: theme.primary,
            }}
          >
            {invitation.bride || "Bride Name"}
          </h1>
          <div className="my-4 flex items-center gap-4">
            <div className="h-0.5 w-12" style={{ backgroundColor: theme.accent }} />
            <span className="text-2xl" style={{ color: theme.accent }}>
              &
            </span>
            <div className="h-0.5 w-12" style={{ backgroundColor: theme.accent }} />
          </div>
          <h1
            className="text-5xl font-semibold uppercase tracking-wider"
            style={{
              fontFamily: "var(--font-sans)",
              color: theme.primary,
            }}
          >
            {invitation.groom || "Groom Name"}
          </h1>
        </div>

        {/* Message */}
        <p
          className="max-w-lg text-base leading-relaxed"
          style={{
            fontFamily: "var(--font-sans)",
            color: theme.foreground,
          }}
        >
          {invitation.message}
        </p>

        {/* Event details in grid */}
        <div className="grid grid-cols-3 gap-6 pt-4">
          <div>
            <Calendar className="mb-2 size-5" style={{ color: theme.accent }} />
            <p
              className="text-sm font-medium uppercase tracking-wide"
              style={{
                fontFamily: "var(--font-sans)",
                color: theme.foreground,
              }}
            >
              {invitation.date || "Date"}
            </p>
          </div>
          <div>
            <Clock className="mb-2 size-5" style={{ color: theme.accent }} />
            <p
              className="text-sm font-medium uppercase tracking-wide"
              style={{
                fontFamily: "var(--font-sans)",
                color: theme.foreground,
              }}
            >
              {invitation.time || "Time"}
            </p>
          </div>
          <div>
            <MapPin className="mb-2 size-5" style={{ color: theme.accent }} />
            <p
              className="text-sm font-medium uppercase tracking-wide"
              style={{
                fontFamily: "var(--font-sans)",
                color: theme.foreground,
              }}
            >
              {invitation.venue || "Venue"}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-3" style={{ backgroundColor: theme.accent }} />
    </div>
  )
}

function FloralTemplate({ invitation, theme }: TemplateComponentProps) {
  return (
    <div className="relative flex min-h-[600px] flex-col items-center justify-center gap-8 p-12">
      {/* Floral corner decorations */}
      {invitation.showDecorations && (
        <>
          <div className="absolute top-6 left-6" style={{ color: theme.secondary }}>
            <svg className="size-16" viewBox="0 0 100 100" fill="none">
              <circle cx="20" cy="20" r="3" fill="currentColor" opacity="0.6" />
              <circle cx="40" cy="10" r="2" fill="currentColor" opacity="0.4" />
              <circle cx="10" cy="40" r="2" fill="currentColor" opacity="0.4" />
              <path d="M20 20 Q 30 15, 40 20" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.3" />
            </svg>
          </div>
          <div className="absolute top-6 right-6 rotate-90" style={{ color: theme.secondary }}>
            <svg className="size-16" viewBox="0 0 100 100" fill="none">
              <circle cx="20" cy="20" r="3" fill="currentColor" opacity="0.6" />
              <circle cx="40" cy="10" r="2" fill="currentColor" opacity="0.4" />
              <circle cx="10" cy="40" r="2" fill="currentColor" opacity="0.4" />
              <path d="M20 20 Q 30 15, 40 20" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.3" />
            </svg>
          </div>
        </>
      )}

      {/* Names */}
      <div className="text-center">
        <h1
          className="text-5xl font-normal"
          style={{
            fontFamily: "var(--font-script)",
            color: theme.primary,
          }}
        >
          {invitation.bride || "Bride Name"}
        </h1>
        <div className="my-6" style={{ color: theme.secondary }}>
          <Heart className="mx-auto size-6 fill-current" />
        </div>
        <h1
          className="text-5xl font-normal"
          style={{
            fontFamily: "var(--font-script)",
            color: theme.primary,
          }}
        >
          {invitation.groom || "Groom Name"}
        </h1>
      </div>

      {/* Message */}
      <p
        className="max-w-md text-center text-sm leading-relaxed"
        style={{
          fontFamily: "var(--font-sans)",
          color: theme.foreground,
        }}
      >
        {invitation.message}
      </p>

      {invitation.showDivider && (
        <div className="flex items-center gap-3" style={{ color: theme.secondary }}>
          <div className="size-1.5 rounded-full bg-current opacity-50" />
          <div className="h-px w-20 bg-current opacity-30" />
          <div className="size-1.5 rounded-full bg-current opacity-50" />
          <div className="h-px w-20 bg-current opacity-30" />
          <div className="size-1.5 rounded-full bg-current opacity-50" />
        </div>
      )}

      {/* Event details */}
      <div className="flex flex-col items-center gap-3 text-center">
        <p
          className="text-sm font-medium"
          style={{
            fontFamily: "var(--font-sans)",
            color: theme.foreground,
          }}
        >
          {invitation.date || "Wedding Date"} at {invitation.time || "Time"}
        </p>
        <p
          className="text-sm font-medium"
          style={{
            fontFamily: "var(--font-sans)",
            color: theme.foreground,
          }}
        >
          {invitation.venue || "Wedding Venue"}
        </p>
      </div>

      {/* Bottom floral decorations */}
      {invitation.showDecorations && (
        <>
          <div className="absolute bottom-6 left-6 rotate-180" style={{ color: theme.secondary }}>
            <svg className="size-16" viewBox="0 0 100 100" fill="none">
              <circle cx="20" cy="20" r="3" fill="currentColor" opacity="0.6" />
              <circle cx="40" cy="10" r="2" fill="currentColor" opacity="0.4" />
              <circle cx="10" cy="40" r="2" fill="currentColor" opacity="0.4" />
              <path d="M20 20 Q 30 15, 40 20" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.3" />
            </svg>
          </div>
          <div className="absolute bottom-6 right-6 -rotate-90" style={{ color: theme.secondary }}>
            <svg className="size-16" viewBox="0 0 100 100" fill="none">
              <circle cx="20" cy="20" r="3" fill="currentColor" opacity="0.6" />
              <circle cx="40" cy="10" r="2" fill="currentColor" opacity="0.4" />
              <circle cx="10" cy="40" r="2" fill="currentColor" opacity="0.4" />
              <path d="M20 20 Q 30 15, 40 20" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.3" />
            </svg>
          </div>
        </>
      )}
    </div>
  )
}

function MinimalTemplate({ invitation, theme }: TemplateComponentProps) {
  return (
    <div className="flex min-h-[600px] flex-col items-center justify-center gap-10 p-12">
      {/* Names - ultra clean */}
      <div className="text-center">
        <h1
          className="text-4xl font-light tracking-widest uppercase"
          style={{
            fontFamily: "var(--font-sans)",
            color: theme.primary,
            letterSpacing: "0.2em",
          }}
        >
          {invitation.bride || "Bride"}
        </h1>
        <div className="my-8">
          <div className="mx-auto h-px w-32" style={{ backgroundColor: theme.accent }} />
        </div>
        <h1
          className="text-4xl font-light tracking-widest uppercase"
          style={{
            fontFamily: "var(--font-sans)",
            color: theme.primary,
            letterSpacing: "0.2em",
          }}
        >
          {invitation.groom || "Groom"}
        </h1>
      </div>

      {/* Message */}
      <p
        className="max-w-sm text-center text-xs uppercase tracking-widest"
        style={{
          fontFamily: "var(--font-sans)",
          color: theme.foreground,
          letterSpacing: "0.15em",
        }}
      >
        {invitation.message}
      </p>

      {/* Event details - minimalist style */}
      <div className="flex flex-col items-center gap-2 text-center">
        <p
          className="text-xs uppercase tracking-widest"
          style={{
            fontFamily: "var(--font-sans)",
            color: theme.foreground,
            letterSpacing: "0.15em",
          }}
        >
          {invitation.date || "Date"}
        </p>
        <p
          className="text-xs uppercase tracking-widest"
          style={{
            fontFamily: "var(--font-sans)",
            color: theme.foreground,
            letterSpacing: "0.15em",
          }}
        >
          {invitation.time || "Time"}
        </p>
        <div className="my-2 h-px w-16" style={{ backgroundColor: theme.accent }} />
        <p
          className="text-xs uppercase tracking-widest"
          style={{
            fontFamily: "var(--font-sans)",
            color: theme.foreground,
            letterSpacing: "0.15em",
          }}
        >
          {invitation.venue || "Venue"}
        </p>
      </div>
    </div>
  )
}

function RoyalTemplate({ invitation, theme }: TemplateComponentProps) {
  return (
    <div
      className="relative flex min-h-[600px] flex-col items-center justify-center gap-8 border-8 p-12"
      style={{ borderColor: theme.accent }}
    >
      {/* Ornate top decoration */}
      {invitation.showDecorations && (
        <div className="absolute top-8 left-1/2 -translate-x-1/2" style={{ color: theme.accent }}>
          <svg className="h-12 w-32" viewBox="0 0 200 60" fill="none">
            <path
              d="M10 30 L 30 15 L 50 30 L 70 15 L 90 30 L 110 15 L 130 30 L 150 15 L 170 30 L 190 15"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
            <circle cx="100" cy="30" r="5" fill="currentColor" />
          </svg>
        </div>
      )}

      {/* Names with royal styling */}
      <div className="text-center">
        <h1
          className="text-6xl font-bold tracking-wide"
          style={{
            fontFamily: "var(--font-serif)",
            color: theme.primary,
          }}
        >
          {invitation.bride || "Bride Name"}
        </h1>
        <div className="my-6 flex items-center justify-center gap-6" style={{ color: theme.accent }}>
          <div className="h-0.5 w-20 bg-current" />
          <Heart className="size-6 fill-current" />
          <div className="h-0.5 w-20 bg-current" />
        </div>
        <h1
          className="text-6xl font-bold tracking-wide"
          style={{
            fontFamily: "var(--font-serif)",
            color: theme.primary,
          }}
        >
          {invitation.groom || "Groom Name"}
        </h1>
      </div>

      {/* Message */}
      <p
        className="max-w-md text-center text-sm font-medium leading-relaxed"
        style={{
          fontFamily: "var(--font-serif)",
          color: theme.foreground,
        }}
      >
        {invitation.message}
      </p>

      {invitation.showDivider && (
        <div className="flex items-center gap-4" style={{ color: theme.accent }}>
          <div className="size-2 rotate-45 border-2 border-current" />
          <div className="h-px w-16 bg-current" />
          <div className="size-3 rounded-full bg-current" />
          <div className="h-px w-16 bg-current" />
          <div className="size-2 rotate-45 border-2 border-current" />
        </div>
      )}

      {/* Event details */}
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="flex items-center gap-3" style={{ color: theme.primary }}>
          <Calendar className="size-5" />
          <span className="text-sm font-semibold uppercase tracking-wide" style={{ fontFamily: "var(--font-sans)" }}>
            {invitation.date || "Wedding Date"}
          </span>
        </div>
        <div className="flex items-center gap-3" style={{ color: theme.primary }}>
          <Clock className="size-5" />
          <span className="text-sm font-semibold uppercase tracking-wide" style={{ fontFamily: "var(--font-sans)" }}>
            {invitation.time || "Wedding Time"}
          </span>
        </div>
        <div className="flex items-center gap-3" style={{ color: theme.primary }}>
          <MapPin className="size-5" />
          <span className="text-sm font-semibold uppercase tracking-wide" style={{ fontFamily: "var(--font-sans)" }}>
            {invitation.venue || "Wedding Venue"}
          </span>
        </div>
      </div>

      {/* Ornate bottom decoration */}
      {invitation.showDecorations && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 rotate-180" style={{ color: theme.accent }}>
          <svg className="h-12 w-32" viewBox="0 0 200 60" fill="none">
            <path
              d="M10 30 L 30 15 L 50 30 L 70 15 L 90 30 L 110 15 L 130 30 L 150 15 L 170 30 L 190 15"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
            <circle cx="100" cy="30" r="5" fill="currentColor" />
          </svg>
        </div>
      )}
    </div>
  )
}
