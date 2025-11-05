import ScoreDisplay from '../ScoreDisplay';

export default function ScoreDisplayExample() {
  return (
    <div className="p-6 flex gap-8 items-center justify-center flex-wrap">
      <ScoreDisplay score={3.77} maxScore={4.00} label="En Yüksek Puan" size="lg" />
      <ScoreDisplay score={3.63} maxScore={4.00} label="Genel Memnuniyet" size="md" />
      <ScoreDisplay score={2.29} maxScore={4.00} label="Yemekhane Hizmeti" size="sm" />
    </div>
  );
}
