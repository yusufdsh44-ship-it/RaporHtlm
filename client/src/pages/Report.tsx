import ReportHeader from "@/components/ReportHeader";
import SectionTitle from "@/components/SectionTitle";
import ContentSection from "@/components/ContentSection";
import DataTable from "@/components/DataTable";
import StatCard from "@/components/StatCard";
import ScoreDisplay from "@/components/ScoreDisplay";
import { 
  Users, AlertTriangle, Heart, Share2, Instagram, Facebook, Clock, Twitter, 
  FileText, TrendingUp, CheckCircle2, Building2, Utensils, Bus, DollarSign,
  Briefcase, Home, Activity, Cigarette, MessageSquare, Target, Shield, Wrench
} from "lucide-react";

export default function Report() {
  // BÖLÜM 3: İş Yükü Tablosu
  const workloadTableColumns = [
    { header: "Müdürlük Kodu", key: "kod", align: "center" as const },
    { header: "Müdürlük Adı", key: "mudurluk", align: "left" as const },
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
          <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
            <FileText className="w-6 h-6 text-primary" />
            Metodoloji ve Kapsam
          </h2>
          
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


            <p className="text-foreground leading-relaxed mb-6 bg-primary/5 p-4 rounded-lg border-l-4 border-l-primary">
              Rapor boyunca bu iki veri seti; "NE olduğunu" (sayısal puanlar) ve "NEDEN olduğunu" (sözel yorumlar) ortaya koymak
              için birleştirilmiştir.
            </p>

            <h3 className="text-xl font-bold mb-4 text-foreground">2. Veri Güvenirliği ve Kalite Kontrolü</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Analizin istatistiksel güvenirliğini sağlamak amacıyla, alınan 1470 sayısal yanıtın tamamı titiz bir kalite kontrol sürecinden
              geçirilmiştir. İç tutarlılık ve dikkat kontrolü kurallarına uymayan veya kritik verileri eksik olan 219 adet anket analiz dışında
              tutulmuştur.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-card p-4 rounded-lg border-l-4 border-l-primary">
                <div className="text-2xl font-bold text-primary">1,470</div>
                <div className="text-sm text-muted-foreground">Alınan Yanıt</div>
              </div>
              <div className="bg-card p-4 rounded-lg border-l-4 border-l-destructive">
                <div className="text-2xl font-bold text-destructive">219</div>
                <div className="text-sm text-muted-foreground">Analiz Dışı Tutulan</div>
              </div>
            </div>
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

            <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              1. Genel Memnuniyet (Ana Gösterge)
            </h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Belediye genelinde, kurumda çalışmaya yönelik memnuniyet güçlü bir seviyededir.
            </p>

            <div className="bg-primary/10 border-l-4 border-l-primary p-8 rounded-lg mb-6 text-center">
              <div className="text-sm text-muted-foreground mb-2">Genel Memnuniyet Ortalaması</div>
              <div className="text-5xl font-bold text-primary mb-2">3.63 <span className="text-2xl text-muted-foreground">/ 4.00</span></div>
              <div className="text-sm text-primary font-medium">Güçlü Seviye</div>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary" />
              2. Kurumsal Aidiyet ve Anlam Duygusu (En Güçlü Alanlar)
            </h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Personelin kuruma olan bağlılığı ve yaptığı işi "anlamlı" bulma düzeyi, anketin en yüksek puan alan sorularıdır. Bu, güçlü bir
              kurum kültürüne işaret etmektedir.
            </p>

            <div className="space-y-4 mb-6">
              <div className="bg-primary/5 border-l-4 border-l-primary p-6 rounded-lg">
                <div className="flex items-start gap-3">
                  <Target className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div className="flex-1">
                    <div className="font-semibold text-foreground mb-2">En Yüksek Puan Alan Soru:</div>
                    <div className="text-muted-foreground mb-3">"İşim aracılığıyla topluma/kamuya hizmet etmekten gurur duyuyorum"</div>
                    <div className="flex items-center gap-4">
                      <ScoreDisplay score={3.77} maxScore={4} />
                      <div className="text-sm text-muted-foreground">
                        %93.7 katılım (1173 / 1251 kişi) "Katılıyorum" veya "Kesinlikle Katılıyorum"
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-card p-5 rounded-lg border-l-4 border-l-primary">
                  <div className="font-semibold text-foreground mb-2">Anlam Duygusu:</div>
                  <div className="text-sm text-muted-foreground mb-3">"Yaptığım işin toplum için anlamlı ve faydalı olduğunu düşünüyorum"</div>
                  <ScoreDisplay score={3.73} maxScore={4} />
                </div>
                <div className="bg-card p-5 rounded-lg border-l-4 border-l-primary">
                  <div className="font-semibold text-foreground mb-2">İş Tatmini:</div>
                  <div className="text-sm text-muted-foreground mb-3">"Yaptığım işi anlamlı buluyorum"</div>
                  <ScoreDisplay score={3.69} maxScore={4} />
                </div>
              </div>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              3. Ekip Çalışması ve Yatay İlişkiler (Güçlü Alan)
            </h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Kurumsal aidiyetin yanı sıra, personelin kendi çalışma arkadaşlarıyla olan ilişkileri de son derece olumludur.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card p-5 rounded-lg border-l-4 border-l-primary">
                <div className="font-semibold text-foreground mb-2">Ekip Uyumu:</div>
                <div className="text-sm text-muted-foreground mb-3">"İş arkadaşlarımla uyum içinde çalışırım"</div>
                <ScoreDisplay score={3.69} maxScore={4} />
              </div>
              <div className="bg-card p-5 rounded-lg border-l-4 border-l-primary">
                <div className="font-semibold text-foreground mb-2">Ekip Desteği:</div>
                <div className="text-sm text-muted-foreground mb-3">"İş arkadaşlarımın teknik/sosyal desteği işimi kolaylaştırır"</div>
                <ScoreDisplay score={3.56} maxScore={4} />
              </div>
              <div className="bg-card p-5 rounded-lg border-l-4 border-l-primary">
                <div className="font-semibold text-foreground mb-2">Dayanışma:</div>
                <div className="text-sm text-muted-foreground mb-3">"Ekibimizde dayanışma güçlüdür"</div>
                <ScoreDisplay score={3.53} maxScore={4} />
              </div>
            </div>
          </ContentSection>
        </div>

        {/* BÖLÜM 2: ÖNCELİKLİ ALAN 1 - YEMEKHANE, SERVİS VE ÜCRET */}
        <div className="mb-12">
          <SectionTitle
            number="2"
            title="ÖNCELİKLİ ALAN 1 - YEMEKHANE, SERVİS VE ÜCRET ALGILARI"
          />
          
          <ContentSection>
            <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
              <Utensils className="w-5 h-5 text-destructive" />
              1. Yemekhane Hizmetleri
            </h3>
            
            <div className="bg-destructive/10 border-l-4 border-l-destructive p-6 rounded-lg mb-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-destructive shrink-0 mt-1" />
                <div className="flex-1">
                  <div className="font-semibold text-foreground mb-2">Sayısal Teşhis:</div>
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    "Yemekhane/yemek hizmeti kalitesinden memnunum" sorusu, 2.29 / 4.00 ortalama ile belediye genelindeki en
                    düşük puanlı temel hizmet alanıdır.
                  </p>
                  <div className="flex items-center gap-4">
                    <ScoreDisplay score={2.29} maxScore={4} />
                    <div className="text-sm text-muted-foreground">En düşük puan</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-warning/10 border-l-4 border-l-warning p-6 rounded-lg mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="text-4xl font-bold text-warning mb-2">634 Kişi</div>
                  <div className="text-sm text-muted-foreground">Her 10 kişiden yaklaşık 6'sı</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-warning mb-2">%56.3</div>
                  <div className="text-sm text-muted-foreground">Memnun olmadığını belirtti</div>
                </div>
              </div>
            </div>

            <h4 className="font-semibold text-foreground mb-3">Sözel Bulgular (Kök Neden Analizi):</h4>
            <p className="text-muted-foreground leading-relaxed mb-4">
              456 adet sözel yorum incelendiğinde, bu 634 kişilik memnuniyetsizliğin 5 ana temel
              konudan kaynaklandığı görülmüştür:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              <div className="bg-card p-4 rounded-lg border-l-4 border-l-destructive">
                <div className="text-2xl font-bold text-destructive mb-1">145</div>
                <div className="text-sm font-semibold text-foreground mb-2">Fiyat Farklılığı:</div>
                <div className="text-xs text-muted-foreground">'Şirket personeli/KHK'lı' ve 'memur' arasındaki fiyat farkı</div>
              </div>
              <div className="bg-card p-4 rounded-lg border-l-4 border-l-warning">
                <div className="text-2xl font-bold text-warning mb-1">73</div>
                <div className="text-sm font-semibold text-foreground mb-2">Kalite ve Lezzet:</div>
                <div className="text-xs text-muted-foreground">"Yağlı", "lezzetsiz", "soğuk", "porsiyon"</div>
              </div>
              <div className="bg-card p-4 rounded-lg border-l-4 border-l-warning">
                <div className="text-2xl font-bold text-warning mb-1">25</div>
                <div className="text-sm font-semibold text-foreground mb-2">Hijyen:</div>
                <div className="text-xs text-muted-foreground">"Tepsiler kirli", "çatal/kaşıklar lekeli"</div>
              </div>
              <div className="bg-card p-4 rounded-lg border-l-4 border-l-warning">
                <div className="text-2xl font-bold text-warning mb-1">14</div>
                <div className="text-sm font-semibold text-foreground mb-2">Alternatif Alan Talebi:</div>
                <div className="text-xs text-muted-foreground">Kantin/kafeterya talebi</div>
              </div>
              <div className="bg-card p-4 rounded-lg border-l-4 border-l-warning">
                <div className="text-2xl font-bold text-warning mb-1">10</div>
                <div className="text-sm font-semibold text-foreground mb-2">Ödeme Sistemi:</div>
                <div className="text-xs text-muted-foreground">"Yediği kadar ödeme" talebi</div>
              </div>
            </div>

            <h3 className="text-lg font-semibold mb-4 mt-8 text-foreground flex items-center gap-2">
              <Bus className="w-5 h-5 text-warning" />
              2. Servis (Ulaşım) Hizmetleri
            </h3>
            
            <div className="bg-card p-6 rounded-lg mb-4">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-lg font-semibold text-foreground">Sayısal Teşhis (Kutuplaşma):</div>
                <ScoreDisplay score={2.71} maxScore={4} label="Nötr Seviye" />
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                "Servis (ulaşım) hizmeti kalitesi yeterlidir" sorusunun genel ortalaması 2.71 / 4.00 ile nötr seviyededir.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-primary/10 p-4 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-1">697</div>
                  <div className="text-sm text-muted-foreground">Memnun Olan</div>
                </div>
                <div className="bg-destructive/10 p-4 rounded-lg">
                  <div className="text-3xl font-bold text-destructive mb-1">420</div>
                  <div className="text-sm text-muted-foreground">Memnun Olmayan</div>
                </div>
              </div>
            </div>

            <div className="bg-warning/5 p-4 rounded-lg border-l-4 border-l-warning mb-6">
              <p className="text-foreground leading-relaxed">
                <strong>Sözel Sentez:</strong> Sözel analiz, bu 420 kişilik "Memnun Olmayan" grubun profilini netleştirmektedir. Alınan 101 adet spesifik
                yorumun ezici çoğunluğu, "ilçe dışı servislerin" kaldırılması konusuna odaklanmıştır. Bu durum, ilçe içi servis kullanıcıları ile ilçe
                dışından gelen personel grubu arasında belirgin bir memnuniyet farklılığı olduğunu ortaya koymaktadır.
              </p>
            </div>

            <h3 className="text-lg font-semibold mb-4 mt-8 text-foreground flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-warning" />
              3. Ücret Algısı
            </h3>
            
            <div className="bg-card p-6 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <p className="text-muted-foreground leading-relaxed">
                    <strong>Sayısal Teşhis (Ücret):</strong> "Piyasa koşullarıyla kıyaslandığında verilen ücretler makuldür" sorusunun ortalaması 2.76 / 4.00 (Nötr)
                    seviyesindedir.
                  </p>
                </div>
                <ScoreDisplay score={2.76} maxScore={4} label="Nötr" />
              </div>
            </div>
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

            <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-destructive" />
              Sayısal Teşhis (Belediye Geneli):
            </h3>
            
            <div className="bg-card p-6 rounded-lg mb-4">
              <p className="text-muted-foreground leading-relaxed mb-4">
                Belediye genelinde, "İş Yükü Teması"nı (<em>duygusal zorlanma, görev fazlalığı, talep yoğunluğu, zaman sıkışıklığı</em>) ölçen soruların
                genel ortalaması 2.23 / 4.00'tür.
              </p>
              <div className="flex items-center gap-4">
                <ScoreDisplay score={2.23} maxScore={4} label="Düşük Puan" />
              </div>
            </div>

            <div className="bg-warning/10 border-l-4 border-l-warning p-6 rounded-lg mb-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-warning shrink-0 mt-1" />
                <div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <div className="text-4xl font-bold text-warning mb-2">719 Kişi</div>
                      <div className="text-sm text-muted-foreground">1251 geçerli katılımcıdan</div>
                    </div>
                    <div>
                      <div className="text-4xl font-bold text-warning mb-2">%57.5</div>
                      <div className="text-sm text-muted-foreground">İş Yükü Teması'nı olumsuz değerlendirdi</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-foreground">Sayısal Teşhis (Kırmızı Alarm Veren Müdürlükler):</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Genel ortalaması %57.5 olan bu olumsuz değerlendirme, bazı müdürlüklerde operasyonel tükenmişliğin "bariz" bir sorun haline
              geldiğini göstermektedir. Aşağıdaki müdürlükler, hem ortalama puanları en düşük hem de olumsuz değerlendirme oranları en
              yüksek "Kırmızı Alarm" grubudur:
            </p>

            <DataTable columns={workloadTableColumns} data={workloadTableData} />

            <h3 className="text-lg font-semibold mb-4 mt-6 text-foreground">Sözel Bulgular (Sentez):</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              456 adet sözel yorumun tamamı incelendiğinde, bu 4 müdürlüğün düşük puanlarının nedenleri spesifik olarak doğrulanmıştır:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-card p-5 rounded-lg border-l-4 border-l-destructive">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-5 h-5 text-destructive" />
                  <div className="font-semibold text-foreground">Zabıta Müdürlüğü</div>
                  <div className="text-sm text-destructive ml-auto">Puan: 1.94</div>
                </div>
                <div className="text-sm text-muted-foreground">
                  62 yorumun 32'si "çalışma saati", "40/48 saat", "nöbet" veya "hafta sonu izni" şikayetleri
                </div>
              </div>
              <div className="bg-card p-5 rounded-lg border-l-4 border-l-destructive">
                <div className="flex items-center gap-2 mb-2">
                  <Building2 className="w-5 h-5 text-destructive" />
                  <div className="font-semibold text-foreground">İmar ve Şehircilik</div>
                  <div className="text-sm text-destructive ml-auto">Puan: 1.66</div>
                </div>
                <div className="text-sm text-muted-foreground">
                  23 yorumun 10'u "iş yoğunluğu", "stres", "vatandaş talepleri" ve "personel eksikliği"
                </div>
              </div>
              <div className="bg-card p-5 rounded-lg border-l-4 border-l-destructive">
                <div className="flex items-center gap-2 mb-2">
                  <Wrench className="w-5 h-5 text-destructive" />
                  <div className="font-semibold text-foreground">Fen İşleri</div>
                  <div className="text-sm text-destructive ml-auto">Puan: 1.79</div>
                </div>
                <div className="text-sm text-muted-foreground">
                  10 yorumun 6'sı "saha araçlarının eski/konforsuz" veya "yetersiz" olması
                </div>
              </div>
              <div className="bg-card p-5 rounded-lg border-l-4 border-l-destructive">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-5 h-5 text-destructive" />
                  <div className="font-semibold text-foreground">Veteriner İşleri</div>
                  <div className="text-sm text-destructive ml-auto">Puan: 1.71</div>
                </div>
                <div className="text-sm text-muted-foreground">
                  15 yorumun 5'i "personel eksikliği", "ağır iş yükü" ve "barınaktaki su sıkıntısı"
                </div>
              </div>
            </div>
          </ContentSection>
        </div>

        {/* BÖLÜM 4: ÖNCELİKLİ ALAN 3 - FİZİKSEL KOŞULLAR (ORTAK ALANLAR) */}
        <div className="mb-12">
          <SectionTitle
            number="4"
            title="ÖNCELİKLİ ALAN 3 - FİZİKSEL KOŞULLAR (ORTAK ALANLAR)"
          />
          
          <ContentSection>
            <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
              <Home className="w-5 h-5 text-warning" />
              Sayısal Teşhis (Genel Döküm):
            </h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              "Ortak alanlar (çay ocağı, dinlenme alanı, tuvaletler vb.) yeterlidir" sorusu, belediye genelinde ciddi bir memnuniyetsizlik
              kaynağıdır.
            </p>

            <div className="bg-warning/10 border-l-4 border-l-warning p-6 rounded-lg mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="text-4xl font-bold text-warning mb-2">453 Kişi</div>
                  <div className="text-sm text-muted-foreground">1251 geçerli katılımcıdan</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-warning mb-2">%36.4</div>
                  <div className="text-sm text-muted-foreground">Alanları "yetersiz" buldu</div>
                </div>
              </div>
              <div className="mt-4">
                <ScoreDisplay score={2.81} maxScore={4} label="Genel Ortalama" />
              </div>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-foreground">Sözel Bulgular ("Sorun Ne?" - Ana Bina):</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Ana Bina personelinin şikayetleri (toplam 268 yorum incelendiğinde) 3 ana alanda toplanmıştır:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-card p-5 rounded-lg border-l-4 border-l-warning">
                <div className="text-2xl font-bold text-warning mb-1">43</div>
                <div className="text-sm font-semibold text-foreground mb-2">Dinlenme Alanı ve Çay Ocağı</div>
                <div className="text-xs text-muted-foreground">Mola verebileceği, çay içebileceği alanların eksikliği</div>
              </div>
              <div className="bg-card p-5 rounded-lg border-l-4 border-l-warning">
                <div className="text-2xl font-bold text-warning mb-1">32</div>
                <div className="text-sm font-semibold text-foreground mb-2">Tuvalet ve Hijyen</div>
                <div className="text-xs text-muted-foreground">Tuvaletlerin "arızalı" veya "hijyenik" olmaması</div>
              </div>
              <div className="bg-card p-5 rounded-lg border-l-4 border-l-warning">
                <div className="text-2xl font-bold text-warning mb-1">11</div>
                <div className="text-sm font-semibold text-foreground mb-2">Soyunma Odası ve Dolap</div>
                <div className="text-xs text-muted-foreground">Saha/atölye ekiplerinden talepler</div>
              </div>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-foreground">Müdürlük Vurgusu ("Sorun Nerede?" - Dış Birimler)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Sayısal analiz, bu sorunun Ana Bina'dan çok, "Dış Birimlerde (Şantiye)" kritik olduğunu kanıtlamaktadır. Genel ortalama 2.81
              iken, Dış Birimlerden Temizlik İşleri (126) bu konuda "kırmızı alarm" vermektedir:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="bg-destructive/10 border-l-4 border-l-destructive p-6 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-6 h-6 text-destructive" />
                  <div className="font-semibold text-foreground">Sayısal Kanıt (126)</div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Belediye Geneli</span>
                    <span className="text-xl font-bold text-warning">%36.4</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Temizlik İşleri</span>
                    <span className="text-xl font-bold text-destructive">%71.8</span>
                  </div>
                  <div className="mt-3 text-sm text-muted-foreground">
                    177 katılımcıdan 127'si memnuniyetsiz
                  </div>
                  <ScoreDisplay score={1.88} maxScore={4} label="Genel ortalamanın 1 puan altı" />
                </div>
              </div>
              <div className="bg-destructive/10 border-l-4 border-l-destructive p-6 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquare className="w-6 h-6 text-destructive" />
                  <div className="font-semibold text-foreground">Sözel Kanıt (126)</div>
                </div>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>"500 küsür insana 3 tuvalet yetersiz"</div>
                  <div>"Soyunma alanı kısıtlı"</div>
                  <div>"Tuvalet, banyo, soyunma dolapları ve odası yetersiz"</div>
                  <div>"Çay ocağı yok. Tuvalet, soyunma odası yok"</div>
                </div>
              </div>
            </div>
          </ContentSection>
        </div>

        {/* BÖLÜM 5: SPESİFİK MÜDÜRLÜK ANALİZLERİ */}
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

            <div className="bg-destructive/5 border-l-4 border-l-destructive p-6 rounded-lg mb-6">
              <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
                <Building2 className="w-6 h-6 text-destructive" />
                1. SPESİFİK PROFİL: TEMİZLİK İŞLERİ MÜDÜRLÜĞÜ (Kod 126)
              </h3>
              
              <p className="text-muted-foreground leading-relaxed mb-4">
                Bu müdürlük, analizimizdeki en kritik ve paradoksal bulgulara sahiptir. "Genel Memnuniyet" puanı 3.64 / 4.00 ile yüksek görünse
                de, diğer tüm göstergeler (sayısal, sözel ve davranışsal) bu puanın bir "memnuniyet" değil, bir "sessizlik" veya "çekince" perdesi
                olabileceğine işaret etmektedir.
              </p>

              <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Users className="w-5 h-5" />
                Davranışsal Bulgular (Kopukluk):
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-card p-4 rounded-lg">
                  <div className="text-sm text-muted-foreground mb-1">Katılım</div>
                  <div className="text-2xl font-bold text-destructive">%30.6</div>
                  <div className="text-xs text-muted-foreground">578 personelden 177 geçerli katılım - en düşük</div>
                </div>
                <div className="bg-card p-4 rounded-lg">
                  <div className="text-sm text-muted-foreground mb-1">İletişim</div>
                  <div className="flex gap-2 items-end">
                    <div className="text-2xl font-bold text-destructive">%68.7</div>
                    <div className="text-lg text-muted-foreground">/</div>
                    <div className="text-2xl font-bold text-destructive">%66.9</div>
                  </div>
                  <div className="text-xs text-muted-foreground">Belediye / Başkan takip oranı (ort: %83.6)</div>
                </div>
              </div>

              <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-destructive" />
                Sayısal Bulgular (Fiziksel Koşul Krizi):
              </h4>
              
              <p className="text-muted-foreground leading-relaxed mb-4">
                Bu müdürlük, belediyenin en kötü fiziksel koşullarına sahiptir:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-card p-4 rounded-lg border-l-4 border-l-destructive">
                  <div className="font-semibold text-foreground mb-2">Ortak Alanlar</div>
                  <ScoreDisplay score={1.88} maxScore={4} label="Belediye Ort: 2.81" />
                  <div className="text-xs text-muted-foreground mt-2">%71.8 memnuniyetsiz (177 kişiden 127'si)</div>
                </div>
                <div className="bg-card p-4 rounded-lg border-l-4 border-l-destructive">
                  <div className="font-semibold text-foreground mb-2">Yemekhane Hizmeti</div>
                  <ScoreDisplay score={1.94} maxScore={4} label="Belediye Ort: 2.29" />
                </div>
              </div>

              <h4 className="font-semibold text-foreground mb-3">Sözel Bulgular (Kök Nedenler):</h4>
              
              <div className="bg-warning/10 p-4 rounded-lg mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="w-5 h-5 text-warning" />
                  <span className="font-semibold text-foreground">456 yorumun 102'si (%22.3) bu tek müdürlükten geldi</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-card p-4 rounded-lg border-l-4 border-l-destructive">
                  <div className="font-semibold text-foreground mb-2">1. Fiziksel Koşullar (50+ yorum)</div>
                  <div className="text-sm text-muted-foreground">"500 küsür insana 3 tuvalet yetersiz", "Tuvalet, banyo, soyunma dolapları ve odası yetersiz", "Çay ocağı yok. Tuvalet, soyunma odası yok"</div>
                </div>
                <div className="bg-card p-4 rounded-lg border-l-4 border-l-destructive">
                  <div className="font-semibold text-foreground mb-2">2. Yönetimsel Sorunlar (30+ yorum)</div>
                  <div className="text-sm text-muted-foreground">"Psikolojik baskı", "aşağılama", "köle gibi görülme" ve sürekli "tutanakla tehdit edilme"</div>
                </div>
                <div className="bg-card p-4 rounded-lg border-l-4 border-l-destructive">
                  <div className="font-semibold text-foreground mb-2">3. Finansal Mağduriyet (10+ yorum)</div>
                  <div className="text-sm text-muted-foreground">Şoförler kaza sonrası "araç değer kaybını" ceplerinden ödemek zorunda kalıyor</div>
                </div>
              </div>
            </div>

            <div className="bg-warning/5 border-l-4 border-l-warning p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
                <Shield className="w-6 h-6 text-warning" />
                2. SPESİFİK PROFİL: ZABITA MÜDÜRLÜĞÜ (Kod 130)
              </h3>
              
              <p className="text-muted-foreground leading-relaxed mb-4">
                Zabıta, sorunlarını en şeffaf bildiren müdürlüktür. Sayısal ve sözel veriler tam bir uyum içindedir. Sorun "paradoks" değil, "bariz
                tükenmişliktir".
              </p>

              <h4 className="font-semibold text-foreground mb-3">Katılım ve Memnuniyet:</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-card p-4 rounded-lg">
                  <div className="text-sm text-muted-foreground mb-1">Katılım</div>
                  <div className="text-2xl font-bold text-primary">%70.4</div>
                  <div className="text-xs text-muted-foreground">135 personelden 95 geçerli katılım - Yüksek</div>
                </div>
                <div className="bg-card p-4 rounded-lg">
                  <div className="text-sm text-muted-foreground mb-1">Genel Memnuniyet</div>
                  <div className="text-2xl font-bold text-warning">3.32 / 4.00</div>
                  <div className="text-xs text-muted-foreground">Belediye ortalaması: 3.63</div>
                </div>
              </div>

              <h4 className="font-semibold text-foreground mb-3">Sayısal Sorun Alanı (İş Yükü):</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-card p-4 rounded-lg border-l-4 border-l-warning">
                  <div className="font-semibold text-foreground mb-2">"İş Yükü Teması" Puanı</div>
                  <ScoreDisplay score={1.94} maxScore={4} label="Belediye Ort: 2.23" />
                </div>
                <div className="bg-card p-4 rounded-lg border-l-4 border-l-warning">
                  <div className="text-3xl font-bold text-warning">%78.9</div>
                  <div className="text-sm text-muted-foreground">95 katılımcının 75'i olumsuz değerlendirdi</div>
                </div>
              </div>

              <h4 className="font-semibold text-foreground mb-3">Sözel Bulgular (Kök Nedenler):</h4>
              
              <p className="text-muted-foreground leading-relaxed mb-4">
                Belediye genelinde en çok yorum yapan ikinci müdürlüktür (62 yorum). Bu yorumlar, 1.94'lük düşük puanın nedenlerini net bir
                şekilde açıklamaktadır:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-lg border-l-4 border-l-warning">
                  <div className="font-semibold text-foreground mb-2">1. İş Yükü Düzenlemesi (32 yorum)</div>
                  <div className="text-sm text-muted-foreground">"Haftalık 48 saatlik çalışma süresi" ve "6 günde 1 nöbet sistemi"</div>
                </div>
                <div className="bg-card p-4 rounded-lg border-l-4 border-l-warning">
                  <div className="font-semibold text-foreground mb-2">2. Hak Ediş Sorunları (30+ yorum)</div>
                  <div className="text-sm text-muted-foreground">"Spor salonu ücretli" (30+ yorum) ve "hafta sonları izinden sayılıyor" (20+ yorum)</div>
                </div>
              </div>
            </div>
          </ContentSection>
        </div>

        {/* BÖLÜM 6: PSİKOLOJİK SAĞLIK TARAMASI */}
        <div className="mb-12">
          <SectionTitle
            number="6"
            title="PSİKOLOJİK SAĞLIK TARAMASI"
          />
          
          <ContentSection>
            <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary" />
              1. Metodoloji ve Ölçek
            </h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Bu bölümde, personelin psikolojik esenlik düzeyini ölçmek amacıyla 4 soruluk bir tarama seti kullanılmıştır. Bu set, klinik tarama
              araçları olan PHQ-2 (depresif duygu durumu ve anhedoni) ve GAD-2 (genel kaygı bozukluğu) ölçeklerinin bir adaptasyonudur.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-card p-4 rounded-lg border-l-4 border-l-primary">
                <div className="font-semibold text-foreground mb-2">Sorular 46 ve 47</div>
                <div className="text-sm text-muted-foreground">Son iki haftadaki "çökkün/umutsuz hissetme" ve "keyif alamama"</div>
              </div>
              <div className="bg-card p-4 rounded-lg border-l-4 border-l-primary">
                <div className="font-semibold text-foreground mb-2">Sorular 48 ve 49</div>
                <div className="text-sm text-muted-foreground">Son iki haftadaki "gergin/kaygılı hissetme" ve "endişeleri kontrol edememe"</div>
              </div>
            </div>

            <div className="bg-primary/5 p-4 rounded-lg border-l-4 border-l-primary mb-6">
              <p className="text-foreground leading-relaxed text-sm">
                Bu analiz, bir "tanı" koymayı değil, hangi birimlerin psikolojik risk altında olduğunu ve iş faktörleriyle ilişkisini tespit etmeyi
                amaçlar. (Puanlama 1=İyi/Düşük Risk, 4=Kötü/Yüksek Risk şeklindedir).
              </p>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-foreground">2. Sayısal Teşhis (Belediye Geneli):</h3>
            
            <div className="bg-primary/10 p-6 rounded-lg text-center mb-6">
              <div className="text-sm text-muted-foreground mb-2">Psikolojik Sağlık Taraması Ortalaması</div>
              <div className="text-4xl font-bold text-primary mb-2">2.09 <span className="text-2xl text-muted-foreground">/ 4.00</span></div>
              <div className="text-sm text-primary font-medium">Orta-Düşük Risk (2.50 çizgisinin altında)</div>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
              <Activity className="w-5 h-5 text-destructive" />
              3. Sentez (İş Yükü ve Psikolojik Sağlık Korelasyonu)
            </h3>
            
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
            
            <div className="bg-warning/5 p-4 rounded-lg border-l-4 border-l-warning">
              <p className="text-foreground leading-relaxed">
                Bu bulgu, sorunun sadece "iş fazlalığı" olmadığını göstermektedir. Özellikle İmar, Fen İşleri ve Veteriner İşleri gibi
                müdürlüklerin puanları, işin doğası gereği yaşanan "duygusal zorlanma ve zor vatandaşlarla iletişim" boyutunun, psikolojik sağlık
                üzerinde doğrudan bir etkiye sahip olduğunu ortaya koymaktadır.
              </p>
            </div>
          </ContentSection>
        </div>

        {/* BÖLÜM 7: KURUMSAL SAĞLIK GÖSTERGESİ (SİGARA KULLANIMI) */}
        <div className="mb-12">
          <SectionTitle
            number="7"
            title="KURUMSAL SAĞLIK GÖSTERGESİ (SİGARA KULLANIMI)"
          />
          
          <ContentSection>
            <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
              <Cigarette className="w-5 h-5 text-destructive" />
              1. Sayısal Teşhis (Belediye Geneli):
            </h3>
            
            <div className="bg-destructive/10 border-l-4 border-l-destructive p-8 rounded-lg mb-6 text-center">
              <div className="text-5xl font-bold text-destructive mb-2">572 Kişi</div>
              <div className="text-3xl font-bold text-destructive mb-3">%45.7</div>
              <div className="text-sm text-muted-foreground">1251 geçerli katılımcının sigara kullandığını belirtti</div>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-foreground">2. Müdürlük Vurgusu (İş Yükü ve Stres Korelasyonu)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Sigara kullanım oranının en yüksek olduğu müdürlükler incelendiğinde, bu müdürlüklerin "BÖLÜM 3"te "en yüksek iş yüküne" ve
              "BÖLÜM 6"da "en yüksek strese" sahip olarak belirlediğimiz müdürlükler ile örtüştüğü görülmektedir:
            </p>

            <DataTable columns={smokingTableColumns} data={smokingTableData} />

            <p className="text-muted-foreground text-sm mt-4 italic mb-6">
              (Not: Tablo, sigara kullanım oranına göre en yüksekten düşüğe doğru sıralanmıştır.)
            </p>

            <h3 className="text-lg font-semibold mb-4 text-foreground">3. Değerlendirme</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Bu tablo, yüksek sigara kullanım oranlarının (%45.7) belediye genelinde bir sağlık sorunu olduğunu göstermektedir.
            </p>

            <div className="bg-destructive/5 p-4 rounded-lg border-l-4 border-l-destructive">
              <p className="text-foreground leading-relaxed">
                Daha da önemlisi, Fen İşleri (106), Veteriner İşleri (127) ve Temizlik İşleri (126) gibi birimlerde görülen <strong>"Yüksek Stres +
                Yüksek İş Yükü + Yüksek Sigara Kullanımı"</strong> ilişkisi, bu birimlerde tütün kullanımının, iş kaynaklı psikolojik zorluklarla başa çıkma
                mekanizması olabileceğini güçlü bir şekilde göstermektedir.
              </p>
            </div>
          </ContentSection>
        </div>

        {/* BÖLÜM 8: KURUMSAL İLETİŞİM GÖSTERGESİ (SOSYAL MEDYA TAKİBİ) */}
        <div className="mb-12 avoid-break-inside force-page-break">
          <SectionTitle
            number="8"
            title="KURUMSAL İLETİŞİM GÖSTERGESİ (SOSYAL MEDYA TAKİBİ)"
          />
          
          <ContentSection>
            <div className="flex items-center gap-2 mb-6">
              <Share2 className="w-6 h-6 text-primary" />
              <p className="text-muted-foreground leading-relaxed">
                Bu analiz, personelin kurumsal iletişim kanallarıyla ne kadar entegre olduğunu veya "eksikliği görmek" amacıyla "ne kadar
                kopuk" olduğunu göstermektedir.
              </p>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-foreground">1. Sayısal Teşhis (Belediye Geneli):</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              1251 geçerli katılımcının:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-warning/10 border-l-4 border-l-warning p-6 rounded-lg">
                <div className="text-4xl font-bold text-warning mb-2">%16.4</div>
                <div className="text-2xl font-bold text-warning mb-3">205 Kişi</div>
                <div className="text-sm text-muted-foreground">Hiçbir "Belediye" hesabını takip etmiyor</div>
                <div className="text-xs text-muted-foreground mt-2">(Instagram, Twitter/X, Facebook, Nextsosyal)</div>
              </div>
              <div className="bg-warning/10 border-l-4 border-l-warning p-6 rounded-lg">
                <div className="text-4xl font-bold text-warning mb-2">%18.3</div>
                <div className="text-2xl font-bold text-warning mb-3">229 Kişi</div>
                <div className="text-sm text-muted-foreground">Hiçbir "Başkan" hesabını takip etmiyor</div>
                <div className="text-xs text-muted-foreground mt-2">(Instagram, Twitter/X, Facebook, Nextsosyal)</div>
              </div>
            </div>

            <div className="bg-warning/10 border-l-4 border-l-warning p-6 rounded-lg mb-6 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <AlertTriangle className="w-6 h-6 text-warning" />
                <div className="font-semibold text-foreground text-lg">Kritik Bulgu</div>
              </div>
              <p className="text-foreground leading-relaxed">
                Yaklaşık her 5 çalışandan 1'i ana iletişim kanallarının tamamen dışında
              </p>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-foreground">2. Müdürlük Bazlı Takip Oranları (% Takip Etme)</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              Bu kopukluk, belediye geneline eşit yayılmamıştır. Aşağıdaki tablo, müdürlüklerin "Belediye" ve "Başkan" hesaplarını takip etme
              oranlarını en düşükten en yükseğe göstermektedir:
            </p>

            <DataTable columns={socialMediaTableColumns} data={socialMediaTableData} />

            <h3 className="text-lg font-semibold mb-4 mt-6 text-foreground">3. Sentez ve Değerlendirme</h3>
            
            <div className="bg-destructive/5 p-4 rounded-lg border-l-4 border-l-destructive mb-4">
              <p className="text-foreground leading-relaxed mb-3">
                İletişim kopukluğunun en yüksek olduğu iki birimin (Temizlik İşleri ve Fen İşleri) olması tesadüfi değildir. Bu iki müdürlük, aynı
                zamanda "BÖLÜM 3"te en yüksek iş yüküne ve "BÖLÜM 6"da en yüksek psikolojik strese sahip olarak tespit edilen
                müdürlüklerdir.
              </p>
              <p className="text-foreground leading-relaxed">
                Bu durum, en fazla operasyonel zorluk yaşayan bu iki "Ana Bina Dışı" saha biriminin, aynı zamanda kurumsal bütünlükten ve
                ana iletişim kanalından en uzak gruplar olduğunu göstermektedir.
              </p>
            </div>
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
