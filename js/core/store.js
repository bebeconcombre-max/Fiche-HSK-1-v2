export const createProgressStore = (level, storage = window.localStorage) => {
  const key = `hsk${level}_learned`;
  const read = () => {
    try {
      return new Set(JSON.parse(storage.getItem(key)) ?? []);
    } catch {
      return new Set();
    }
  };
  let learned = read();
  const save = () => {
    try {
      storage.setItem(key, JSON.stringify([...learned]));
    } catch {
      /* mode privé ou quota dépassé : la progression reste en mémoire pour la session */
    }
  };
  return {
    has: (id) => learned.has(id),
    toggle: (id, on) => {
      if (on) learned.add(id);
      else learned.delete(id);
      save();
    },
    clear: () => {
      learned.clear();
      save();
    },
    get size() {
      return learned.size;
    },
  };
};
