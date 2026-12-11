import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const fillBase =
  "[&:not(.absolute)]:relative isolate overflow-hidden before:pointer-events-none before:absolute before:inset-x-0 before:bottom-0 before:-z-10 before:h-0 before:transition-[height] before:duration-[380ms] before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:h-full focus-visible:before:h-full motion-reduce:before:transition-none"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,transform,opacity,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/35 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: cn(fillBase, "bg-primary text-primary-foreground before:bg-petrol-deep"),
        outline: cn(
          fillBase,
          "border-border bg-background before:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:before:bg-input/50",
        ),
        secondary: cn(
          fillBase,
          "bg-secondary text-secondary-foreground before:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_6%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ),
        ghost: cn(
          fillBase,
          "before:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:before:bg-muted/50",
        ),
        destructive: cn(
          fillBase,
          "bg-destructive/10 text-destructive before:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:before:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        ),
        link: "text-primary underline-offset-4 hover:underline",
        // FELIA
        "outline-brand": cn(
          fillBase,
          "border-primary text-primary before:bg-primary hover:text-primary-foreground focus-visible:text-primary-foreground",
        ),
        // light e outline-light ficam sobre o petróleo: foco em contorno claro, visível no escuro.
        light: cn(
          fillBase,
          "bg-white text-petrol-deep before:bg-sand hover:border-sand focus-visible:border-sand focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-[3px] focus-visible:outline-cream",
        ),
        "outline-light": cn(
          fillBase,
          "border-cream/55 text-cream before:bg-cream hover:border-cream hover:text-petrol-deep focus-visible:border-cream focus-visible:text-petrol-deep focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-[3px] focus-visible:outline-cream",
        ),
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
        // FELIA: botões em pílula editorial, alvo de toque ≥ 44px
        pill: "h-12 gap-2 rounded-full border-[1.5px] px-6 text-base [&_svg:not([class*='size-'])]:size-[18px]",
        "pill-sm": "h-11 gap-2 rounded-full border-[1.5px] px-5 text-[15px]",
        "pill-lg": "h-14 gap-2 rounded-full border-[1.5px] px-7 text-[17px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
