// Area F — whether the template page is drawn beside its conversation (EditWithChatPanel), so the pieces inside
// it can leave out what only the full page needs (Edit with Chat: the conversation is already open beside it).
import { createContext, useContext } from 'react'

export const BesideChat = createContext(false)
export const useBesideChat = () => useContext(BesideChat)
