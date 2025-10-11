"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Top-level Dialog root component that renders a Radix Dialog root with data-slot="dialog".
 *
 * @returns The dialog root element with forwarded props and a `data-slot="dialog"` attribute for styling and testing.
 */
function Dialog({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

/**
 * Renders the dialog trigger using Radix's Trigger primitive.
 *
 * @returns A Trigger element with `data-slot="dialog-trigger"` and all received props forwarded to the underlying Radix primitive.
 */
function DialogTrigger({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

/**
 * Renders a Radix Portal configured for dialog content.
 *
 * Forwards all received props to the underlying Portal and sets `data-slot="dialog-portal"`.
 *
 * @returns A Portal element that mounts its children into the document overlay for dialog UI.
 */
function DialogPortal({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

/**
 * Renders a dialog close control and forwards all received props while adding a `data-slot="dialog-close"` attribute.
 *
 * @param props - Props forwarded to the underlying close control
 * @returns The dialog close control element
 */
function DialogClose({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

/**
 * Renders a full-viewport dialog overlay with a semi-transparent backdrop and open/close animations.
 *
 * @param className - Additional CSS classes appended to the overlay's default classes
 * @returns The overlay element covering the viewport with backdrop and animation state classes
 */
function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      )}
      {...props}
    />
  )
}

/**
 * Renders dialog content inside a portal with an overlay and an optional close button.
 *
 * @param className - Additional CSS classes to apply to the content container.
 * @param children - Inner elements to render inside the dialog content.
 * @param showCloseButton - If `true`, renders a positioned close button in the content; defaults to `true`.
 * @param props - Additional props are forwarded to the underlying Dialog content primitive.
 * @returns The rendered dialog content element wrapped with a portal and overlay.
 */
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean
}) {
  return (
    <DialogPortal data-slot="dialog-portal">
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            className="ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
          >
            <XIcon />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}

/**
 * Header container for dialog content that applies responsive alignment and vertical spacing.
 *
 * @param className - Additional CSS classes to merge with the component's default layout classes
 * @param props - Additional props forwarded to the underlying `div` element
 * @returns The header `div` element with data-slot="dialog-header"
 */
function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2 text-center sm:text-left", className)}
      {...props}
    />
  )
}

/**
 * Renders a footer container for a dialog with responsive button layout.
 *
 * Renders a div with data-slot="dialog-footer" that stacks its children in
 * column-reverse on small screens and aligns them in a row, justified to the
 * end, on larger screens. Accepts standard div props and an optional
 * `className` to extend styling.
 *
 * @returns A JSX element serving as the dialog footer container
 */
function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    />
  )
}

/**
 * Renders a styled dialog title element.
 *
 * @returns A DialogPrimitive.Title element with base typography classes and `data-slot="dialog-title"`.
 */
function DialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-lg leading-none font-semibold", className)}
      {...props}
    />
  )
}

/**
 * Renders the dialog description element with base descriptive styling and a test hook.
 *
 * @param className - Additional CSS classes to merge with the component's base styles
 * @returns The rendered DialogPrimitive.Description element with `data-slot="dialog-description"` and composed classes
 */
function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}