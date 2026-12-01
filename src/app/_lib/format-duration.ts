export const formatDurationInMinutes = (durationInSeconds: number) =>
  `${Math.round(durationInSeconds / 60)}min`;

export const formatTotalDuration = (durationInSeconds: number) => {
  const totalMinutes = Math.round(durationInSeconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return `${hours}h${minutes.toString().padStart(2, "0")}m`;
};
