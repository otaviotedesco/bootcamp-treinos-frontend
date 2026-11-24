import { Button } from "@/components/ui/button";

export function ExerciseCard({ exerciseName }: { exerciseName: string }) {
  return (
    <Button
      variant="outline"
      size="sm"
      aria-label={`Como executar o exercício ${exerciseName}?`}
    >
      ?
    </Button>
  );
}
