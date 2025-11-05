import ContentSection from '../ContentSection';

export default function ContentSectionExample() {
  return (
    <div className="p-6">
      <ContentSection>
        <h3 className="text-lg font-semibold mb-4">Örnek İçerik Bölümü</h3>
        <p className="text-muted-foreground">
          Bu, raporun içerik bölümlerini göstermek için kullanılan bir kart bileşenidir.
          Gölge ve yuvarlatılmış köşeler ile profesyonel bir görünüm sağlar.
        </p>
      </ContentSection>
    </div>
  );
}
