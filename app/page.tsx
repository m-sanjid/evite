"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Monitor, Smartphone, Download, Share2, Save, RotateCcw, Palette } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { TemplatePreview } from "@/components/templates/template-preview"
import { TemplateSelector } from "@/components/templates/template-selector"
import { InvitationEditor } from "@/components/editor/invitation-editor"
import { DesignEditor } from "@/components/editor/design-editor"
import { useInvitationStore } from "@/lib/invitation-store"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

export default function EditorPage() {
  const { invitation, isMobilePreview, setMobilePreview, resetInvitation } = useInvitationStore()
  const [activeTab, setActiveTab] = useState("content")
  const { toast } = useToast()

  const handleSave = () => {
    toast({
      title: "Saved!",
      description: "Your invitation has been saved to your browser.",
    })
  }

  const handleDownload = () => {
    toast({
      title: "Download started",
      description: "Your invitation will be downloaded as PDF.",
    })
  }

  const handleShare = () => {
    toast({
      title: "Share link copied!",
      description: "Anyone with this link can view your invitation.",
    })
  }

  const handleReset = () => {
    if (confirm("Are you sure you want to reset? All changes will be lost.")) {
      resetInvitation()
      toast({
        title: "Reset complete",
        description: "Your invitation has been reset to defaults.",
      })
    }
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <span className="font-script text-2xl">W</span>
            </div>
            <div>
              <h1 className="text-lg font-semibold text-balance">Wedding Invitation Creator</h1>
              <p className="text-xs text-muted-foreground">Create your perfect invitation</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={handleReset}>
                    <RotateCcw className="size-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Reset invitation</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={handleSave}>
                    <Save className="size-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Save changes</TooltipContent>
              </Tooltip>

              <Separator orientation="vertical" className="mx-2 h-6" />

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="sm" onClick={handleShare}>
                    <Share2 className="mr-2 size-4" />
                    Share
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Share invitation</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button size="sm" onClick={handleDownload}>
                    <Download className="mr-2 size-4" />
                    Download PDF
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Download as PDF</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </header>

      {/* Main content with split layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left panel - Editor controls */}
        <aside className="w-[400px] border-r bg-card">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex h-full flex-col">
            <div className="border-b px-4 pt-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="template">Template</TabsTrigger>
                <TabsTrigger value="content">Content</TabsTrigger>
                <TabsTrigger value="design">
                  <Palette className="mr-1 size-3" />
                  Design
                </TabsTrigger>
              </TabsList>
            </div>

            <ScrollArea className="flex-1">
              <div className="p-6">
                <TabsContent value="template" className="mt-0">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg text-balance">Choose Template</h3>
                      <p className="mt-1 text-sm text-muted-foreground text-balance">
                        Select a style for your invitation
                      </p>
                    </div>
                    <TemplateSelector />
                  </div>
                </TabsContent>

                <TabsContent value="content" className="mt-0">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg text-balance">Edit Content</h3>
                      <p className="mt-1 text-sm text-muted-foreground text-balance">
                        Add your wedding details and personal message
                      </p>
                    </div>
                    <InvitationEditor />
                  </div>
                </TabsContent>

                <TabsContent value="design" className="mt-0">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg text-balance">Customize Design</h3>
                      <p className="mt-1 text-sm text-muted-foreground text-balance">
                        Adjust colors, fonts, and decorations
                      </p>
                    </div>
                    <DesignEditor />
                  </div>
                </TabsContent>
              </div>
            </ScrollArea>
          </Tabs>
        </aside>

        {/* Right panel - Live preview */}
        <main className="flex flex-1 flex-col bg-muted/20">
          {/* Preview controls */}
          <div className="flex items-center justify-between border-b bg-card px-6 py-3">
            <h3 className="font-medium text-sm">Live Preview</h3>
            <div className="flex items-center gap-1 rounded-lg border bg-background p-1">
              <Button
                variant={!isMobilePreview ? "secondary" : "ghost"}
                size="sm"
                className="h-7 gap-2 px-3"
                onClick={() => setMobilePreview(false)}
              >
                <Monitor className="size-4" />
                <span className="text-xs">Desktop</span>
              </Button>
              <Button
                variant={isMobilePreview ? "secondary" : "ghost"}
                size="sm"
                className="h-7 gap-2 px-3"
                onClick={() => setMobilePreview(true)}
              >
                <Smartphone className="size-4" />
                <span className="text-xs">Mobile</span>
              </Button>
            </div>
          </div>

          {/* Preview area */}
          <ScrollArea className="flex-1">
            <div className="flex min-h-full items-center justify-center p-8">
              <motion.div
                key={isMobilePreview ? "mobile" : "desktop"}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className={cn("transition-all", isMobilePreview ? "w-full max-w-[375px]" : "w-full max-w-[800px]")}
              >
                <TemplatePreview invitation={invitation} />
              </motion.div>
            </div>
          </ScrollArea>
        </main>
      </div>
    </div>
  )
}
