import { useState } from 'react'
import { format } from 'date-fns'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { calculateEventTotal, calculateGrandTotal } from '@/lib/package-data'
import { DetailsForm } from '@/components/details-form'
import { GrandTotalDisplay } from '@/components/grand-total-display'
import { CalendarDays, MapPin, Check } from 'lucide-react'

export function PreviewModal({
  open,
  onOpenChange,
  events,
  services,
  discountPercent,
}) {
  const [step, setStep] = useState('preview')
  const [customerDetails, setCustomerDetails] = useState(null)

  const grandTotal = calculateGrandTotal(events, services)
  const discountAmount = (grandTotal * discountPercent) / 100
  const finalTotal = grandTotal - discountAmount

  const eventsWithServices = events.filter((e) => e.selectedServices.length > 0)

  const handleDetailsSubmit = (details) => {
    setCustomerDetails(details)
    setStep('total')
  }

  const handleConfirm = () => {
    onOpenChange(false)
    setStep('preview')
    setCustomerDetails(null)
  }

  const handleBack = () => {
    setStep('preview')
  }

  const handleDetailsBack = () => {
    setStep('preview')
    setCustomerDetails(null)
  }

  const handleCloseModal = (newOpen) => {
    if (!newOpen) {
      setStep('preview')
      setCustomerDetails(null)
    }
    onOpenChange(newOpen)
  }

  return (
    <Dialog open={open} onOpenChange={handleCloseModal}>
      <DialogContent className="package-builder-theme w-[calc(100vw-2rem)] sm:max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {step === 'preview' && 'Package Summary'}
            {step === 'details' && 'Contact Information'}
            {step === 'total' && 'Order Summary'}
          </DialogTitle>
          <DialogDescription>
            {step === 'preview' && 'Review your custom wedding photography package'}
            {step === 'details' && 'Please provide your contact details'}
            {step === 'total' && 'Review your final order and pricing'}
          </DialogDescription>
        </DialogHeader>

        {step === 'preview' && (
          <div className="space-y-6 py-4">
            {eventsWithServices.map((event, index) => {
              const selectedServiceDetails = event.selectedServices
                .map((id) => services.find((s) => s.id === id))
                .filter(Boolean)

              return (
                <div key={event.id} className="space-y-3">
                  {index > 0 && <Separator />}
                  <div>
                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                      <CalendarDays className="size-4 text-primary" />
                      {event.name || 'Unnamed Event'}
                    </h4>
                    {event.date && (
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPin className="size-3" />
                        {format(event.date, 'EEEE, MMMM d, yyyy')}
                        {event.time && ` at ${event.time}`}
                      </p>
                    )}
                  </div>

                  <div className="pl-6 space-y-2">
                    {selectedServiceDetails.map((service) => (
                      <div key={service.id} className="flex items-center gap-2 text-sm">
                        <Check className="size-3 text-green-600" />
                        <span className="text-muted-foreground">{service.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}

            {eventsWithServices.length === 0 && (
              <p className="text-center text-muted-foreground py-8">
                No services selected yet
              </p>
            )}
          </div>
        )}

        {step === 'details' && (
          <DetailsForm
            onSubmit={handleDetailsSubmit}
            onBack={handleDetailsBack}
          />
        )}

        {step === 'total' && customerDetails && (
          <GrandTotalDisplay
            events={events}
            services={services}
            customerDetails={customerDetails}
            onConfirm={handleConfirm}
            onBack={handleBack}
          />
        )}

        {step === 'preview' && (
          <DialogFooter>
            <Button variant="outline" onClick={() => handleCloseModal(false)}>
              Close
            </Button>
            <Button onClick={() => setStep('details')}>Continue to Details</Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  )
}
