import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { formatPrice, calculateGrandTotal } from '@/lib/package-data'
import { Check, Mail, Phone, User } from 'lucide-react'

export function GrandTotalDisplay({
  events,
  services,
  customerDetails,
  onConfirm,
  onBack,
}) {
  const grandTotal = calculateGrandTotal(events, services)
  const eventsWithServices = events.filter((e) => e.selectedServices.length > 0)

  return (
    <div className="space-y-6 py-4">
      {/* Customer Details Summary */}
      <div className="space-y-3 bg-accent/50 p-4 rounded-lg">
        <div className="flex min-w-0 flex-wrap items-center gap-2 text-sm">
          <User className="size-4 text-primary" />
          <span className="text-muted-foreground">Name:</span>
          <span className="min-w-0 break-words font-medium text-foreground">{customerDetails.name}</span>
        </div>
        <div className="flex min-w-0 flex-wrap items-center gap-2 text-sm">
          <Mail className="size-4 text-primary" />
          <span className="text-muted-foreground">Email:</span>
          <span className="min-w-0 break-all font-medium text-foreground">{customerDetails.email}</span>
        </div>
        <div className="flex min-w-0 flex-wrap items-center gap-2 text-sm">
          <Phone className="size-4 text-primary" />
          <span className="text-muted-foreground">Phone:</span>
          <span className="min-w-0 break-words font-medium text-foreground">{customerDetails.phone}</span>
        </div>
      </div>

      <Separator />

      {/* Events Summary */}
      <div className="space-y-3">
        <h4 className="font-semibold text-foreground">Package Summary</h4>
        {eventsWithServices.map((event, index) => (
          <div key={event.id} className="space-y-2">
            {index > 0 && <Separator />}
            <div className="text-sm">
              <p className="font-medium text-foreground">{event.name}</p>
              <p className="text-xs text-muted-foreground">
                {event.date?.toLocaleDateString()} {event.time && `at ${event.time}`}
              </p>
            </div>
            <div className="pl-4 space-y-1">
              {event.selectedServices.map((serviceId) => {
                const service = services.find((s) => s.id === serviceId)
                return (
                  <div
                    key={serviceId}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <Check className="size-3 text-green-600" />
                    {service?.name}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <Separator />

      {/* Grand Total */}
      <div className="bg-primary/5 p-4 rounded-lg space-y-2">
        <div className="flex flex-col gap-1 text-lg sm:flex-row sm:items-center sm:justify-between">
          <span className="font-semibold text-foreground">Grand Total</span>
          <span className="text-2xl font-bold text-primary">
            {formatPrice(grandTotal)}
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          This is the total cost for your complete wedding photography package
        </p>
      </div>

      <Separator className="my-4" />

      {/* Action Buttons */}
      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
        <Button variant="outline" onClick={onBack} className="w-full sm:flex-1">
          Back
        </Button>
        <Button onClick={onConfirm} className="w-full sm:flex-1">
          Confirm & Proceed
        </Button>
      </div>
    </div>
  )
}
