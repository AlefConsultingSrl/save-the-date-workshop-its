export const revealStart = 0.04;
export const revealStep = 0.07;

export function revealDelay(block: number) {
  return `${(revealStart + block * revealStep).toFixed(2)}s`;
}
