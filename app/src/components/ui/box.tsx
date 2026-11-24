import * as React from "react"

type BoxProps<T extends React.ElementType> = { as?: T } & Omit<React.ComponentPropsWithRef<T>, "as">

/** A plain element. Every layout part is a Box with a few fixed classes. */
function Box<T extends React.ElementType = "div">({ as, ...props }: BoxProps<T>) {
  const Element: React.ElementType = as ?? "div"
  return <Element {...props} />
}

export { Box, type BoxProps }
