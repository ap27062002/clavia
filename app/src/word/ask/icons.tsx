// The three icons the old add-in's header and history drawer used, copied from the platform's
// icon set (`@unifyapps/icons/outline`, unify-apps/www packages/icons) so they draw the same.

import type { SVGProps } from 'react'

function Outline({ d, ...props }: SVGProps<SVGSVGElement> & { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden {...props}>
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ClockIcon(props: SVGProps<SVGSVGElement>) {
  return <Outline d="M12 6v6l4 2m6-2c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10" {...props} />
}

export function MessagePlusSquareIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Outline
      d="M12 13.5v-6m-3 3h6M7 18v2.335c0 .533 0 .8.11.937a.5.5 0 0 0 .39.188c.176 0 .384-.167.8-.5l2.385-1.908c.487-.39.731-.585 1.002-.724q.363-.184.762-.267c.299-.061.61-.061 1.235-.061H16.2c1.68 0 2.52 0 3.162-.327a3 3 0 0 0 1.311-1.311C21 15.72 21 14.88 21 13.2V7.8c0-1.68 0-2.52-.327-3.162a3 3 0 0 0-1.311-1.311C18.72 3 17.88 3 16.2 3H7.8c-1.68 0-2.52 0-3.162.327a3 3 0 0 0-1.311 1.311C3 5.28 3 6.12 3 7.8V14c0 .93 0 1.395.102 1.777a3 3 0 0 0 2.122 2.12C5.605 18 6.07 18 7 18"
      {...props}
    />
  )
}

export function XCloseIcon(props: SVGProps<SVGSVGElement>) {
  return <Outline d="M18 6 6 18M6 6l12 12" {...props} />
}

/**
 * The Playbook tab's icon: an open book with both pages filled, as the UnifyApps add-in's tab bar
 * draws it (LB-245). lucide's BookOpen is an outline; filling it paints the gutter as one blob.
 */
export function BookOpenSolidIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M11 7.6C11 5.61 9.39 4 7.4 4H3a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h5.2c1.3 0 2.45.62 2.8 1.6z" />
      <path d="M13 7.6C13 5.61 14.61 4 16.6 4H21a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-5.2c-1.3 0-2.45.62-2.8 1.6z" />
    </svg>
  )
}
