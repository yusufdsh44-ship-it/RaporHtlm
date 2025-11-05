import SectionTitle from '../SectionTitle';

export default function SectionTitleExample() {
  return (
    <div className="p-6 space-y-8">
      <SectionTitle
        number="1"
        title="Metodoloji, Kapsam ve Veri Güvenirliği"
        subtitle="Anketin bilimsel temeli ve veri güvenirliği"
      />
      <SectionTitle
        title="Genel Bakış"
        subtitle="Kurumsal bağlılık ve güçlü yönlerimiz"
      />
    </div>
  );
}
