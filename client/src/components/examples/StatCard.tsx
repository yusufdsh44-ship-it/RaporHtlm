import StatCard from '../StatCard';

export default function StatCardExample() {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <StatCard
        title="Toplam Personel"
        value="2125"
        description="Belediye geneli"
        badge={{ text: "Aktif", variant: "default" }}
      />
      <StatCard
        title="Katılımcı Sayısı"
        value="1470"
        description="Anket katılımı"
        badge={{ text: "Yüksek", variant: "default" }}
        trend={{ value: "+68.7%", positive: true }}
      />
      <StatCard
        title="Memnuniyet Skoru"
        value="3.63"
        description="4.00 üzerinden"
        badge={{ text: "İyi", variant: "default" }}
      />
    </div>
  );
}
