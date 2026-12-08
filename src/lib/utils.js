export function cn(...inputs) {
  return inputs
    .flatMap((input) => {
      if (!input) return [];
      if (typeof input === 'string') return input.split(' ');
      if (typeof input === 'object') {
        return Object.entries(input)
          .filter(([, enabled]) => enabled)
          .map(([className]) => className);
      }
      return [];
    })
    .filter(Boolean)
    .join(' ');
}
