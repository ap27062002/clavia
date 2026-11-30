// SHELL — where the template page puts its header controls while it is open beside its chat: the chat panel
// (area F's EditWithChatPanel) owns the one header and hands the page an element in it; the page draws the version
// picker, Comments and Publish there (BesideActions), with its own context, so there is one header and not two
// (the prototype's artifact header beside a chat: artifacts.js openArtifact with `full` off).
import { createContext, useContext } from 'react'

export const BesideHeaderSlot = createContext<HTMLElement | null>(null)
export const useBesideHeaderSlot = () => useContext(BesideHeaderSlot)
