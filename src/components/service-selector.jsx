import {
  Camera,
  Video,
  Focus,
  Film,
  Sparkles,
  Clapperboard,
  Plane,
  Check,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const iconMap = {
  Camera: Camera,
  Video: Video,
  Focus: Focus,
  Film: Film,
  Sparkles: Sparkles,
  Clapperboard: Clapperboard,
  Plane: Plane,
}

export function ServiceSelector({ services, selectedServices, onToggle }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {services.map((service) => {
        const Icon = iconMap[service.icon] || Camera
        const isSelected = selectedServices.includes(service.id)

        return (
          <button
            key={service.id}
            type="button"
            onClick={() => onToggle(service.id)}
            className={cn(
              'relative flex w-full items-start gap-3 p-3 rounded-lg border-2 transition-all duration-200 text-left group',
              isSelected
                ? 'border-primary bg-primary/5 shadow-sm'
                : 'border-border hover:border-primary/50 hover:bg-accent/50'
            )}
          >
            {/* Selection Indicator */}
            <div
              className={cn(
                'absolute top-3 right-3 size-5 rounded-full flex items-center justify-center transition-all duration-200',
                isSelected
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted border border-border group-hover:border-primary/50'
              )}
            >
              {isSelected && <Check className="size-3" />}
            </div>

            {/* Icon */}
            <div
              className={cn(
                'size-8 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200',
                isSelected
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary'
              )}
            >
              <Icon className="size-4" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0 pr-7">
              <h4 className="break-words font-medium text-foreground text-sm leading-tight">
                {service.name}
              </h4>
              <p className="break-words text-xs text-muted-foreground mt-0.5">
                {service.description}
              </p>
            </div>
          </button>
        )
      })}
    </div>
  )
}
