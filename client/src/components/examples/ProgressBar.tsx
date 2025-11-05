import ProgressBar from '../ProgressBar';

export default function ProgressBarExample() {
  return (
    <div className="p-6 space-y-6 max-w-2xl">
      <ProgressBar
        value={93.7}
        max={100}
        label="Hizmet Etme Gururu"
        color="success"
      />
      <ProgressBar
        value={68.7}
        max={100}
        label="Katılım Oranı"
        color="primary"
      />
      <ProgressBar
        value={56.3}
        max={100}
        label="Yemekhane Memnuniyetsizliği"
        color="danger"
      />
    </div>
  );
}
