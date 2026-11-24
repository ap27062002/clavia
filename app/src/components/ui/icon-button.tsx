import * as React from "react"

import { Button, type ButtonProps } from "@/components/ui/button"

type IconButtonProps = Omit<ButtonProps, "children" | "aria-label" | "size" | "tooltip"> & {
  /** What the button does, in words. Screen readers read it, and it shows on hover and focus. */
  label: string
  icon: React.ReactNode
  size?: "xs" | "sm" | "default" | "lg"
}

const sizeFor = { xs: "icon-xs", sm: "icon-sm", default: "icon", lg: "icon-lg" } as const

/** A button that shows only an icon. It cannot be made without a label. */
function IconButton({ label, icon, size = "default", variant = "ghost", ...props }: IconButtonProps) {
  return (
    <Button aria-label={label} tooltip={label} size={sizeFor[size]} variant={variant} {...props}>
      <span aria-hidden className="contents">
        {icon}
      </span>
    </Button>
  )
}

export { IconButton, type IconButtonProps }
