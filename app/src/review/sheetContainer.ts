import { createContext, useContext } from 'react'

/**
 * Where the review's sheets open. The Word pane leaves it empty: the sheets cover the whole
 * window, which is the pane. A request document's side pane (clavia/intake/DocPlaybook) gives its
 * own element, so a sheet opens inside the pane and not across the whole page (LB-541).
 */
export const ReviewSheetContainer = createContext<HTMLElement | null>(null)

export const useReviewSheetContainer = () => useContext(ReviewSheetContainer)
