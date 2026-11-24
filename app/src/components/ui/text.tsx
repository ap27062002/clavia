import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Box, type BoxProps } from "@/components/ui/box"

const textVariants = cva("m-0", {
  variants: {
    variant: {
      body: "text-[length:var(--cv-font-size-md)] leading-5",
      label: "text-[length:var(--cv-font-size-sm)] leading-4 font-medium",
      caption: "text-[length:var(--cv-font-size-sm)] leading-4",
      contract: "font-[family-name:var(--cv-serif)] text-[length:var(--cv-font-size-xl)] leading-7",
      code: "font-[family-name:var(--cv-mono)] text-[length:var(--cv-font-size-sm)]",
    },
    tone: {
      default: "text-[var(--cv-text)]",
      soft: "text-[var(--cv-text-soft)]",
      faint: "text-[var(--cv-text-faint)]",
      link: "text-[var(--cv-link)]",
      success: "text-[var(--cv-success)]",
      warning: "text-[var(--cv-warning)]",
      danger: "text-[var(--cv-danger)]",
      info: "text-[var(--cv-info)]",
      inherit: "",
    },
    weight: { regular: "font-normal", medium: "font-medium", semibold: "font-semibold" },
    truncate: { true: "truncate", false: "" },
    lineClamp: { 1: "line-clamp-1", 2: "line-clamp-2", 3: "line-clamp-3" },
  },
  defaultVariants: { variant: "body", tone: "default" },
})

const tagFor = { body: "p", label: "span", caption: "span", contract: "p", code: "code" } as const

type TextProps<T extends React.ElementType = "p"> = BoxProps<T> & VariantProps<typeof textVariants>

/** Text in one of the type styles. Its colour can only be a token, never a raw value. */
function Text<T extends React.ElementType = "p">({ as, className, variant, tone, weight, truncate, lineClamp, ...props }: TextProps<T>) {
  return (
    <Box
      as={as ?? tagFor[variant ?? "body"]}
      className={cn(textVariants({ variant, tone, weight, truncate, lineClamp }), className)}
      {...(props as BoxProps<T>)}
    />
  )
}

const headingVariants = cva("m-0 text-[var(--cv-text)] font-semibold tracking-[-0.01em]", {
  variants: {
    level: {
      1: "text-[length:var(--cv-font-size-3xl)] leading-8",
      2: "text-[length:var(--cv-font-size-2xl)] leading-7",
      3: "text-[length:var(--cv-font-size-xl)] leading-6",
      4: "text-[length:var(--cv-font-size-lg)] leading-5",
    },
    font: { sans: "", serif: "font-[family-name:var(--cv-serif)] font-medium tracking-normal" },
  },
  defaultVariants: { level: 2, font: "sans" },
})

type HeadingProps = React.ComponentProps<"h2"> & VariantProps<typeof headingVariants> & { as?: "h1" | "h2" | "h3" | "h4" | "div" }

/** A heading. `level` sets both its size and, unless `as` says otherwise, its tag. */
function Heading({ as, level = 2, font, className, ...props }: HeadingProps) {
  const Tag = as ?? (`h${level ?? 2}` as "h2")
  return <Tag className={cn(headingVariants({ level, font }), className)} {...props} />
}

export { Heading, Text, headingVariants, textVariants, type HeadingProps, type TextProps }
