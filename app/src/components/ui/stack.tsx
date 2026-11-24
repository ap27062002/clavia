import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Box, type BoxProps } from "@/components/ui/box"

const stackVariants = cva("flex min-w-0", {
  variants: {
    direction: { row: "flex-row", column: "flex-col" },
    gap: {
      0: "gap-0",
      1: "gap-1",
      2: "gap-2",
      3: "gap-3",
      4: "gap-4",
      5: "gap-5",
      6: "gap-6",
      8: "gap-8",
    },
    align: { start: "items-start", center: "items-center", end: "items-end", stretch: "items-stretch", baseline: "items-baseline" },
    justify: { start: "justify-start", center: "justify-center", end: "justify-end", between: "justify-between" },
    wrap: { true: "flex-wrap", false: "flex-nowrap" },
  },
  defaultVariants: { direction: "column", gap: 2 },
})

type StackProps<T extends React.ElementType = "div"> = BoxProps<T> & VariantProps<typeof stackVariants>

/** Lays its children out in a row or a column, with a gap from the 4 px scale. */
function Stack<T extends React.ElementType = "div">({ className, direction, gap, align, justify, wrap, ...props }: StackProps<T>) {
  return <Box className={cn(stackVariants({ direction, gap, align, justify, wrap }), className)} {...(props as BoxProps<T>)} />
}

function HStack<T extends React.ElementType = "div">(props: Omit<StackProps<T>, "direction">) {
  return <Stack direction="row" align="center" {...(props as StackProps<T>)} />
}

function VStack<T extends React.ElementType = "div">(props: Omit<StackProps<T>, "direction">) {
  return <Stack direction="column" {...(props as StackProps<T>)} />
}

export { HStack, Stack, VStack, stackVariants, type StackProps }
