import ReportHeader from "@/components/ReportHeader";
import SectionTitle from "@/components/SectionTitle";
import ContentSection from "@/components/ContentSection";
import DataTable from "@/components/DataTable";
import { Users, AlertTriangle, Heart, Share2, Instagram, Facebook, Clock, Twitter } from "lucide-react";

export default function Report() {
  // BÖLÜM 3: İş Yükü Tablosu
  const workloadTableColumns = [
    { header: "Müdürlük Kodu", key: "kod", align: "center" as const },
    { header: "Müdürlük Adı", key: "mudurl uk", align: "left" as const },
    { header: "İş Yükü Puanı (Ort: 2.23)", key: "puan", align: "center" as const },
    { header: "İş Yükünü Olumsuz Değerlendiren (Oran)", key: "oran", align: "center" as const },
  ];

  const workloadTableData = [
    { kod: "112", mudurluk: "İmar ve Şehircilik", puan: "1.66", oran: "37 / 42 (%88.1)", _highlight: "danger" as const },
    { kod: "127", mudurluk: "Veteriner İşleri", puan: "1.71", oran: "21 / 24 (%87.5)", _highlight: "danger" as const },
    { kod: "106", mudurluk: "Fen İşleri", puan: "1.79", oran: "45 / 59 (%76.3)", _highlight: "danger" as const },
    { kod: "130", mudurluk: "Zabıta", puan: "1.94", oran: "75 / 95 (%78.9)", _highlight: "danger" as const },
  ];

  // BÖLÜM 6: Psikolojik Sağlık Tablosu
  const mentalHealthTableColumns = [
    { header: "Müdürlük Kodu", key: "kod", align: "center" as const },
    { header: "Müdürlük Adı", key: "mudurluk", align: "left" as const },
    { header: "Ruh Sağlığı (Stres) Puanı (Ort: 2.09)", key: "stres", align: "center" as const },
    { header: "İş Yükü Teması Puanı (Ort: 2.77)", key: "isyuku", align: "center" as const },
  ];

  const mentalHealthTableData = [
    { kod: "106", mudurluk: "Fen İşleri", stres: "2.53 (En Yüksek Risk)", isyuku: "3.21 (Yüksek Yük)", _highlight: "danger" as const },
    { kod: "127", mudurluk: "Veteriner İşleri", stres: "2.33 (Yüksek Risk)", isyuku: "3.29 (Yüksek Yük)", _highlight: "danger" as const },
    { kod: "112", mudurluk: "İmar ve Şehircilik", stres: "2.33 (Yüksek Risk)", isyuku: "3.34 (En Yüksek Yük)", _highlight: "danger" as const },
    { kod: "126", mudurluk: "Temizlik İşleri", stres: "2.26 (Yüksek Risk)", isyuku: "2.88 (Yüksek Yük)", _highlight: "warning" as const },
  ];

  // BÖLÜM 7: Sigara Kullanımı Tablosu
  const smokingTableColumns = [
    { header: "Müdürlük Kodu", key: "kod", align: "center" as const },
    { header: "Müdürlük Adı", key: "mudurluk", align: "left" as const },
    { header: "Sigara Kullanım Oranı (%)", key: "sigara", align: "center" as const },
    { header: "Ruh Sağlığı (Stres) Puanı (1=İyi, 4=Kötü)", key: "stres", align: "center" as const },
    { header: "İş Yükü Teması Puanı (1=İyi, 4=Kötü)", key: "isyuku", align: "center" as const },
  ];

  const smokingTableData = [
    { kod: "116", mudurluk: "Koordinasyon İşl.", sigara: "%71.4", stres: "1.86 (Düşük Stres)", isyuku: "2.07 (Düşük Yük)" },
    { kod: "111", mudurluk: "İklim Değişikliği", sigara: "%70.6", stres: "1.98 (Düşük Stres)", isyuku: "3.16 (Yüksek Yük)" },
    { kod: "106", mudurluk: "Fen İşleri", sigara: "%62.9", stres: "2.53 (En Yüksek Stres)", isyuku: "3.21 (Yüksek Yük)", _highlight: "danger" as const },
    { kod: "127", mudurluk: "Veteriner İşleri", sigara: "%62.5", stres: "2.33 (Yüksek Stres)", isyuku: "3.29 (Yüksek Yük)", _highlight: "danger" as const },
    { kod: "109", mudurluk: "Halkla İlişkiler", sigara: "%60.9", stres: "2.16 (Orta Stres)", isyuku: "2.90 (Yüksek Yük)" },
    { kod: "126", mudurluk: "Temizlik İşleri", sigara: "%52.5", stres: "2.26 (Yüksek Stres)", isyuku: "2.88 (Yüksek Yük)", _highlight: "warning" as const },
    { kod: "...", mudurluk: "...", sigara: "...", stres: "...", isyuku: "..." },
    { kod: "105", mudurluk: "Emlak ve İstimlak", sigara: "%14.3", stres: "2.24 (Yüksek Stres)", isyuku: "3.14 (Yüksek Yük)" },
  ];

  // BÖLÜM 8: Sosyal Medya Takip Oranları Tablosu
  const socialMediaTableColumns = [
    { header: "Müdürlük Kodu", key: "kod", align: "center" as const },
    { header: "Müdürlük Adı", key: "mudurluk", align: "left" as const },
    { header: "Belediye Takip %", key: "belediye", align: "center" as const },
    { header: "Başkan Takip %", key: "baskan", align: "center" as const },
  ];

  const socialMediaTableData = [
    { kod: "126", mudurluk: "Temizlik İşleri", belediye: "68.7%", baskan: "66.9%", _highlight: "danger" as const },
    { kod: "106", mudurluk: "Fen İşleri", belediye: "76.3%", baskan: "57.6%", _highlight: "danger" as const },
    { kod: "115", mudurluk: "İşletme ve İştirakler", belediye: "75.0%", baskan: "75.0%", _highlight: "warning" as const },
    { kod: "117", mudurluk: "Kültür İşleri", belediye: "75.6%", baskan: "73.2%", _highlight: "warning" as const },
    { kod: "112", mudurluk: "İmar ve Şehircilik", belediye: "76.2%", baskan: "73.8%", _highlight: "warning" as const },
    { kod: "123", mudurluk: "Ruhsat ve Denetim", belediye: "81.8%", baskan: "81.8%" },
    { kod: "101", mudurluk: "Afet İşleri", belediye: "81.8%", baskan: "100.0%" },
    { kod: "111", mudurluk: "İklim Değişikliği", belediye: "82.4%", baskan: "88.2%" },
    { kod: "1288", mudurluk: "Yapı Kontrol", belediye: "84.0%", baskan: "76.0%" },
    { kod: "113", mudurluk: "İnovasyon ve Teknoloji", belediye: "84.4%", baskan: "84.4%" },
    { kod: "108", mudurluk: "Gençlik ve Spor", belediye: "84.5%", baskan: "77.3%" },
    { kod: "121", mudurluk: "Park ve Bahçeler", belediye: "85.4%", baskan: "83.3%" },
    { kod: "104", mudurluk: "Destek Hizmetleri", belediye: "85.6%", baskan: "88.2%" },
    { kod: "105", mudurluk: "Emlak ve İstimlak", belediye: "85.7%", baskan: "95.2%" },
    { kod: "125", mudurluk: "Strateji Geliştirme", belediye: "85.7%", baskan: "71.4%" },
    { kod: "129", mudurluk: "Yazı İşleri", belediye: "86.2%", baskan: "89.7%" },
    { kod: "102", mudurluk: "Akıllı Ulaşım", belediye: "86.7%", baskan: "86.7%" },
    { kod: "107", mudurluk: "Gelirler", belediye: "87.1%", baskan: "83.9%" },
    { kod: "127", mudurluk: "Veteriner İşleri", belediye: "87.5%", baskan: "91.7%" },
    { kod: "130", mudurluk: "Zabıta", belediye: "88.4%", baskan: "81.1%" },
    { kod: "118", mudurluk: "Mali Hizmetler", belediye: "88.9%", baskan: "88.9%" },
    { kod: "124", mudurluk: "Sosyal Destek", belediye: "90.9%", baskan: "89.6%" },
    { kod: "114", mudurluk: "İnsan Kaynakları", belediye: "92.3%", baskan: "84.6%" },
    { kod: "122", mudurluk: "Plan ve Proje", belediye: "93.8%", baskan: "93.8%" },
    { kod: "120", mudurluk: "Özel Kalem", belediye: "93.8%", baskan: "93.8%" },
    { kod: "103", mudurluk: "Basın Yayın", belediye: "100.0%", baskan: "100.0%" },
    { kod: "116", mudurluk: "Koordinasyon İşl.", belediye: "100.0%", baskan: "100.0%" },
    { kod: "110", mudurluk: "Hukuk İşleri", belediye: "100.0%", baskan: "100.0%" },
    { kod: "109", mudurluk: "Halkla İlişkiler", belediye: "100.0%", baskan: "100.0%" },
    { kod: "119", mudurluk: "Muhtarlık İşleri", belediye: "100.0%", baskan: "100.0%" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <ReportHeader />

        {/* Metodoloji ve Kapsam */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Metodoloji ve Kapsam</h2>
          
          <ContentSection>
            <h3 className="text-xl font-bold mb-4 text-foreground">1. Analizin Kapsamı ve Metodolojik Yaklaşım</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Bu rapor, belediyemizin 2125 personelini kapsayan bir kurumsal teşhis çalışmasıdır. Çalışmamız, 1470 personelimizin
              (%68.7 katılım) sağladığı sayısal veriler ile bu kişilerin 456'sının bizzat yazdığı detaylı yorumların entegre bir analizine
              dayanmaktadır.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-4">
              Bu çok boyutlu analiz 5 ana bileşenden oluşmaktadır:
            </p>

            <ul className="space-y-2 mb-6 ml-6">
              <li className="text-muted-foreground leading-relaxed">
                45 soruluk; kurumsal dinamikleri (kurumsal aidiyet, amirlerle ilişkiler, rol netliği, ekip çalışması, çalışma koşulları, eğitim
                ve performans) ölçen bir soru seti.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                4 soruluk bir Psikolojik Sağlık Taraması.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                1 adet Kurumsal Sağlık Göstergesi (Sigara Kullanımı).
              </li>
              <li className="text-muted-foreground leading-relaxed">
                1 adet Kurumsal İletişim Göstergesi (Sosyal Medya Takibi).
              </li>
              <li className="text-muted-foreground leading-relaxed">
                1 adet Açık Uçlu Yorum Bölümü.
              </li>
            </ul>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Rapor boyunca bu iki veri seti; "NE olduğunu" (sayısal puanlar) ve "NEDEN olduğunu" (sözel yorumlar) ortaya koymak
              için birleştirilmiştir.
            </p>

            <h3 className="text-xl font-bold mb-4 text-foreground">2. Veri Güvenirliği ve Kalite Kontrolü</h3>
            
            <p className="text-muted-foreground leading-relaxed">
              Analizin istatistiksel güvenirliğini sağlamak amacıyla, alınan 1470 sayısal yanıtın tamamı titiz bir kalite kontrol sürecinden
              geçirilmiştir. İç tutarlılık ve dikkat kontrolü kurallarına uymayan veya kritik verileri eksik olan 219 adet anket analiz dışında
              tutulmuştur.
            </p>
          </ContentSection>
        </div>

        {/* BÖLÜM 1: GENEL MEMNUNİYET VE KURUMSAL BAĞLILIK */}
        <div className="mb-12">
          <SectionTitle
            number="1"
            title="GENEL MEMNUNİYET VE KURUMSAL BAĞLILIK (Belediye Geneli Analizi)"
          />
          
          <ContentSection>
            <p className="text-muted-foreground text-sm mb-6 italic">
              (Puanlama 1: Kesinlikle Katılmıyorum, 4: Kesinlikle Katılıyorum şeklindedir. 2.50 puanın altı olumsuz, üstü olumlu alanı gösterir.)
            </p>

            <h3 className="text-lg font-semibold mb-4 text-foreground">1. Genel Memnuniyet (Ana Gösterge)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Belediye genelinde, kurumda çalışmaya yönelik memnuniyet güçlü bir seviyededir.
            </p>

            <div className="bg-primary/10 border-l-4 border-l-primary p-6 rounded-lg mb-6">
              <div className="text-3xl font-bold text-primary mb-2">Genel Memnuniyet Ortalaması: 3.63 / 4.00</div>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-foreground">2. Kurumsal Aidiyet ve Anlam Duygusu (En Güçlü Alanlar)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Personelin kuruma olan bağlılığı ve yaptığı işi "anlamlı" bulma düzeyi, anketin en yüksek puan alan sorularıdır. Bu, güçlü bir
              kurum kültürüne işaret etmektedir.
            </p>

            <ul className="space-y-3 mb-6 ml-6">
              <li className="text-muted-foreground leading-relaxed">
                <strong>En Yüksek Puan Alan Soru:</strong> "İşim aracılığıyla topluma/kamuya hizmet etmekten gurur duyuyorum" (Ortalama: 3.77)
                <div className="ml-6 mt-1 text-sm">
                  Katılımcıların %93.7'si (1173 / 1251 kişi) bu ifadeye "Katılıyorum" veya "Kesinlikle Katılıyorum" demiştir.
                </div>
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>Anlam Duygusu:</strong> "Yaptığım işin toplum için anlamlı ve faydalı olduğunu düşünüyorum" (Ortalama: 3.73)
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>İş Tatmini:</strong> "Yaptığım işi anlamlı buluyorum" (Ortalama: 3.69)
              </li>
            </ul>

            <h3 className="text-lg font-semibold mb-4 text-foreground">3. Ekip Çalışması ve Yatay İlişkiler (Güçlü Alan)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Kurumsal aidiyetin yanı sıra, personelin kendi çalışma arkadaşlarıyla olan ilişkileri de son derece olumludur.
            </p>

            <ul className="space-y-2 mb-4 ml-6">
              <li className="text-muted-foreground leading-relaxed">
                <strong>Ekip Uyumu:</strong> "İş arkadaşlarımla uyum içinde çalışırım" (Ortalama: 3.69)
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>Ekip Desteği:</strong> "İş arkadaşlarımın teknik/sosyal desteği işimi kolaylaştırır" (Ortalama: 3.56)
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>Dayanışma:</strong> "Ekibimizde dayanışma güçlüdür" (Ortalama: 3.53)
              </li>
            </ul>
          </ContentSection>
        </div>

        {/* BÖLÜM 2: ÖNCELİKLİ ALAN 1 - YEMEKHANE, SERVİS VE ÜCRET */}
        <div className="mb-12">
          <SectionTitle
            number="2"
            title="ÖNCELİKLİ ALAN 1 - YEMEKHANE, SERVİS VE ÜCRET ALGILARI"
          />
          
          <ContentSection>
            <h3 className="text-lg font-semibold mb-4 text-foreground">1. Yemekhane Hizmetleri</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Sayısal Teşhis:</strong> "Yemekhane/yemek hizmeti kalitesinden memnunum" sorusu, 2.29 / 4.00 ortalama ile belediye genelindeki en
              düşük puanlı temel hizmet alanıdır.
            </p>

            <div className="bg-warning/10 border-l-4 border-l-warning p-6 rounded-lg mb-6">
              <p className="text-foreground leading-relaxed">
                Bu düşük ortalamanın nedeni, soruya yanıt veren çalışanlar arasında her 10 kişiden yaklaşık 6'sının (toplam 634 kişi,
                %56.3) hizmetten memnun olmadığını ("Katılmıyorum" veya "Kesinlikle Katılmıyorum") belirtmiş olmasıdır.
              </p>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Sözel Bulgular (Kök Neden Analizi):</strong> 456 adet sözel yorum incelendiğinde, bu 634 kişilik memnuniyetsizliğin 5 ana temel
              konudan kaynaklandığı görülmüştür:
            </p>

            <ol className="space-y-3 mb-6 ml-6 list-decimal">
              <li className="text-muted-foreground leading-relaxed">
                <strong>Fiyat Farklılığı (145 yorum):</strong> En sık dile getirilen konu, 'şirket personeli/KHK'lı' çalışanlar ile 'memur' çalışanlar arasındaki
                fiyat farkıdır.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>Kalite ve Lezzet (73 yorum):</strong> Fiyattan bağımsız olarak, yemeğin kalitesine yönelik ciddi ifadeler mevcuttur (örn: "yağlı",
                "lezzetsiz", "soğuk", "porsiyon").
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>Hijyen (25 yorum):</strong> Yemekhane hijyenine yönelik ("tepsiler kirli", "çatal/kaşıklar lekeli" vb.) ifadeler bulunmaktadır.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>Alternatif Alan Talebi (14 yorum):</strong> Yorumlarda, "dışarıdan getirilen yemeği yiyebileceği bir alan olmadığı" veya "Ana
                Binada bir kantin/kafeterya açılması gerektiği" belirtilmiştir.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>Ödeme Sistemi (10 yorum):</strong> Yorumlarda, "kullanılmayan günlerin ücretinin kesilmemesi" veya "yediği kadar ödeme"
                gerektiği belirtilmiştir.
              </li>
            </ol>

            <h3 className="text-lg font-semibold mb-4 text-foreground">2. Servis (Ulaşım) Hizmetleri</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Sayısal Teşhis (Kutuplaşma):</strong> "Servis (ulaşım) hizmeti kalitesi yeterlidir" sorusunun genel ortalaması 2.71 / 4.00 ile nötr
              seviyededir.
            </p>

            <ul className="space-y-2 mb-6 ml-6">
              <li className="text-muted-foreground leading-relaxed">
                Bu puanın ardındaki sayısal döküm, 697 "Memnun Olan" (Katılıyorum/Kesinlikle Katılıyorum) çalışana karşılık, 420
                "Memnun Olmayan" (Katılmıyorum/Kesinlikle Katılmıyorum) çalışan olduğunu göstermektedir.
              </li>
            </ul>

            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Sözel Sentez:</strong> Sözel analiz, bu 420 kişilik "Memnun Olmayan" grubun profilini netleştirmektedir. Alınan 101 adet spesifik
              yorumun ezici çoğunluğu, "ilçe dışı servislerin" kaldırılması konusuna odaklanmıştır. Bu durum, ilçe içi servis kullanıcıları ile ilçe
              dışından gelen personel grubu arasında belirgin bir memnuniyet farklılığı olduğunu ortaya koymaktadır.
            </p>

            <h3 className="text-lg font-semibold mb-4 text-foreground">3. Ücret Algısı</h3>
            
            <p className="text-muted-foreground leading-relaxed">
              <strong>Sayısal Teşhis (Ücret):</strong> "Piyasa koşullarıyla kıyaslandığında verilen ücretler makuldür" sorusunun ortalaması 2.76 / 4.00 (Nötr)
              seviyesindedir.
            </p>
          </ContentSection>
        </div>

        {/* BÖLÜM 3: ÖNCELİKLİ ALAN 2 - OPERASYONEL ZORLUKLAR (İŞ YÜKÜ) */}
        <div className="mb-12">
          <SectionTitle
            number="3"
            title="ÖNCELİKLİ ALAN 2 - OPERASYONEL ZORLUKLAR (İŞ YÜKÜ)"
          />
          
          <ContentSection>
            <p className="text-muted-foreground text-sm mb-6 italic">
              (Sorular olumluya çevrilerek (ters kodlanarak) analiz edilmiştir. Puanlama: 1=Olumsuz, 4=Olumlu.)
            </p>

            <h3 className="text-lg font-semibold mb-4 text-foreground">Sayısal Teşhis (Belediye Geneli)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Belediye genelinde, "İş Yükü Teması"nı (<em>duygusal zorlanma, görev fazlalığı, talep yoğunluğu, zaman sıkışıklığı</em>) ölçen soruların
              genel ortalaması 2.23 / 4.00'tür.
            </p>

            <div className="bg-warning/10 border-l-4 border-l-warning p-6 rounded-lg mb-6">
              <p className="text-foreground leading-relaxed">
                Bu düşük puan, belediye genelindeki 1251 geçerli katılımcının 719'unun (%57.5) İş Yükü Teması'nı olumsuz
                değerlendirmesinden (tema puanı 2.50'nin altındadır) kaynaklanmaktadır.
              </p>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-foreground">Sayısal Teşhis (Kırmızı Alarm Veren Müdürlükler)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Genel ortalaması %57.5 olan bu olumsuz değerlendirme, bazı müdürlüklerde operasyonel tükenmişliğin "bariz" bir sorun haline
              geldiğini göstermektedir. Aşağıdaki müdürlükler, hem ortalama puanları en düşük hem de olumsuz değerlendirme oranları en
              yüksek "Kırmızı Alarm" grubudur:
            </p>

            <DataTable columns={workloadTableColumns} data={workloadTableData} />

            <h3 className="text-lg font-semibold mb-4 mt-6 text-foreground">Sözel Bulgular (Sentez)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              456 adet sözel yorumun tamamı incelendiğinde, bu 4 müdürlüğün düşük puanlarının nedenleri spesifik olarak doğrulanmıştır:
            </p>

            <ul className="space-y-3 mb-4 ml-6">
              <li className="text-muted-foreground leading-relaxed">
                <strong>Zabıta Müdürlüğü (Puan: 1.94):</strong> Bu müdürlükten gelen toplam 62 yorumun 32'si (yani yarısından fazlası) doğrudan "çalışma
                saati", "40/48 saat", "nöbet" veya "hafta sonu izni" gibi iş yükü düzenlemeleriyle ilgili şikayetler içermektedir.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>İmar ve Şehircilik (Puan: 1.66):</strong> Bu müdürlükten gelen 23 yorumun 10'u, düşük puanın sebebini "iş yoğunluğu", "stres",
                "vatandaş talepleri" ve "personel eksikliği" olarak belirtmiştir.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>Fen İşleri (Puan: 1.79):</strong> Bu müdürlükten gelen 10 yorumun 6'sı, iş yükünü artıran temel neden olarak "saha araçlarının
                eski/konforsuz" veya "yetersiz" olmasını göstermiştir.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>Veteriner İşleri (Puan: 1.71):</strong> Bu müdürlükten gelen 15 yorumun 5'i, düşük puanın sebebini "personel eksikliği", "ağır iş yükü"
                ve "barınaktaki su sıkıntısı" gibi temel eksikliklere bağlamıştır.
              </li>
            </ul>
          </ContentSection>
        </div>

        {/* BÖLÜM 4: ÖNCELİKLİ ALAN 3 - FİZİKSEL KOŞULLAR (ORTAK ALANLAR) */}
        <div className="mb-12">
          <SectionTitle
            number="4"
            title="ÖNCELİKLİ ALAN 3 - FİZİKSEL KOŞULLAR (ORTAK ALANLAR)"
          />
          
          <ContentSection>
            <h3 className="text-lg font-semibold mb-4 text-foreground">Sayısal Teşhis (Genel Döküm)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              "Ortak alanlar (çay ocağı, dinlenme alanı, tuvaletler vb.) yeterlidir" sorusu, belediye genelinde ciddi bir memnuniyetsizlik
              kaynağıdır.
            </p>

            <div className="bg-warning/10 border-l-4 border-l-warning p-6 rounded-lg mb-6">
              <p className="text-foreground leading-relaxed">
                1251 geçerli katılımcının 453'ü (%36.4) bu alanları "yetersiz" bulduğunu ("Katılmıyorum" veya "Kesinlikle Katılmıyorum") belirtmiştir.
                (Bu durum, sorunun genel ortalamasını 2.81 / 4.00 puana düşürmektedir.)
              </p>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-foreground">Sözel Bulgular ("Sorun Ne?" - Ana Bina)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Ana Bina personelinin şikayetleri (toplam 268 yorum incelendiğinde) 3 ana alanda toplanmıştır:
            </p>

            <ol className="space-y-3 mb-6 ml-6 list-decimal">
              <li className="text-muted-foreground leading-relaxed">
                <strong>Dinlenme Alanı ve Çay Ocağı Yetersizliği (43 yorum):</strong> En sık bahsedilen konu, personelin mola verebileceği,
                oturabileceği veya çay içebileceği alanların eksikliğidir.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>Tuvalet ve Hijyen Sorunları (32 yorum):</strong> İkinci en sık bahsedilen konu, tuvaletlerin "arızalı" veya "hijyenik" olmamasıdır.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>Soyunma Odası ve Dolap Eksikliği (11 yorum):</strong> (Talep Destek Hizmetleri, Fen İşleri ve Sosyal Destek gibi Ana Binaya
                bağlı saha/atölye ekiplerinden gelmektedir).
              </li>
            </ol>

            <h3 className="text-lg font-semibold mb-4 text-foreground">Müdürlük Vurgusu ("Sorun Nerede?" - Dış Birimler)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Sayısal analiz, bu sorunun Ana Bina'dan çok, "Dış Birimlerde (Şantiye)" kritik olduğunu kanıtlamaktadır. Genel ortalama 2.81
              iken, Dış Birimlerden Temizlik İşleri (126) bu konuda "kırmızı alarm" vermektedir:
            </p>

            <ul className="space-y-3 mb-4 ml-6">
              <li className="text-muted-foreground leading-relaxed">
                <strong>Sayısal Kanıt (126):</strong> Belediye genelinde "Ortak Alan" memnuniyetsizliği %36.4 iken, Temizlik İşleri'nde bu oran %71.8'e (177
                katılımcıdan 127'si) fırlamaktadır. Bu müdürlüğün bu sorudaki puanı 1.88 / 4.00'dür (Genel ortalamanın 1 puan altı).
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>Sözel Kanıt (126):</strong> Bu müdürlükten gelen yorumlar, sorunun Ana Bina'daki gibi "yetersizlik" değil, "temel yokluk" olduğunu
                doğrulamaktadır: "500 küsür insana 3 tuvalet yetersiz", "Soyunma alanı kısıtlı", "Tuvalet, banyo, soyunma dolapları ve odası
                yetersiz", "Çay ocağı yok. Tuvalet, soyunma odası yok".
              </li>
            </ul>
          </ContentSection>
        </div>

        {/* BÖLÜM 5: SPESİFİK MÜDÜRLÜK ANALİZLERİ (ANA BİNA DIŞI BİRİMLER) */}
        <div className="mb-12">
          <SectionTitle
            number="5"
            title="SPESİFİK MÜDÜRLÜK ANALİZLERİ (ANA BİNA DIŞI BİRİMLER)"
          />
          
          <ContentSection>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Bu bölümde, hem sayısal puanları hem de sözel yorum hacmi ile belediye ortalamasından "bariz" şekilde ayrışan iki müdürlük
              ele alınmıştır.
            </p>

            <h3 className="text-lg font-semibold mb-4 text-foreground">1. SPESİFİK PROFİL: TEMİZLİK İŞLERİ MÜDÜRLÜĞÜ (Kod 126)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Bu müdürlük, analizimizdeki en kritik ve paradoksal bulgulara sahiptir. "Genel Memnuniyet" puanı 3.64 / 4.00 ile yüksek görünse
              de, diğer tüm göstergeler (sayısal, sözel ve davranışsal) bu puanın bir "memnuniyet" değil, bir "sessizlik" veya "çekince" perdesi
              olabileceğine işaret etmektedir.
            </p>

            <h4 className="font-semibold text-foreground mb-3">Davranışsal Bulgular (Kopukluk):</h4>
            
            <ul className="space-y-2 mb-6 ml-6">
              <li className="text-muted-foreground leading-relaxed">
                <strong>Katılım:</strong> 578 personelden 177 geçerli katılımla (%30.6), ankete katılımın en düşük olduğu büyük birimdir.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>İletişim:</strong> Kurumsal "Belediye" (%68.7) ve "Başkan" (%66.9) hesaplarını takip oranı, belediye ortalamasının (%83.6) çok
                altında, en düşükler arasındadır.
              </li>
            </ul>

            <h4 className="font-semibold text-foreground mb-3">Sayısal Bulgular (Fiziksel Koşul Krizi):</h4>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Bu müdürlük, belediyenin en kötü fiziksel koşullarına sahiptir:
            </p>

            <ul className="space-y-2 mb-6 ml-6">
              <li className="text-muted-foreground leading-relaxed">
                <strong>Ortak Alanlar:</strong> Puanı 1.88 / 4.00'dür (Belediye Ort: 2.81). Katılımcıların %71.8'i (177 kişiden 127'si) ortak alanlardan
                memnuniyetsizdir.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>Yemekhane Hizmeti:</strong> Puanı 1.94 / 4.00'tür (Belediye Ort: 2.29).
              </li>
            </ul>

            <h4 className="font-semibold text-foreground mb-3">Sözel Bulgular (Kök Nedenler):</h4>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Belediye genelindeki 456 yorumun 102'si (%22.3) bu tek müdürlükten gelmiştir. Bu yorumlar, yukarıdaki sayısal çöküşün
              nedenlerini doğrulamaktadır:
            </p>

            <ol className="space-y-3 mb-6 ml-6 list-decimal">
              <li className="text-muted-foreground leading-relaxed">
                <strong>Fiziksel Koşullar (50+ yorum):</strong> Yorumlar, sorunun "temel yokluk" olduğunu göstermektedir: "500 küsür insana 3 tuvalet
                yetersiz", "Tuvalet, banyo, soyunma dolapları ve odası yetersiz", "Çay ocağı yok. Tuvalet, soyunma odası yok".
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>Yönetimsel Sorunlar (30+ yorum):</strong> Çok sayıda yorum, "psikolojik baskı", "aşağılama", "köle gibi görülme" ve amirleri
                tarafından sürekli "tutanakla tehdit edilme" konularını bildirmiştir.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>Finansal Mağduriyet (10+ yorum):</strong> Şoförler, kaza sonrası "araç değer kaybını" ceplerinden ödemek zorunda
                bırakıldıklarını belirtmiştir.
              </li>
            </ol>

            <h3 className="text-lg font-semibold mb-4 mt-8 text-foreground">2. SPESİFİK PROFİL: ZABITA MÜDÜRLÜĞÜ (Kod 130)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Zabıta, sorunlarını en şeffaf bildiren müdürlüktür. Sayısal ve sözel veriler tam bir uyum içindedir. Sorun "paradoks" değil, "bariz
              tükenmişliktir".
            </p>

            <h4 className="font-semibold text-foreground mb-3">Katılım ve Memnuniyet:</h4>
            
            <ul className="space-y-2 mb-6 ml-6">
              <li className="text-muted-foreground leading-relaxed">
                <strong>Katılım:</strong> 135 personelden 95 geçerli katılım (%70.4 Katılım - Yüksek).
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>Genel Memnuniyet:</strong> 3.32 / 4.00 (Belediye ortalamasının (3.63) belirgin şekilde altında).
              </li>
            </ul>

            <h4 className="font-semibold text-foreground mb-3">Sayısal Sorun Alanı (İş Yükü):</h4>
            
            <ul className="space-y-2 mb-6 ml-6">
              <li className="text-muted-foreground leading-relaxed">
                <strong>"İş Yükü Teması" Puanı:</strong> 1.94 / 4.00'tür (Belediye Ort: 2.23).
              </li>
              <li className="text-muted-foreground leading-relaxed">
                Bu müdürlükteki 95 katılımcının 75'i (%78.9) "İş Yükü" temasını olumsuz değerlendirmiştir.
              </li>
            </ul>

            <h4 className="font-semibold text-foreground mb-3">Sözel Bulgular (Kök Nedenler):</h4>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Belediye genelinde en çok yorum yapan ikinci müdürlüktür (62 yorum). Bu yorumlar, 1.94'lük düşük puanın nedenlerini net bir
              şekilde açıklamaktadır:
            </p>

            <ol className="space-y-3 mb-4 ml-6 list-decimal">
              <li className="text-muted-foreground leading-relaxed">
                <strong>İş Yükü Düzenlemesi (32 yorum):</strong> Yorumların yarısından fazlası doğrudan "haftalık 48 saatlik çalışma süresi" ve "6 günde
                1 nöbet sistemi" gibi iş yükü düzenlemeleriyle ilgili şikayetler içermektedir.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong>Hak Ediş Sorunları (30+ yorum):</strong> Personelin moralini bozan iki ana konu: "Spor salonu kullanımının ücretsiz olmaması"
                (30+ yorum) ve yıllık izin alırken "hafta sonlarının izinden sayılmaması" (20+ yorum).
              </li>
            </ol>
          </ContentSection>
        </div>

        {/* BÖLÜM 6: PSİKOLOJİK SAĞLIK TARAMASI */}
        <div className="mb-12">
          <SectionTitle
            number="6"
            title="PSİKOLOJİK SAĞLIK TARAMASI"
          />
          
          <ContentSection>
            <h3 className="text-lg font-semibold mb-4 text-foreground">1. Metodoloji ve Ölçek</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Bu bölümde, personelin psikolojik esenlik düzeyini ölçmek amacıyla 4 soruluk bir tarama seti kullanılmıştır. Bu set, klinik tarama
              araçları olan PHQ-2 (depresif duygu durumu ve anhedoni) ve GAD-2 (genel kaygı bozukluğu) ölçeklerinin bir adaptasyonudur.
            </p>

            <ul className="space-y-2 mb-4 ml-6">
              <li className="text-muted-foreground leading-relaxed">
                Sorular (46 ve 47), son iki haftadaki "çökkün/umutsuz hissetme" ve "keyif alamama" durumlarını ölçer.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                Sorular (48 ve 49), son iki haftadaki "gergin/kaygılı hissetme" ve "endişeleri kontrol edememe" durumlarını ölçer.
              </li>
            </ul>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Bu analiz, bir "tanı" koymayı değil, hangi birimlerin psikolojik risk altında olduğunu ve iş faktörleriyle ilişkisini tespit etmeyi
              amaçlar. (Puanlama 1=İyi/Düşük Risk, 4=Kötü/Yüksek Risk şeklindedir).
            </p>

            <h3 className="text-lg font-semibold mb-4 text-foreground">2. Sayısal Teşhis (Belediye Geneli)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-6">
              Belediye genelinde, 4 soruluk "Psikolojik Sağlık Taraması" ortalaması 2.09 / 4.00'dür. Bu puan, 2.50 olan risk çizgisinin altında,
              "orta-düşük" bir psikolojik risk seviyesine işaret etmektedir.
            </p>

            <h3 className="text-lg font-semibold mb-4 text-foreground">3. Sentez (İş Yükü ve Psikolojik Sağlık Korelasyonu)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Personelin psikolojik sağlığını etkileyen faktörler incelendiğinde, en güçlü ilişki "İş Yükü Teması" (özellikle duygusal zorlanma,
              zor vatandaşlarla iletişim, görev fazlalığı ve zaman sıkışıklığı) ile görülmektedir.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-4">
              Aşağıdaki tablo, en yüksek psikolojik risk altındaki müdürlüklerin, aynı zamanda en yüksek iş yüküne maruz kalan müdürlükler
              olduğunu kanıtlamaktadır. (Her iki temada da yüksek puan, olumsuz durumu gösterir):
            </p>

            <DataTable columns={mentalHealthTableColumns} data={mentalHealthTableData} />

            <h3 className="text-lg font-semibold mb-4 mt-6 text-foreground">4. Değerlendirme</h3>
            
            <p className="text-muted-foreground leading-relaxed">
              Bu bulgu, sorunun sadece "iş fazlalığı" olmadığını göstermektedir. Özellikle İmar, Fen İşleri ve Veteriner İşleri gibi
              müdürlüklerin puanları, işin doğası gereği yaşanan "duygusal zorlanma ve zor vatandaşlarla iletişim" boyutunun, psikolojik sağlık
              üzerinde doğrudan bir etkiye sahip olduğunu ortaya koymaktadır.
            </p>
          </ContentSection>
        </div>

        {/* BÖLÜM 7: KURUMSAL SAĞLIK GÖSTERGESİ (SİGARA KULLANIMI) */}
        <div className="mb-12">
          <SectionTitle
            number="7"
            title="KURUMSAL SAĞLIK GÖSTERGESİ (SİGARA KULLANIMI)"
          />
          
          <ContentSection>
            <h3 className="text-lg font-semibold mb-4 text-foreground">1. Sayısal Teşhis (Belediye Geneli)</h3>
            
            <div className="bg-warning/10 border-l-4 border-l-warning p-6 rounded-lg mb-6">
              <p className="text-foreground leading-relaxed">
                1251 geçerli katılımcının 572'si (%45.7) sigara kullandığını belirtmiştir.
              </p>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-foreground">2. Müdürlük Vurgusu (İş Yükü ve Stres Korelasyonu)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Sigara kullanım oranının en yüksek olduğu müdürlükler incelendiğinde, bu müdürlüklerin "BÖLÜM 3"te "en yüksek iş yüküne" ve
              "BÖLÜM 6"da "en yüksek strese" sahip olarak belirlediğimiz müdürlükler ile örtüştüğü görülmektedir:
            </p>

            <DataTable columns={smokingTableColumns} data={smokingTableData} />

            <p className="text-muted-foreground text-sm mt-4 italic">
              (Not: Tablo, sigara kullanım oranına göre en yüksekten düşüğe doğru sıralanmıştır.)
            </p>

            <h3 className="text-lg font-semibold mb-4 mt-6 text-foreground">3. Değerlendirme</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Bu tablo, yüksek sigara kullanım oranlarının (%45.7) belediye genelinde bir sağlık sorunu olduğunu göstermektedir.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Daha da önemlisi, Fen İşleri (106), Veteriner İşleri (127) ve Temizlik İşleri (126) gibi birimlerde görülen "Yüksek Stres +
              Yüksek İş Yükü + Yüksek Sigara Kullanımı" ilişkisi, bu birimlerde tütün kullanımının, iş kaynaklı psikolojik zorluklarla başa çıkma
              mekanizması olabileceğini güçlü bir şekilde göstermektedir.
            </p>
          </ContentSection>
        </div>

        {/* BÖLÜM 8: KURUMSAL İLETİŞİM GÖSTERGESİ (SOSYAL MEDYA TAKİBİ) */}
        <div className="mb-12 avoid-break-inside force-page-break">
          <SectionTitle
            number="8"
            title="KURUMSAL İLETİŞİM GÖSTERGESİ (SOSYAL MEDYA TAKİBİ)"
          />
          
          <ContentSection>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Bu analiz, personelin kurumsal iletişim kanallarıyla ne kadar entegre olduğunu veya "eksikliği görmek" amacıyla "ne kadar
              kopuk" olduğunu göstermektedir.
            </p>

            <h3 className="text-lg font-semibold mb-4 text-foreground">1. Sayısal Teşhis (Belediye Geneli)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              1251 geçerli katılımcının:
            </p>

            <ul className="space-y-2 mb-4 ml-6">
              <li className="text-muted-foreground leading-relaxed">
                %16.4'ü (205 kişi) hiçbir "Belediye" hesabını (Instagram, Twitter/X, Facebook, Nextsosyal) takip etmemektedir.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                %18.3'ü (229 kişi) hiçbir "Başkan" hesabını (Instagram, Twitter/X, Facebook, Nextsosyal) takip etmemektedir.
              </li>
            </ul>

            <div className="bg-warning/10 border-l-4 border-l-warning p-6 rounded-lg mb-6">
              <p className="text-foreground leading-relaxed">
                Bu, yaklaşık her 5 çalışandan 1'inin ana iletişim kanallarının tamamen dışında olduğunu göstermektedir.
              </p>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-foreground">2. Müdürlük Bazlı Takip Oranları (% Takip Etme)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Bu kopukluk, belediye geneline eşit yayılmamıştır. Aşağıdaki tablo, müdürlüklerin "Belediye" ve "Başkan" hesaplarını takip etme
              oranlarını en düşükten en yükseğe göstermektedir:
            </p>

            <DataTable columns={socialMediaTableColumns} data={socialMediaTableData} />

            <h3 className="text-lg font-semibold mb-4 mt-6 text-foreground">3. Sentez ve Değerlendirme</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              İletişim kopukluğunun en yüksek olduğu iki birimin (Temizlik İşleri ve Fen İşleri) olması tesadüfi değildir. Bu iki müdürlük, aynı
              zamanda "BÖLÜM 3"te en yüksek iş yüküne ve "BÖLÜM 6"da en yüksek psikolojik strese sahip olarak tespit edilen
              müdürlüklerdir.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Bu durum, en fazla operasyonel zorluk yaşayan bu iki "Ana Bina Dışı" saha biriminin, aynı zamanda kurumsal bütünlükten ve
              ana iletişim kanalından en uzak gruplar olduğunu göstermektedir.
            </p>
          </ContentSection>
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-muted-foreground py-8 border-t border-border">
          <p>Arnavutköy Belediyesi - Çalışan Memnuniyeti ve İyi Oluş Anketi Değerlendirmesi</p>
          <p className="mt-2">İnsan Kaynakları ve Eğitim Müdürlüğü</p>
        </div>
      </div>
    </div>
  );
}
