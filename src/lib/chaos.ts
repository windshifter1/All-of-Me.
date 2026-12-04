/** Map chaos 0–1 to montage transforms. */
export function chaosRotation(base: number, chaos: number): number {
  return base * chaos;
}

export function chaosOverlap(index: number, chaos: number): number {
  return Math.round((-8 - index * 4) * chaos);
}

export function chaosSpring(chaos: number) {
  return {
    type: "spring" as const,
    stiffness: 280 + chaos * 220,
    damping: 22 - chaos * 8,
    mass: 0.7,
  };
}

export function chaosHoverLift(chaos: number): number {
  return -4 - chaos * 10;
}
