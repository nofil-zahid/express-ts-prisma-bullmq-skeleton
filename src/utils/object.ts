export const removeUndefined = <T extends Record<string, unknown>>(data: T): Partial<T> => {
  return Object.fromEntries(Object.entries(data).filter(([, value]) => value !== undefined)) as Partial<T>;
};

export const addIfNotEmpty = <T extends object>(value: T | undefined) =>
  value && Object.keys(value).length > 0 ? value : undefined;
