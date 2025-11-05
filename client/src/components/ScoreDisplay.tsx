interface ScoreDisplayProps {
  score: number;
  maxScore: number;
  label?: string;
  size?: "sm" | "md" | "lg";
}

export default function ScoreDisplay({
  score,
  maxScore,
  label,
  size = "md"
}: ScoreDisplayProps) {
  const percentage = (score / maxScore) * 100;
  const getColor = () => {
    if (percentage >= 87.5) return "text-success";
    if (percentage >= 62.5) return "text-warning";
    return "text-danger";
  };

  const sizeClasses = {
    sm: "text-2xl",
    md: "text-3xl",
    lg: "text-5xl"
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`${sizeClasses[size]} font-bold ${getColor()}`} data-testid="text-score">
        {score.toFixed(2)}
        <span className="text-xl text-muted-foreground">/{maxScore.toFixed(2)}</span>
      </div>
      {label && (
        <p className="text-sm text-muted-foreground text-center">{label}</p>
      )}
    </div>
  );
}
