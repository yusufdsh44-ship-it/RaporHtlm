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
    { mudurلuk: "İmar ve Şehircilik", belediye: "76.2%", baskan: "73.8%", _highlight: "danger" as const },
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

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <StatCard
                  title="Dinlenme Alanı ve Çay Ocağı"
                  value="43"
                  description="yorum"
                  badge={{ text: "En Sık", variant: "destructive" }}
                />
                <StatCard
                  title="Tuvalet ve Hijyen Sorunları"
                  value="32"
                  description="yorum"
                />
                <StatCard
                  title="Soyunma Odası ve Dolap"
                  value="11"
                  description="yorum"
                />
              </div>

              <p className="text-muted-foreground mb-4 leading-relaxed">
                <strong>Dinlenme Alanı ve Çay Ocağı Yetersizliği (43 yorum):</strong> En sık dile getirilen konu, personelin mola verebileceği, oturabileceği veya çay içebileceği alanların eksikliğidir.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                <strong>Tuvalet ve Hijyen Sorunları (32 yorum):</strong> Tuvaletlerin "arızalı" veya "hijyenik" olmaması sıkça belirtilen bir diğer konudur.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                <strong>Soyunma Odası ve Dolap Eksikliği (11 yorum):</strong> Özellikle sahada çalışan ekiplerden gelen temel bir ihtiyaçtır.
              </p>

              <div className="bg-danger/10 p-5 rounded-lg border-l-4 border-l-danger">
                <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-danger" />
                  Kritik Durum: Temizlik İşleri Müdürlüğü
                </h4>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Sorunun Ana Bina'dan çok <strong>Dış Birimlerde kritik olduğu</strong> verilerle sabittir. Temizlik İşleri Müdürlüğü bu konuda "kırmızı alarm" vermektedir:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-card p-4 rounded-lg">
                    <h5 className="font-semibold text-foreground mb-2">Sayısal Veri</h5>
                    <p className="text-muted-foreground text-sm mb-2">
                      Belediye genelinde "Ortak Alan" memnuniyetsizliği <strong>%36.4</strong> iken, Temizlik İşleri'nde bu oran <strong className="text-danger">%71.8'e</strong> (177 katılımcıdan 127'si) fırlamaktadır.
                    </p>
                    <p className="text-muted-foreground text-sm">
                      Müdürlüğün bu sorudaki puanı <strong className="text-danger">1.88 / 4.00</strong> gibi kritik bir seviyededir.
                    </p>
                  </div>
                  <div className="bg-card p-4 rounded-lg">
                    <h5 className="font-semibold text-foreground mb-2">Sözel Yorumlar</h5>
                    <p className="text-muted-foreground text-sm mb-2">
                      Bu müdürlükten gelen yorumlar, sorunun Ana Bina'daki gibi bir "yetersizlik" değil, <strong>"temel yokluk"</strong> olduğunu doğrulamaktadır:
                    </p>
                    <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                      <li>"500 küsür insana 3 tuvalet yetersiz"</li>
                      <li>"Tuvalet, banyo, soyunma dolapları ve odası yetersiz"</li>
                      <li>"Çay ocağı yok. Tuvalet, soyunma odası yok"</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </ContentSection>
        </div>

        {/* Section 4: Critical Departments Detailed Profile */}
        <div className="mb-12">
          <SectionTitle
            number="4"
            title="Odak Analizi: Kritik Müdürlüklerin Detaylı Profili"
            subtitle="Hedefli eylem planları için derinlemesine analiz"
          />
          <ContentSection>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Bu bölüm, hem sayısal puanları hem de sözel yorum hacmi ile belediye ortalamasından belirgin şekilde ayrışan iki müdürlüğe odaklanarak, hedefe yönelik eylem planları için derinlemesine bir anlayış sunmayı amaçlamaktadır.
            </p>

            {/* 4.1 Temizlik İşleri */}
            <div className="bg-danger/5 border-l-4 border-l-danger p-6 rounded-lg mb-8">
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-danger" />
                4.1. Spesifik Profil: Temizlik İşleri Müdürlüğü
              </h3>

              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">1. Genel Değerlendirme</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Bu müdürlük, analizdeki en kritik ve <strong>paradoksal</strong> bulgulara sahiptir. "Genel Memnuniyet" puanı <strong>3.64 / 4.00</strong> ile yüksek görünmesine rağmen, diğer tüm göstergeler bu puanın gerçek bir "memnuniyet" değil, bir <strong>"sessizlik"</strong> veya <strong>"çekince"</strong> perdesi olabileceğine işaret etmektedir. Nitekim, <strong>%30.6</strong> ile en düşük katılım oranına sahip olmaları ve sözel yorumlarda <strong>"tutanakla tehdit edilme"</strong> gibi ifadelerin yer alması, yüksek memnuniyet puanının bir "güven" değil, bir <strong>"korku"</strong> göstergesi olabileceği hipotezini güçlendirmektedir.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-3">2. Davranışsal Bulgular (Kopukluk)</h4>
                  <p className="text-muted-foreground mb-3 leading-relaxed">
                    Müdürlükteki kurumsal iletişim kopukluğunu gösteren iki önemli veri bulunmaktadır:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <StatCard
                      title="Katılım Oranı"
                      value="%30.6"
                      description="Ankete katılımın en düşük olduğu büyük birim"
                      badge={{ text: "Kırmızı Alarm", variant: "destructive" }}
                    />
                    <StatCard
                      title="Sosyal Medya Takip"
                      value="%68.7"
                      description="Belediye hesapları (Ortalama: %83.6)"
                    />
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-3">3. Sayısal (Fiziksel Koşul Krizi)</h4>
                  <p className="text-muted-foreground mb-3 leading-relaxed">
                    Bu müdürlük, belediyenin <strong>en düşük puanlı fiziksel koşullarına</strong> sahiptir:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-card p-4 rounded-lg border border-danger/20">
                      <div className="text-3xl font-bold text-danger mb-2">1.88 / 4.00</div>
                      <p className="text-sm font-semibold text-foreground mb-1">Ortak Alanlar</p>
                      <p className="text-xs text-muted-foreground">%71.8 memnuniyetsiz (177 kişiden 127'si)</p>
                    </div>
                    <div className="bg-card p-4 rounded-lg border border-danger/20">
                      <div className="text-3xl font-bold text-danger mb-2">1.94 / 4.00</div>
                      <p className="text-sm font-semibold text-foreground mb-1">Yemekhane Hizmeti</p>
                      <p className="text-xs text-muted-foreground">Belediye ortalaması: 2.29</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-3">4. Sözel</h4>
                  <p className="text-muted-foreground mb-3 leading-relaxed">
                    Belediye genelindeki 456 yorumun <strong>102'sinin (%22.3)</strong> bu tek müdürlükten gelmesi, sorunun derinliğini göstermektedir. Yorumlar, bu sayısal çöküşün üç ana nedenini doğrulamaktadır:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-card p-4 rounded-lg">
                      <div className="text-lg font-bold text-danger mb-2">50+ yorum</div>
                      <p className="text-sm font-semibold text-foreground mb-1">Fiziksel Koşullar</p>
                      <p className="text-xs text-muted-foreground">"Temel yokluk" (tuvalet, banyo, soyunma odası, çay ocağı eksikliği)</p>
                    </div>
                    <div className="bg-card p-4 rounded-lg">
                      <div className="text-lg font-bold text-danger mb-2">30+ yorum</div>
                      <p className="text-sm font-semibold text-foreground mb-1">Yönetimsel Sorunlar</p>
                      <p className="text-xs text-muted-foreground">"Psikolojik baskı", "aşağılama", "tutanakla tehdit edilme"</p>
                    </div>
                    <div className="bg-card p-4 rounded-lg">
                      <div className="text-lg font-bold text-danger mb-2">10+ yorum</div>
                      <p className="text-sm font-semibold text-foreground mb-1">Finansal Mağduriyet</p>
                      <p className="text-xs text-muted-foreground">Şoförlerin kaza sonrası "araç değer kaybını" ceplerinden ödemeleri</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4.2 Zabıta */}
            <div className="bg-warning/5 border-l-4 border-l-warning p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Users className="w-6 h-6 text-warning" />
                4.2. Spesifik Profil: Zabıta Müdürlüğü
              </h3>

              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">1. Genel Değerlendirme</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Zabıta Müdürlüğü, sorunlarını en şeffaf şekilde bildiren müdürlük olarak öne çıkmaktadır. Sayısal ve sözel veriler tam bir uyum içindedir. Sorun bir "paradoks" değil, <strong>"bariz tükenmişliktir"</strong>.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-3">2. Katılım ve Memnuniyet</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <StatCard
                      title="Katılım Oranı"
                      value="%70.4"
                      description="Yüksek katılım oranı"
                      badge={{ text: "Pozitif", variant: "default" }}
                    />
                    <StatCard
                      title="Genel Memnuniyet"
                      value="3.32 / 4.00"
                      description="Belediye ortalaması: 3.63"
                      badge={{ text: "Ortalamanın Altı", variant: "secondary" }}
                    />
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-3">3. Sayısal (İş Yükü)</h4>
                  <div className="bg-warning/10 p-5 rounded-lg">
                    <div className="text-3xl font-bold text-warning mb-2">1.94 / 4.00</div>
                    <p className="text-sm font-semibold text-foreground mb-2">İş Yükü Teması Puanı</p>
                    <p className="text-muted-foreground text-sm">
                      Katılımcıların <strong>%78.9'u</strong> (95 kişiden 75'i) bu temayı olumsuz olarak değerlendirmektedir.
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-3">4. Sözel</h4>
                  <p className="text-muted-foreground mb-3 leading-relaxed">
                    En çok yorum yapan ikinci müdürlük olmaları (<strong>62 yorum</strong>), düşük puanın nedenlerini netleştirmektedir. İki ana kök neden öne çıkmaktadır:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-card p-4 rounded-lg">
                      <div className="text-lg font-bold text-warning mb-2">32 yorum</div>
                      <p className="text-sm font-semibold text-foreground mb-1">İş Yükü Düzenlemesi</p>
                      <p className="text-xs text-muted-foreground mb-2">Yorumların yarısından fazlası:</p>
                      <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                        <li>"Haftalık 48 saatlik çalışma süresi"</li>
                        <li>"6 günde 1 nöbet sistemi"</li>
                      </ul>
                    </div>
                    <div className="bg-card p-4 rounded-lg">
                      <div className="text-lg font-bold text-warning mb-2">50+ yorum</div>
                      <p className="text-sm font-semibold text-foreground mb-1">Hak Ediş Sorunları</p>
                      <p className="text-xs text-muted-foreground mb-2">Personelin moralini bozan konular:</p>
                      <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                        <li>"Spor salonu kullanımının ücretsiz olmaması" (30+ yorum)</li>
                        <li>"Hafta sonlarının izinden sayılması" (20+ yorum)</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-muted-foreground mt-6 leading-relaxed">
              Müdürlük bazındaki bu derinlemesine analizlerin ardından, tüm personelimizi etkileyen bütünsel sağlık konularına odaklanmak, stratejik bir önem taşımaktadır.
            </p>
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

            <h4 className="font-semibold text-foreground mb-3 mt-6">Platform Bazlı Takip Oranları</h4>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6 avoid-break-inside">
              {/* Belediye Hesapları */}
              <div>
                <h5 className="text-sm font-semibold text-foreground mb-2">Belediye Hesapları Genel Durum</h5>
                
                <div className="space-y-2">
                  <div className="bg-card p-3 rounded-lg border-l-4 border-l-[#E4405F]">
                    <div className="flex items-center gap-2 mb-1">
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

                  <div className="bg-card p-3 rounded-lg border-l-4 border-l-[#1DA1F2]">
                    <div className="flex items-center gap-2 mb-1">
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

                  <div className="bg-card p-3 rounded-lg border-l-4 border-l-[#1877F2]">
                    <div className="flex items-center gap-2 mb-1">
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

                  <div className="bg-card p-3 rounded-lg border-l-4 border-l-[#6366F1]">
                    <div className="flex items-center gap-2 mb-1">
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
                <h5 className="text-sm font-semibold text-foreground mb-2">Başkan Hesapları Genel Durum</h5>
                
                <div className="space-y-2">
                  <div className="bg-card p-3 rounded-lg border-l-4 border-l-[#E4405F]">
                    <div className="flex items-center gap-2 mb-1">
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

                  <div className="bg-card p-3 rounded-lg border-l-4 border-l-[#1DA1F2]">
                    <div className="flex items-center gap-2 mb-1">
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

                  <div className="bg-card p-3 rounded-lg border-l-4 border-l-[#1877F2]">
                    <div className="flex items-center gap-2 mb-1">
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

                  <div className="bg-card p-3 rounded-lg border-l-4 border-l-[#6366F1]">
                    <div className="flex items-center gap-2 mb-1">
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
              Bu iletişim kopukluğu tüm birimlere eşit yayılmamıştır. Özellikle, en yüksek iş yükü, en kötü fiziksel koşullar ve en yüksek stres seviyelerine sahip olan Temizlik İşleri, Fen İşleri ve İmar ve Şehircilik Müdürlüklerinin aynı zamanda kurumsal iletişim kanallarından en kopuk birimler olması, bu müdürlüklerdeki sorunların bir <strong>'izolasyon döngüsüne'</strong> dönüştüğünü göstermektedir.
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
