import ReportHeader from "@/components/ReportHeader";
import KeyMetricsCard from "@/components/KeyMetricsCard";
import SectionTitle from "@/components/SectionTitle";
import ContentSection from "@/components/ContentSection";
import ScoreDisplay from "@/components/ScoreDisplay";
import DataTable from "@/components/DataTable";
import ProgressBar from "@/components/ProgressBar";
import StatCard from "@/components/StatCard";
import { Users, TrendingUp, FileText, CheckCircle2, AlertTriangle, Building2, Heart, Share2, Instagram, Facebook, Clock } from "lucide-react";

export default function Report() {
  const workloadTableColumns = [
    { header: "Müdürlük Adı", key: "mudurلuk", align: "left" as const },
    { header: "İş Yükü Puanı (Ort: 2.23)", key: "puan", align: "center" as const },
    { header: "İş Yükünü Olumsuz Değerlendiren (Oran)", key: "oran", align: "center" as const },
  ];

  const workloadTableData = [
    { mudurلuk: "İmar ve Şehircilik", puan: "1.66", oran: "37 / 42 (%88.1)", _highlight: "danger" as const },
    { mudurلuk: "Veteriner İşleri", puan: "1.71", oran: "21 / 24 (%87.5)", _highlight: "danger" as const },
    { mudurلuk: "Fen İşleri", puan: "1.79", oran: "45 / 59 (%76.3)", _highlight: "danger" as const },
    { mudurلuk: "Zabıta", puan: "1.94", oran: "75 / 95 (%78.9)", _highlight: "danger" as const },
  ];

  const socialMediaTableColumns = [
    { header: "Müdürlük Adı", key: "mudurلuk", align: "left" as const },
    { header: "Belediye Takip %", key: "belediye", align: "center" as const },
    { header: "Başkan Takip %", key: "baskan", align: "center" as const },
  ];

  const socialMediaTableData = [
    { mudurلuk: "Temizlik İşleri", belediye: "68.7%", baskan: "66.9%", _highlight: "danger" as const },
    { mudurلuk: "Fen İşleri", belediye: "76.3%", baskan: "57.6%", _highlight: "danger" as const },
    { mudurلuk: "İşletme ve İştirakler", belediye: "75.0%", baskan: "75.0%", _highlight: "warning" as const },
    { mudurلuk: "Kültür İşleri", belediye: "75.6%", baskan: "73.2%", _highlight: "warning" as const },
    { mudurلuk: "İmar ve Şehircilik", belediye: "76.2%", baskan: "73.8%", _highlight: "warning" as const },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <ReportHeader />

        {/* Introduction */}
        <ContentSection className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-foreground">Giriş ve Genel Çerçeve</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Bu rapor, Arnavutköy Belediyesi'nin en değerli varlığı olan çalışanlarının görüş, beklenti ve deneyimlerini anlamak üzere gerçekleştirilen kapsamlı "Çalışan Memnuniyeti ve İyi Oluş Anketi"nin temel bulgularını ve stratejik önerilerini sunmaktadır. Bu çalışma, belediyemizin Arnavutköy'e daha etkin ve kaliteli hizmet sunma vizyonunun bir parçası olarak, çalışanlarımızın sesini duymaya yönelik atılmış stratejik bir adımdır.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Basit bir memnuniyet ölçümünün ötesinde, bilimsel yöntemlerle kurumun tüm dinamiklerini anlamaya yönelik derinlemesine bir teşhis çalışması olarak tasarlanmıştır.
          </p>
          
          <h3 className="text-lg font-semibold mb-3 text-foreground">Raporun Ana Başlıkları:</h3>
          <ul className="space-y-2 mb-4">
            {[
              "Anketin Bilimsel Metodolojisi ve Kapsamı",
              "Genel Bakış: Kurumsal Bağlılık ve Güçlü Yönlerimiz",
              "Öncelikli Gelişim Alanları",
              "Kritik Müdürlüklerin Detaylı Profili",
              "Çalışan İyi Oluşu: Ruh Sağlığı Taraması Sonuçları",
              "Kurumsal İletişim (Sosyal Medya Hesapları)"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </ContentSection>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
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
            subtitle="Güçlü seviye"
            icon={FileText}
            color="success"
          />
        </div>

        {/* Section 1: Methodology */}
        <div className="mb-12">
          <SectionTitle
            number="1"
            title="Metodoloji, Kapsam ve Veri Güvenirliği"
            subtitle="Anketin bilimsel temeli ve güvenilirliği"
          />
          <ContentSection>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Bu bölüm, sunulan verilerin güvenirliğini ve analizlerin bilimsel temelini ortaya koyarak raporun kredibilitesini tesis etmektedir. Bulguların sağlam bir zemin üzerine inşa edildiğini göstermek amacıyla, anketin metodolojik altyapısı şeffaf bir şekilde paylaşılmıştır.
            </p>
            
            <div className="space-y-6">
              <div className="border-l-4 border-l-primary pl-4 py-2">
                <h4 className="font-semibold text-foreground mb-2">Kapsam ve Katılım</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Anket, İnsan Kaynakları Müdürlüğü koordinasyonunda belediyemizin <strong>2125 personeline</strong> ulaştırılmıştır. Katılımı teşvik etmek amacıyla müdürlükler bizzat ziyaret edilerek anketin amacı ve önemi anlatılmıştır. Bu çabalar sonucunda <strong>1470 personelin katılımı</strong> sağlanmış ve <strong>%68.7'lik yüksek bir katılım oranına</strong> ulaşılmıştır.
                </p>
              </div>

              <div className="border-l-4 border-l-primary pl-4 py-2">
                <h4 className="font-semibold text-foreground mb-2">Veri Kaynakları</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Analizlerimiz, 1470 çalışandan toplanan sayısal verilere ek olarak, bu katılımcılardan <strong>456'sının yazdığı binlerce cümlelik açık uçlu yorumların</strong> entegre analizine dayanmaktadır. Rapor boyunca "NE olduğunu" gösteren sayısal puanlar ile bu durumun "NEDEN olduğunu" açıklayan sözel yorumlar birleştirilerek bütüncül bir anlayış sunulmuştur.
                </p>
              </div>

              <div className="border-l-4 border-l-primary pl-4 py-2">
                <h4 className="font-semibold text-foreground mb-2">Anketin Yapısı</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Anket, <strong>45 soru</strong> ile kurumsal aidiyet, amirlerle ilişkiler, rol netliği, ekip çalışması ve çalışma koşulları gibi temel kurumsal dinamikleri derinlemesine ölçmektedir. Bu temel yapıya ek olarak, çalışanlarımızın bütünsel sağlığını anlamak amacıyla 4 soruluk bir Psikolojik Sağlık Taraması, bir Kurumsal Sağlık Göstergesi (Sigara Kullanımı) ve bir Kurumsal İletişim Göstergesi (Sosyal Medya Takibi) de anket kapsamına dahil edilmiştir.
                </p>
              </div>

              <div className="border-l-4 border-l-primary pl-4 py-2">
                <h4 className="font-semibold text-foreground mb-2">Veri Güvenirliği ve Kalite Kontrolü</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Sunulan analizlerin istatistiksel güvenirliğini en üst düzeye çıkarmak için titiz bir kalite kontrol süreci uygulanmıştır. Anket içine gizlenmiş iki adet dikkat kontrol sorusu sayesinde, rastgele veya özensiz işaretleme yapan katılımcılar tespit edilmiştir. Bu kontrollere ve diğer iç tutarlılık kriterlerine uymayan <strong>219 anket analiz dışı bırakılarak</strong> veri kalitesi güvence altına alınmıştır.
                </p>
              </div>
            </div>
          </ContentSection>
        </div>

        {/* Section 2: Strengths */}
        <div className="mb-12">
          <SectionTitle
            number="2"
            title="Genel Bakış: Kurumsal Bağlılık ve Güçlü Yönlerimiz"
            subtitle="Organizasyonun en güçlü tarafları"
          />
          <ContentSection className="mb-6">
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Analizimize, organizasyonumuzun en büyük sermayesi olan ve tüm iyileştirme çabalarımızın üzerine inşa edileceği güçlü yönlerimizi teşhis ederek başlıyoruz. Bu bölüm, belediyemizin en temel ve en olumlu yönlerini ortaya koyarak mevcut kurum kültürümüzün gücünü ve çalışanlarımızın motivasyon kaynaklarını sergilemektedir.
            </p>

            <div className="bg-success/10 border-l-4 border-l-success p-6 rounded-lg mb-6">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-6 h-6 text-success" />
                <h3 className="text-lg font-semibold text-foreground">Genel Memnuniyet (Ana Gösterge)</h3>
              </div>
              <div className="flex items-center justify-center py-4">
                <ScoreDisplay score={3.63} maxScore={4.00} label="Kurumumuzda çalışmaya yönelik genel memnuniyet" size="lg" />
              </div>
              <p className="text-muted-foreground mt-4 text-center">
                Puanlama Sistemi: 1: Kesinlikle Katılmıyorum, 4: Kesinlikle Katılıyorum<br />
                (2.50 puanın üzeri olumlu olarak değerlendirilmektedir)
              </p>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-foreground">Kurumsal Aidiyet ve Anlam Duygusu (En Güçlü Alanlar)</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Anketin en çarpıcı bulgusu, personelin kuruma olan yüksek bağlılığı ve yaptığı işi anlamlı bulma düzeyidir. Bu durum, güçlü bir kurum kültürünün ve kamu hizmeti bilincinin en net işaretidir:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-success/5 border border-success/20 p-5 rounded-lg">
                <ScoreDisplay score={3.77} maxScore={4.00} label="İşim aracılığıyla topluma/kamuya hizmet etmekten gurur duyuyorum" size="md" />
                <ProgressBar value={93.7} max={100} label="Olumlu Yanıt Oranı" color="success" className="mt-4" />
                <p className="text-xs text-muted-foreground mt-2 text-center">1251 kişiden 1173'ü olumlu yanıt verdi</p>
              </div>
              <div className="bg-success/5 border border-success/20 p-5 rounded-lg">
                <ScoreDisplay score={3.73} maxScore={4.00} label="Yaptığım işin toplum için anlamlı ve faydalı olduğunu düşünüyorum" size="md" />
              </div>
              <div className="bg-success/5 border border-success/20 p-5 rounded-lg">
                <ScoreDisplay score={3.69} maxScore={4.00} label="Yaptığım işi anlamlı buluyorum" size="md" />
              </div>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-foreground mt-8">Ekip Çalışması ve Yatay İlişkiler (Güçlü Alan)</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Kurumsal bağlılığın yanı sıra, personelin kendi çalışma arkadaşlarıyla olan ilişkilerinin de son derece olumlu olduğu görülmektedir:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-primary/5 border border-primary/20 p-5 rounded-lg">
                <ScoreDisplay score={3.69} maxScore={4.00} label="İş arkadaşlarımla uyum içinde çalışırım" size="md" />
              </div>
              <div className="bg-primary/5 border border-primary/20 p-5 rounded-lg">
                <ScoreDisplay score={3.56} maxScore={4.00} label="İş arkadaşlarımın teknik/sosyal desteği işimi kolaylaştırır" size="md" />
              </div>
              <div className="bg-primary/5 border border-primary/20 p-5 rounded-lg">
                <ScoreDisplay score={3.53} maxScore={4.00} label="Ekibimizde dayanışma güçlüdür" size="md" />
              </div>
            </div>
          </ContentSection>
        </div>

        {/* Section 3: Priority Development Areas */}
        <div className="mb-12">
          <SectionTitle
            number="3"
            title="Öncelikli Gelişim Alanları"
            subtitle="Çalışan memnuniyetini artırmak için odaklanılması gereken kritik alanlar"
          />
          <ContentSection className="mb-6">
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Bu sağlam zemin üzerinde, şimdi veriye dayalı olarak tespit ettiğimiz ve çalışan memnuniyetini en çok etkileyen dört kritik gelişim alanına odaklanacağız. Bunları bir eksiklik olarak değil, gelişim alanı olarak görüyoruz. Bu alanlardaki iyileştirmeler, mevcut güçlü kurumsal bağın pekiştirilmesi için kritik öneme sahiptir.
            </p>

            {/* 3.1 Cafeteria */}
            <div className="bg-danger/5 border-l-4 border-l-danger p-6 rounded-lg mb-8">
              <div className="flex items-start gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-danger shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">3.1. Öncelikli Alan 1: Yemekhane Hizmetleri</h3>
                  <div className="flex items-center gap-4 mb-4">
                    <ScoreDisplay score={2.29} maxScore={4.00} label="Yemekhane/yemek hizmeti kalitesinden memnunum" size="md" />
                    <div className="flex-1">
                      <ProgressBar value={56.3} max={100} label="Memnuniyetsizlik Oranı" color="danger" />
                      <p className="text-sm text-muted-foreground mt-2">634 çalışan (toplam 1127'den)</p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground mb-4 leading-relaxed">
                Bu düşük ortalamanın arkasında, her 10 çalışandan yaklaşık 6'sının bu hizmetten memnun olmadığını belirtmesi yatmaktadır. Memnuniyetsizliğin nedenlerini derinlemesine anlamak için <strong>456 adet sözel yorum</strong> analiz edilmiştir. Yorumlar, sorunun 5 ana temadan kaynaklandığını göstermektedir:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <StatCard
                  title="Fiyat Farklılığı"
                  value="145"
                  description="Şirket personeli ve memur çalışanlar arasındaki fiyatlandırma farkı"
                  badge={{ text: "En Sık", variant: "destructive" }}
                />
                <StatCard
                  title="Kalite ve Lezzet"
                  value="73"
                  description="Yemeğin kalitesi, lezzeti, sıcaklığı ve porsiyon büyüklüğü"
                  badge={{ text: "Yorum", variant: "secondary" }}
                />
                <StatCard
                  title="Hijyen"
                  value="25"
                  description="Tepsi, çatal ve kaşıkların temizliği"
                  badge={{ text: "Yorum", variant: "secondary" }}
                />
                <StatCard
                  title="Alternatif Alan Talebi"
                  value="14"
                  description="Dışarıdan yemek getirenlere özel alan / kantin talebi"
                  badge={{ text: "Yorum", variant: "secondary" }}
                />
              </div>
            </div>

            {/* 3.2 Transportation */}
            <div className="bg-warning/5 border-l-4 border-l-warning p-6 rounded-lg mb-8">
              <div className="flex items-start gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-warning shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">3.2. Öncelikli Alan 2: Servis (Ulaşım) Hizmetleri</h3>
                  <div className="flex items-center gap-4 mb-4">
                    <ScoreDisplay score={2.71} maxScore={4.00} label="Servis (ulaşım) hizmeti kalitesi yeterlidir" size="md" />
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-2">Keskin bir kutuplaşma:</p>
                      <ProgressBar value={62.4} max={100} label="Memnun: 697 kişi" color="success" className="mb-2" />
                      <ProgressBar value={37.6} max={100} label="Memnun Değil: 420 kişi" color="danger" />
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground mb-4 leading-relaxed">
                Ulaşım hizmetleri, personelin güne başlarken ve günü bitirirken kurumla kurduğu ilk ve son temas noktasıdır; bu alandaki adalet algısı ve hizmet kalitesi, genel bağlılığı doğrudan etkiler.
              </p>

              <div className="bg-warning/10 p-4 rounded-lg">
                <p className="text-foreground font-medium mb-2">Sözel Analiz Bulgusu:</p>
                <p className="text-muted-foreground">
                  <strong>101 spesifik yorum</strong> incelenmiştir. Bu yorumların ezici çoğunluğu, memnuniyetsizliğin kaynağının <strong>"ilçe dışı servislerin kaldırılması"</strong> kararı olduğunu göstermektedir. Memnuniyet farkı, ilçe içi ve ilçe dışı servis kullanıcıları arasında belirginleşmektedir.
                </p>
              </div>
            </div>

            {/* 3.3 Workload */}
            <div className="bg-danger/5 border-l-4 border-l-danger p-6 rounded-lg mb-8">
              <div className="flex items-start gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-danger shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">3.3. Öncelikli Alan 3: Operasyonel Zorluklar (İş Yükü)</h3>
                  <div className="flex items-center gap-4 mb-4">
                    <ScoreDisplay score={2.23} maxScore={4.00} label="İş Yükü Teması Genel Ortalaması" size="md" />
                    <div className="flex-1">
                      <ProgressBar value={57.5} max={100} label="İş Yükünü Olumsuz Değerlendirenler" color="danger" />
                      <p className="text-sm text-muted-foreground mt-2">719 kişi / 1251 katılımcıdan</p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground mb-4 leading-relaxed">
                İş yükü temasını (duygusal zorlanma, görev fazlalığı, talep yoğunluğu, zaman sıkışıklığı) ölçen soruların genel ortalaması düşük seviyededir. Bazı müdürlüklerde operasyonel tükenmişlik bariz bir sorun haline gelmiştir.
              </p>

              <h4 className="font-semibold text-foreground mb-3">Kırmızı Alarm Veren Müdürlükler:</h4>
              <DataTable columns={workloadTableColumns} data={workloadTableData} />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-card p-4 rounded-lg border border-danger/20">
                  <h5 className="font-semibold text-foreground mb-2">Zabıta</h5>
                  <p className="text-sm text-muted-foreground">Yorumların yarısından fazlası: "çalışma saati", "40/48 saat" ve "nöbet" düzenlemeleri</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-danger/20">
                  <h5 className="font-semibold text-foreground mb-2">İmar ve Şehircilik</h5>
                  <p className="text-sm text-muted-foreground">"İş yoğunluğu", "stres", "vatandaş talepleri" ve "personel eksikliği"</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-danger/20">
                  <h5 className="font-semibold text-foreground mb-2">Fen İşleri</h5>
                  <p className="text-sm text-muted-foreground">"Saha araçlarının eski, konforsuz veya yetersiz" olması</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-danger/20">
                  <h5 className="font-semibold text-foreground mb-2">Veteriner İşleri</h5>
                  <p className="text-sm text-muted-foreground">"Personel eksikliği", "ağır iş yükü" ve "barınaktaki su sıkıntısı"</p>
                </div>
              </div>
            </div>

            {/* 3.4 Physical Conditions */}
            <div className="bg-warning/5 border-l-4 border-l-warning p-6 rounded-lg">
              <div className="flex items-start gap-3 mb-4">
                <Building2 className="w-6 h-6 text-warning shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">3.4. Öncelikli Alan 4: Fiziksel Koşullar (Ortak Alanlar)</h3>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex-1">
                      <ProgressBar value={36.4} max={100} label="Ortak alanları yetersiz bulanlar" color="warning" />
                      <p className="text-sm text-muted-foreground mt-2">453 kişi / 1251 katılımcıdan</p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground mb-4 leading-relaxed">
                Ana Bina'daki şikayetler üç ana başlıkta toplanmaktadır:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatCard
                  title="Dinlenme Alanı ve Çay Ocağı"
                  value="43"
                  description="Yetersizlik şikayeti"
                  badge={{ text: "En Sık", variant: "destructive" }}
                />
                <StatCard
                  title="Tuvalet Hijyeni ve Sayısı"
                  value="Orta"
                  description="İkinci sıklıkta şikayet"
                />
                <StatCard
                  title="Otopark Yetersizliği"
                  value="Üçüncü"
                  description="Alan ihtiyacı"
                />
              </div>
            </div>
          </ContentSection>
        </div>

        {/* Section 5: Well-being */}
        <div className="mb-12">
          <SectionTitle
            number="5"
            title="Çalışan İyi Oluşu: Bütünsel Bir Yaklaşım"
            subtitle="Psikolojik esenlik ve sağlık davranışları analizi"
          />
          <ContentSection className="mb-6">
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Operasyonel ve fiziksel koşulların ötesine geçerek, şimdi organizasyonumuzun bütünsel sağlığına odaklanıyoruz. Bu bölüm, çalışanlarımızın psikolojik esenliğini ve sağlık davranışlarını analiz ederek, sürdürülebilir bir performans için gereken destek mekanizmalarını ortaya koymaktadır.
            </p>

            {/* 5.1 Mental Health */}
            <div className="bg-warning/5 border-l-4 border-l-warning p-6 rounded-lg mb-8">
              <div className="flex items-start gap-3 mb-4">
                <Heart className="w-6 h-6 text-warning shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">5.1. Ruhsal Sağlık Taraması</h3>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-3">Metodoloji ve Ölçek</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      Personelin psikolojik esenlik düzeyini ölçmek için, klinik tarama araçları olan <strong>PHQ-2 (depresif duygu durumu)</strong> ve <strong>GAD-2 (genel kaygı bozukluğu)</strong> ölçeklerinden uyarlanan 4 soruluk bir tarama seti kullanılmıştır. Bu analizin amacı bir "tanı" koymak değil, hangi birimlerin psikolojik risk altında olduğunu ve bu riskin iş faktörleriyle ilişkisini tespit etmektir.
                    </p>
                  </div>

                  <div className="bg-warning/10 p-5 rounded-lg mb-6">
                    <h4 className="font-semibold text-foreground mb-3">Sayısal Teşhis (Belediye Geneli)</h4>
                    <div className="flex items-center gap-6 flex-wrap">
                      <ScoreDisplay score={2.09} maxScore={4.00} label="Psikolojik Sağlık Taraması Ortalaması" size="lg" />
                      <div className="flex-1 min-w-[250px]">
                        <p className="text-sm text-muted-foreground mb-2">
                          Puanlama: <strong>1=İyi/Düşük Risk</strong>, <strong>4=Kötü/Yüksek Risk</strong>
                        </p>
                        <p className="text-foreground font-medium">
                          Bu puan, "orta-düşük" bir genel risk seviyesine işaret etmektedir.
                        </p>
                      </div>
                    </div>
                  </div>

                  <h4 className="font-semibold text-foreground mb-3">Sentez (İş Yükü ve Psikolojik Sağlık Korelasyonu)</h4>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    Analizler, personelin psikolojik sağlığını etkileyen en güçlü ilişkinin <strong>"İş Yükü Teması"</strong> ile olduğunu göstermektedir. Bu tema, sadece iş fazlalığını değil, aynı zamanda "duygusal zorlanma" ve "zor vatandaşlarla iletişim" gibi kritik faktörleri de içermektedir. Aşağıdaki tablo, en yüksek psikolojik risk altındaki müdürlüklerin, aynı zamanda en yüksek iş yüküne maruz kalan müdürlükler olduğunu kanıtlamaktadır:
                  </p>

                  <div className="overflow-x-auto rounded-lg border border-border">
                    <table className="w-full" data-testid="table-mental-health">
                      <thead className="bg-muted">
                        <tr>
                          <th className="px-4 py-3 text-sm font-semibold text-foreground text-left">Müdürlük Adı</th>
                          <th className="px-4 py-3 text-sm font-semibold text-foreground text-center">Ruh Sağlığı (Stres) Puanı<br/>(Ort: 2.09)</th>
                          <th className="px-4 py-3 text-sm font-semibold text-foreground text-center">İş Yükü Teması Puanı<br/>(Ters Kodlu Ort: 2.23)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        <tr className="bg-danger/10 hover-elevate">
                          <td className="px-4 py-3 text-sm font-medium">Fen İşleri</td>
                          <td className="px-4 py-3 text-sm text-center">
                            <span className="font-bold text-danger">2.53</span>
                            <span className="text-xs text-muted-foreground block">(En Yüksek Risk)</span>
                          </td>
                          <td className="px-4 py-3 text-sm text-center">
                            <span className="font-bold text-danger">1.79</span>
                            <span className="text-xs text-muted-foreground block">(En Yüksek Yük)</span>
                          </td>
                        </tr>
                        <tr className="bg-danger/10 hover-elevate">
                          <td className="px-4 py-3 text-sm font-medium">Veteriner İşleri</td>
                          <td className="px-4 py-3 text-sm text-center">
                            <span className="font-bold text-danger">2.33</span>
                            <span className="text-xs text-muted-foreground block">(Yüksek Risk)</span>
                          </td>
                          <td className="px-4 py-3 text-sm text-center">
                            <span className="font-bold text-danger">1.71</span>
                            <span className="text-xs text-muted-foreground block">(En Yüksek Yük)</span>
                          </td>
                        </tr>
                        <tr className="bg-danger/10 hover-elevate">
                          <td className="px-4 py-3 text-sm font-medium">İmar ve Şehircilik</td>
                          <td className="px-4 py-3 text-sm text-center">
                            <span className="font-bold text-danger">2.33</span>
                            <span className="text-xs text-muted-foreground block">(Yüksek Risk)</span>
                          </td>
                          <td className="px-4 py-3 text-sm text-center">
                            <span className="font-bold text-danger">1.66</span>
                            <span className="text-xs text-muted-foreground block">(En Yüksek Yük)</span>
                          </td>
                        </tr>
                        <tr className="bg-warning/10 hover-elevate">
                          <td className="px-4 py-3 text-sm font-medium">Temizlik İşleri</td>
                          <td className="px-4 py-3 text-sm text-center">
                            <span className="font-bold text-warning">2.26</span>
                            <span className="text-xs text-muted-foreground block">(Yüksek Risk)</span>
                          </td>
                          <td className="px-4 py-3 text-sm text-center">
                            <span className="text-sm text-muted-foreground">Yüksek Yük</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* 5.2 Smoking */}
            <div className="bg-danger/5 border-l-4 border-l-danger p-6 rounded-lg">
              <div className="flex items-start gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-danger shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">5.2. Kurumsal Sağlık Göstergesi: Sigara Kullanımı</h3>
                  
                  <div className="bg-danger/10 p-5 rounded-lg mb-6">
                    <h4 className="font-semibold text-foreground mb-3">Sayısal Teşhis (Belediye Geneli)</h4>
                    <div className="flex items-center gap-6 flex-wrap">
                      <div>
                        <div className="text-5xl font-bold text-danger mb-2">%45.7</div>
                        <p className="text-sm text-muted-foreground">572 kişi / 1251 katılımcı</p>
                      </div>
                      <div className="flex-1 min-w-[250px]">
                        <p className="text-foreground font-medium">
                          Kurum genelinde önemli bir halk sağlığı konusuna işaret etmektedir.
                        </p>
                      </div>
                    </div>
                  </div>

                  <h4 className="font-semibold text-foreground mb-3">Müdürlük Vurgusu (Stresle İlişki)</h4>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    Yüksek sigara kullanım oranlarının, iş kaynaklı psikolojik zorluklarla bir başa çıkma mekanizması olabileceği güçlü bir hipotez olarak öne çıkmaktadır. Veriler, sigara kullanımının en yüksek olduğu müdürlüklerin, aynı zamanda en yüksek iş yükü ve strese sahip birimlerle örtüştüğünü göstermektedir:
                  </p>

                  <div className="overflow-x-auto rounded-lg border border-border">
                    <table className="w-full" data-testid="table-smoking">
                      <thead className="bg-muted">
                        <tr>
                          <th className="px-4 py-3 text-sm font-semibold text-foreground text-left">Müdürlük Adı</th>
                          <th className="px-4 py-3 text-sm font-semibold text-foreground text-center">Sigara Kullanım Oranı (%)</th>
                          <th className="px-4 py-3 text-sm font-semibold text-foreground text-center">Ruh Sağlığı (Stres) Puanı<br/>(1=İyi, 4=Kötü)</th>
                          <th className="px-4 py-3 text-sm font-semibold text-foreground text-center">İş Yükü Puanı<br/>(1=İyi, 4=Kötü - Ters Kodlu)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        <tr className="bg-danger/10 hover-elevate">
                          <td className="px-4 py-3 text-sm font-medium">Fen İşleri</td>
                          <td className="px-4 py-3 text-sm text-center">
                            <span className="font-bold text-danger text-lg">%62.9</span>
                          </td>
                          <td className="px-4 py-3 text-sm text-center">
                            <span className="font-bold text-danger">2.53</span>
                            <span className="text-xs text-muted-foreground block">(En Yüksek Stres)</span>
                          </td>
                          <td className="px-4 py-3 text-sm text-center">
                            <span className="font-bold text-danger">1.79</span>
                            <span className="text-xs text-muted-foreground block">(En Yüksek Yük)</span>
                          </td>
                        </tr>
                        <tr className="bg-danger/10 hover-elevate">
                          <td className="px-4 py-3 text-sm font-medium">Veteriner İşleri</td>
                          <td className="px-4 py-3 text-sm text-center">
                            <span className="font-bold text-danger text-lg">%62.5</span>
                          </td>
                          <td className="px-4 py-3 text-sm text-center">
                            <span className="font-bold text-danger">2.33</span>
                            <span className="text-xs text-muted-foreground block">(Yüksek Stres)</span>
                          </td>
                          <td className="px-4 py-3 text-sm text-center">
                            <span className="font-bold text-danger">1.71</span>
                            <span className="text-xs text-muted-foreground block">(En Yüksek Yük)</span>
                          </td>
                        </tr>
                        <tr className="bg-warning/10 hover-elevate">
                          <td className="px-4 py-3 text-sm font-medium">Temizlik İşleri</td>
                          <td className="px-4 py-3 text-sm text-center">
                            <span className="font-bold text-warning text-lg">%52.5</span>
                          </td>
                          <td className="px-4 py-3 text-sm text-center">
                            <span className="font-bold text-warning">2.26</span>
                            <span className="text-xs text-muted-foreground block">(Yüksek Stres)</span>
                          </td>
                          <td className="px-4 py-3 text-sm text-center">
                            <span className="text-sm text-muted-foreground">Yüksek Yük</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-foreground font-medium mt-6 p-4 bg-primary/5 rounded-lg border-l-4 border-l-primary">
              Bu bütünsel sağlık göstergeleri, müdahalelerin sadece operasyonel değil, aynı zamanda destekleyici ve önleyici olması gerektiğini göstermektedir. Analizimizi, kurumsal entegrasyonun bir diğer boyutu olan iletişim kanallarını inceleyerek tamamlayacağız.
            </p>
          </ContentSection>
        </div>

        {/* Section 6: Social Media */}
        <div className="mb-12 avoid-break-inside force-page-break">
          <SectionTitle
            number="6"
            title="Kurumsal İletişim (Sosyal Medya)"
            subtitle="İletişim kanalları entegrasyonu"
          />
          <ContentSection>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Bu bölüm, personelimizin kurumsal iletişim kanallarıyla ne kadar entegre olduğunu ve olası iletişim boşluklarını tespit ederek iç iletişimi güçlendirme fırsatlarını ortaya koymaktadır.
            </p>

            <div className="bg-warning/10 border-l-4 border-l-warning p-6 rounded-lg mb-6">
              <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
                <Share2 className="w-5 h-5" />
                Sayısal Teşhis (Genel Kopukluk)
              </h3>
              <p className="text-muted-foreground mb-4">
                Belediye genelindeki iletişim entegrasyonunda önemli bir gelişim alanı bulunmaktadır:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-card p-5 rounded-lg border border-warning/20">
                  <div className="text-3xl font-bold text-warning mb-2">%16.4</div>
                  <p className="text-sm text-muted-foreground">Personelin hiçbir "Belediye" sosyal medya hesabını takip etmiyor (205 kişi)</p>
                </div>
                <div className="bg-card p-5 rounded-lg border border-warning/20">
                  <div className="text-3xl font-bold text-warning mb-2">%18.3</div>
                  <p className="text-sm text-muted-foreground">Personelin hiçbir "Başkan" sosyal medya hesabını takip etmiyor (229 kişi)</p>
                </div>
              </div>

              <p className="text-foreground font-medium mt-4 p-4 bg-warning/5 rounded-lg">
                Yaklaşık her 5 çalışandan 1'i ana kurumsal iletişim kanallarının tamamen dışında
              </p>
            </div>

            <h4 className="font-semibold text-foreground mb-4 mt-8">Platform Bazlı Takip Oranları</h4>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 avoid-break-inside">
              {/* Belediye Hesapları */}
              <div>
                <h5 className="text-base font-semibold text-foreground mb-3">Belediye Hesapları Genel Durum</h5>
                
                <div className="space-y-3">
                  <div className="bg-card p-4 rounded-lg border-l-4 border-l-[#E4405F]">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
                        <Instagram className="w-5 h-5 text-[#E4405F]" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-foreground">Instagram</div>
                        <div className="text-xs text-muted-foreground">@arnavutkoybelediyesi</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-3xl font-bold text-[#E4405F]">80.9%</div>
                      <div className="text-xs text-muted-foreground">1014 kişi takip ediyor</div>
                    </div>
                  </div>

                  <div className="bg-card p-4 rounded-lg border-l-4 border-l-[#1DA1F2]">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
                        <svg className="w-5 h-5 text-[#1DA1F2]" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                        </svg>
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-foreground">Twitter</div>
                        <div className="text-xs text-muted-foreground">@ArnavutkoyBel</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-3xl font-bold text-[#1DA1F2]">31.0%</div>
                      <div className="text-xs text-muted-foreground">389 kişi takip ediyor</div>
                    </div>
                  </div>

                  <div className="bg-card p-4 rounded-lg border-l-4 border-l-[#1877F2]">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
                        <Facebook className="w-5 h-5 text-[#1877F2]" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-foreground">Facebook</div>
                        <div className="text-xs text-muted-foreground">@Arnavutkoybelediyesi</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-3xl font-bold text-[#1877F2]">42.8%</div>
                      <div className="text-xs text-muted-foreground">537 kişi takip ediyor</div>
                    </div>
                  </div>

                  <div className="bg-card p-4 rounded-lg border-l-4 border-l-[#6366F1]">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
                        <Clock className="w-5 h-5 text-[#6366F1]" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-foreground">NextSosyal</div>
                        <div className="text-xs text-muted-foreground">@arnavutkoybelediyesi</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-3xl font-bold text-[#6366F1]">17.8%</div>
                      <div className="text-xs text-muted-foreground">223 kişi takip ediyor</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Başkan Hesapları */}
              <div>
                <h5 className="text-base font-semibold text-foreground mb-3">Başkan Hesapları Genel Durum</h5>
                
                <div className="space-y-3">
                  <div className="bg-card p-4 rounded-lg border-l-4 border-l-[#E4405F]">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
                        <Instagram className="w-5 h-5 text-[#E4405F]" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-foreground">Instagram</div>
                        <div className="text-xs text-muted-foreground">@mcandaroglutr</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-3xl font-bold text-[#E4405F]">76.9%</div>
                      <div className="text-xs text-muted-foreground">964 kişi takip ediyor</div>
                    </div>
                  </div>

                  <div className="bg-card p-4 rounded-lg border-l-4 border-l-[#1DA1F2]">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
                        <svg className="w-5 h-5 text-[#1DA1F2]" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                        </svg>
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-foreground">Twitter</div>
                        <div className="text-xs text-muted-foreground">@mcandaroglutr</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-3xl font-bold text-[#1DA1F2]">29.3%</div>
                      <div className="text-xs text-muted-foreground">367 kişi takip ediyor</div>
                    </div>
                  </div>

                  <div className="bg-card p-4 rounded-lg border-l-4 border-l-[#1877F2]">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
                        <Facebook className="w-5 h-5 text-[#1877F2]" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-foreground">Facebook</div>
                        <div className="text-xs text-muted-foreground">@mcandaroglutr</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-3xl font-bold text-[#1877F2]">39.6%</div>
                      <div className="text-xs text-muted-foreground">497 kişi takip ediyor</div>
                    </div>
                  </div>

                  <div className="bg-card p-4 rounded-lg border-l-4 border-l-[#6366F1]">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
                        <Clock className="w-5 h-5 text-[#6366F1]" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-foreground">NextSosyal</div>
                        <div className="text-xs text-muted-foreground">@mustafa_candaroglu</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-3xl font-bold text-[#6366F1]">17.5%</div>
                      <div className="text-xs text-muted-foreground">219 kişi takip ediyor</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <h4 className="font-semibold text-foreground mb-3">Müdürlük Bazlı Takip Oranları (En Düşük 5)</h4>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Bu iletişim kopukluğu tüm birimlere eşit yayılmamıştır. Özellikle, en yüksek iş yükü, en kötü fiziksel koşullar ve en yüksek stres seviyelerine sahip olan Temizlik İşleri ve Fen İşleri Müdürlüklerinin aynı zamanda kurumsal iletişim kanallarından en kopuk birimler olması, bu müdürlüklerdeki sorunların bir <strong>'izolasyon döngüsüne'</strong> dönüştüğünü göstermektedir.
            </p>

            <DataTable columns={socialMediaTableColumns} data={socialMediaTableData} />
          </ContentSection>
        </div>

        {/* Section 7: Conclusion */}
        <div className="mb-12 avoid-break-inside">
          <SectionTitle
            number="7"
            title="Genel Değerlendirme ve Sonuç"
          />
          <ContentSection>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Bu rapor, Arnavutköy Belediyesi'nin organizasyonel yapısının güçlü ve gelişime açık yönlerini veri-temelli bir bakış açısıyla ortaya koymuştur. En temel bulgu, <strong>personelimizin kuruma olan derin bağlılığı, yaptığı işe duyduğu saygı ve topluma hizmet etmekten aldığı gururdur</strong>. Bu güçlü aidiyet duygusu, belediyemizin en büyük sermayesidir.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Bununla birlikte anket, bu güçlü bağı daha da pekiştirmek için odaklanılması gereken kritik alanları net bir şekilde işaret etmektedir. Özellikle <strong>yemekhane hizmetleri, ortak alanların fiziksel koşulları, servis hizmetleri ve belirli müdürlüklerde yoğunlaşan iş yükü yönetimi</strong> gibi operasyonel ve fiziksel konularda atılacak hedefe yönelik adımlar, çalışan memnuniyetinde somut bir artış sağlayacaktır.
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
