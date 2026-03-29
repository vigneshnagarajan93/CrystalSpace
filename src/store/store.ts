import { create } from 'zustand'

export const SERVICES = [
  { id: '01', name: 'Web Designing', truth: 'Sites people remember and clients actually use.' },
  { id: '02', name: 'Application Designing', truth: 'Interfaces that make complex software feel effortless.' },
  { id: '03', name: 'Brochures & Print Design', truth: 'Print that earns its place on the desk.' },
  { id: '04', name: 'Logo Design', truth: 'Marks that work at 16px and on a billboard.' },
  { id: '05', name: 'Visiting Cards', truth: 'The handshake before the handshake.' },
  { id: '06', name: 'Custom Software Development', truth: 'Systems that scale under pressure.' },
  { id: '07', name: 'AI Integrations', truth: 'Intelligence woven into your workflow.' },
  { id: '08', name: 'Proofreading & Document Services', truth: 'Precision in every word.' },
  { id: '09', name: 'Map Integration', truth: 'Be found exactly where you are.' },
  { id: '10', name: 'SEO Optimization', truth: 'Rankings that compound over time.' },
  { id: '11', name: 'Language & Liaison Services', truth: 'Communication without borders.' },
] as const

export interface ServiceData {
  id: string
  title: string
  desc: string
  img: string
}

interface StoreState {
  scrollY: number
  setScrollY: (y: number) => void
  preloaderDone: boolean
  setPreloaderDone: (v: boolean) => void
  modalOpen: boolean
  activeService: ServiceData | null
  openModal: (s: ServiceData) => void
  closeModal: () => void
}

export const useStore = create<StoreState>((set) => ({
  scrollY: 0,
  setScrollY: (y) => set({ scrollY: y }),
  preloaderDone: false,
  setPreloaderDone: (v) => set({ preloaderDone: v }),
  modalOpen: false,
  activeService: null,
  openModal: (s) => set({ modalOpen: true, activeService: s }),
  closeModal: () => set({ modalOpen: false, activeService: null })
}))
