'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { useStore } from 'zustand';
import { createStore, type StoreApi } from 'zustand/vanilla';
import type { Comment } from '../lib/model';

type State = {
  changes: Record<number, Comment | null>;
  created: number[];
  insert: (item: Comment) => void;
  update: (item: Comment) => void;
  remove: (id: number) => void;
};

const StoreContext = createContext<StoreApi<State> | null>(null);

export function CommentStore({ children }: { children: ReactNode }) {
  const [store] = useState(() => {
    let nextLocalId = -1;
    return createStore<State>(set => ({
      changes: {},
      created: [],
      insert: item => {
        const id = nextLocalId--;
        set(state => ({ changes: { ...state.changes, [id]: { ...item, id } }, created: [id, ...state.created] }));
      },
      update: item => set(state => ({ changes: { ...state.changes, [item.id]: item } })),
      remove: id => set(state => ({ changes: { ...state.changes, [id]: null } })),
    }));
  });
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useComments<T>(selector: (state: State) => T): T {
  const store = useContext(StoreContext);
  if (!store) throw new Error('CommentStore provider is missing.');
  return useStore(store, selector);
}
