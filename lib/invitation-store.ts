import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Invitation } from "./invitation-schema"
import { defaultInvitation } from "./invitation-schema"

interface InvitationStore {
  invitation: Invitation
  isPreviewMode: boolean
  isMobilePreview: boolean

  // Actions
  updateInvitation: (updates: Partial<Invitation>) => void
  resetInvitation: () => void
  setPreviewMode: (mode: boolean) => void
  setMobilePreview: (mobile: boolean) => void
  loadInvitation: (invitation: Invitation) => void
}

export const useInvitationStore = create<InvitationStore>()(
  persist(
    (set) => ({
      invitation: defaultInvitation,
      isPreviewMode: false,
      isMobilePreview: false,

      updateInvitation: (updates) =>
        set((state) => ({
          invitation: {
            ...state.invitation,
            ...updates,
            updatedAt: new Date(),
          },
        })),

      resetInvitation: () =>
        set({
          invitation: {
            ...defaultInvitation,
            createdAt: new Date(),
          },
        }),

      setPreviewMode: (mode) => set({ isPreviewMode: mode }),

      setMobilePreview: (mobile) => set({ isMobilePreview: mobile }),

      loadInvitation: (invitation) =>
        set({
          invitation: {
            ...invitation,
            updatedAt: new Date(),
          },
        }),
    }),
    {
      name: "wedding-invitation-storage",
      partialize: (state) => ({ invitation: state.invitation }),
    },
  ),
)
