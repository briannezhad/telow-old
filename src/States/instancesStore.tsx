import { create } from 'zustand'
import { persist, devtools } from 'zustand/middleware'
import { Instances } from '../Apollo/Model/Instances.model';



/**
 * Active Instance
 */

type activeInstanceState = {
    instance: Instances | any,
    addInstance: (item: Instances) => void,
    clearInstance: () => void
}

const activeInstanceStore = (set: any) => ({
    instance: null,
    addInstance: (item: Instances) => {
        set(()=>({
            instance: item
        }))
    },
    clearInstance: () => set({instance: null})
})

export const useActiveInstanceStore = create<activeInstanceState>()(
    devtools(
        persist(activeInstanceStore, {
            name: 'activeInstance'
        })
    )
)