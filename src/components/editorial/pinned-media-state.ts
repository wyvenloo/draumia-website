export interface PinnedMediaTarget {
  stepIndex: number;
  id: string;
}

export function resolvePinnedMediaTarget(
  rowIndex: number,
  mediaTargets: readonly PinnedMediaTarget[],
): PinnedMediaTarget | undefined {
  const firstAvailableMedia = mediaTargets[0];
  if (!firstAvailableMedia) return undefined;

  return (
    [...mediaTargets]
      .reverse()
      .find((target) => target.stepIndex <= rowIndex) ?? firstAvailableMedia
  );
}
