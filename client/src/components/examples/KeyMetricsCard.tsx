import KeyMetricsCard from '../KeyMetricsCard';
import { Users, TrendingUp, FileText } from 'lucide-react';

export default function KeyMetricsCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      <KeyMetricsCard
        title="Toplam Katılımcı"
        value="1470"
        subtitle="2125 personelden"
        icon={Users}
        color="primary"
      />
      <KeyMetricsCard
        title="Katılım Oranı"
        value="%68.7"
        subtitle="Yüksek temsil gücü"
        icon={TrendingUp}
        color="success"
      />
      <KeyMetricsCard
        title="Genel Memnuniyet"
        value="3.63/4.00"
        subtitle="Güçlü sonuç"
        icon={FileText}
        color="success"
      />
    </div>
  );
}
