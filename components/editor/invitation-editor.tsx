"use client"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useInvitationStore } from "@/lib/invitation-store"
import { cn } from "@/lib/utils"

export function InvitationEditor() {
  const { invitation, updateInvitation } = useInvitationStore()
  const dateValue = invitation.date ? new Date(invitation.date) : undefined

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      updateInvitation({ date: format(date, "MMMM dd, yyyy") })
    }
  }

  return (
    <div className="space-y-6">
      {/* Couple Information */}
      <div className="space-y-4">
        <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Couple</h4>

        <div className="space-y-2">
          <Label htmlFor="bride">Bride's Name</Label>
          <Input
            id="bride"
            value={invitation.bride}
            onChange={(e) => updateInvitation({ bride: e.target.value })}
            placeholder="Enter bride's name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="groom">Groom's Name</Label>
          <Input
            id="groom"
            value={invitation.groom}
            onChange={(e) => updateInvitation({ groom: e.target.value })}
            placeholder="Enter groom's name"
          />
        </div>
      </div>

      {/* Event Details */}
      <div className="space-y-4">
        <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Event Details</h4>

        <div className="space-y-2">
          <Label>Wedding Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn("w-full justify-start text-left font-normal", !dateValue && "text-muted-foreground")}
              >
                <CalendarIcon className="mr-2 size-4" />
                {dateValue ? format(dateValue, "PPP") : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" selected={dateValue} onSelect={handleDateSelect} initialFocus />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <Label htmlFor="time">Wedding Time</Label>
          <Input
            id="time"
            value={invitation.time}
            onChange={(e) => updateInvitation({ time: e.target.value })}
            placeholder="e.g., 4:00 PM"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="venue">Venue Name</Label>
          <Input
            id="venue"
            value={invitation.venue}
            onChange={(e) => updateInvitation({ venue: e.target.value })}
            placeholder="Enter venue name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="address">Address (Optional)</Label>
          <Input
            id="address"
            value={invitation.address || ""}
            onChange={(e) => updateInvitation({ address: e.target.value })}
            placeholder="Enter venue address"
          />
        </div>
      </div>

      {/* Messages */}
      <div className="space-y-4">
        <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Messages</h4>

        <div className="space-y-2">
          <Label htmlFor="message">Invitation Message</Label>
          <Textarea
            id="message"
            value={invitation.message || ""}
            onChange={(e) => updateInvitation({ message: e.target.value })}
            placeholder="Your personal message"
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="rsvpMessage">RSVP Message (Optional)</Label>
          <Input
            id="rsvpMessage"
            value={invitation.rsvpMessage || ""}
            onChange={(e) => updateInvitation({ rsvpMessage: e.target.value })}
            placeholder="e.g., Kindly respond by..."
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="additionalNotes">Additional Notes (Optional)</Label>
          <Textarea
            id="additionalNotes"
            value={invitation.additionalNotes || ""}
            onChange={(e) => updateInvitation({ additionalNotes: e.target.value })}
            placeholder="Any other information"
            rows={2}
          />
        </div>
      </div>
    </div>
  )
}
