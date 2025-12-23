"use client"
import Image from "next/image"
import { Check } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { templates } from "@/lib/templates"
import { useInvitationStore } from "@/lib/invitation-store"

export function TemplateSelector() {
  const { invitation, updateInvitation } = useInvitationStore()

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {templates.map((template) => (
        <Card
          key={template.id}
          className={cn(
            "group cursor-pointer transition-all hover:shadow-lg",
            invitation.templateId === template.id && "ring-2 ring-primary",
          )}
          onClick={() => updateInvitation({ templateId: template.id })}
        >
          <CardContent className="p-0">
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-lg">
              <Image
                src={template.preview || "/placeholder.svg"}
                alt={template.name}
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
              {invitation.templateId === template.id && (
                <div className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-5" />
                </div>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-base text-balance">{template.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground text-balance">{template.description}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
