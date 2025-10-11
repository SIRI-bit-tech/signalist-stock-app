"use client"

import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"

import { cn } from "@/lib/utils"

/**
 * Renders a Popover root element that applies a `data-slot` of `"popover"` and passes through all received props.
 *
 * @returns The Radix Popover Root element with `data-slot="popover"` and the supplied props.
 */
function Popover({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}

/**
 * Render the popover trigger element.
 *
 * Renders a Radix UI Trigger with a `data-slot="popover-trigger"` attribute and applies any received props.
 *
 * @param props - Props to pass through to the underlying Radix Trigger component
 * @returns The PopoverTrigger element
 */
function PopoverTrigger({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

/**
 * Renders popover content inside a portal with opinionated defaults and styling.
 *
 * @param className - Additional CSS classes to merge with the component's default styles.
 * @param align - Alignment of the popover relative to the trigger. Defaults to `"center"`.
 * @param sideOffset - Distance in pixels between the popover and the reference element. Defaults to `4`.
 * @returns The portal-wrapped popover content element.
 */
function PopoverContent({
  className,
  align = "center",
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-md border p-4 shadow-md outline-hidden",
          className
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  )
}

/**
 * Renders a Radix Popover Anchor element with a `data-slot="popover-anchor"` and forwards all received props.
 *
 * @returns The rendered Popover Anchor element with forwarded props.
 */
function PopoverAnchor({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor }