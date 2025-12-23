"use client"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { useInvitationStore } from "@/lib/invitation-store"
import { colorThemes, fontOptions } from "@/lib/invitation-schema"

export function DesignEditor() {
  const { invitation, updateInvitation } = useInvitationStore()

  return (
    <div className="space-y-6">
      {/* Color Theme */}
      <div className="space-y-4">
        <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Color Theme</h4>

        <div className="space-y-2">
          <Label htmlFor="theme">Theme</Label>
          <Select value={invitation.theme} onValueChange={(value) => updateInvitation({ theme: value })}>
            <SelectTrigger id="theme">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.keys(colorThemes).map((theme) => (
                <SelectItem key={theme} value={theme}>
                  <div className="flex items-center gap-2">
                    <div
                      className="size-4 rounded-full border"
                      style={{
                        backgroundColor: colorThemes[theme as keyof typeof colorThemes].primary,
                      }}
                    />
                    <span className="capitalize">{theme.replace(/([A-Z])/g, " $1").trim()}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Typography */}
      <div className="space-y-4">
        <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Typography</h4>

        <div className="space-y-2">
          <Label htmlFor="primaryFont">Primary Font (Names)</Label>
          <Select value={invitation.primaryFont} onValueChange={(value) => updateInvitation({ primaryFont: value })}>
            <SelectTrigger id="primaryFont">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">Script Fonts</div>
              {fontOptions.script.map((font) => (
                <SelectItem key={font} value={font}>
                  {font}
                </SelectItem>
              ))}
              <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">Serif Fonts</div>
              {fontOptions.serif.map((font) => (
                <SelectItem key={font} value={font}>
                  {font}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="secondaryFont">Secondary Font (Body)</Label>
          <Select
            value={invitation.secondaryFont}
            onValueChange={(value) => updateInvitation({ secondaryFont: value })}
          >
            <SelectTrigger id="secondaryFont">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {fontOptions.sans.map((font) => (
                <SelectItem key={font} value={font}>
                  {font}
                </SelectItem>
              ))}
              {fontOptions.serif.map((font) => (
                <SelectItem key={font} value={font}>
                  {font}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="accentFont">Accent Font (Details)</Label>
          <Select value={invitation.accentFont} onValueChange={(value) => updateInvitation({ accentFont: value })}>
            <SelectTrigger id="accentFont">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {fontOptions.sans.map((font) => (
                <SelectItem key={font} value={font}>
                  {font}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Decorations */}
      <div className="space-y-4">
        <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Decorations</h4>

        <div className="flex items-center justify-between">
          <Label htmlFor="showDivider" className="cursor-pointer">
            Show Dividers
          </Label>
          <Switch
            id="showDivider"
            checked={invitation.showDivider}
            onCheckedChange={(checked) => updateInvitation({ showDivider: checked })}
          />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="showDecorations" className="cursor-pointer">
            Show Decorative Elements
          </Label>
          <Switch
            id="showDecorations"
            checked={invitation.showDecorations}
            onCheckedChange={(checked) => updateInvitation({ showDecorations: checked })}
          />
        </div>
      </div>
    </div>
  )
}
