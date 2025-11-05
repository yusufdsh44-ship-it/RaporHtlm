import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";

export default function ReportHeader() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-12 px-6 md:px-8 rounded-xl shadow-lg mb-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-start gap-4 flex-wrap">
          <div className="flex-1 min-w-[250px]">
            <h1 className="text-3xl md:text-4xl font-bold mb-3" data-testid="text-report-title">
              Arnavutköy Belediyesi Çalışan Memnuniyeti ve İyi Oluş Anketi Değerlendirmesi
            </h1>
            <p className="text-primary-foreground/90 text-base md:text-lg">
              Kapsamlı Analiz Raporu
            </p>
          </div>
          <Button
            variant="secondary"
            size="default"
            onClick={handlePrint}
            className="no-print shrink-0"
            data-testid="button-print"
          >
            <Printer className="w-4 h-4 mr-2" />
            Yazdır
          </Button>
        </div>
      </div>
    </div>
  );
}
