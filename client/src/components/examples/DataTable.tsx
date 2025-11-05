import DataTable from '../DataTable';

export default function DataTableExample() {
  const columns = [
    { header: "Müdürlük Adı", key: "mudurلuk", align: "left" as const },
    { header: "İş Yükü Puanı", key: "puan", align: "center" as const },
    { header: "Memnuniyetsiz Oran", key: "oran", align: "center" as const },
  ];

  const data = [
    { mudurلuk: "İmar ve Şehircilik", puan: "1.66", oran: "37/42 (%88.1)", _highlight: "danger" as const },
    { mudurلuk: "Veteriner İşleri", puan: "1.71", oran: "21/24 (%87.5)", _highlight: "danger" as const },
    { mudurلuk: "Fen İşleri", puan: "1.79", oran: "45/59 (%76.3)", _highlight: "danger" as const },
    { mudurلuk: "Zabıta", puan: "1.94", oran: "75/95 (%78.9)", _highlight: "warning" as const },
  ];

  return (
    <div className="p-6">
      <DataTable columns={columns} data={data} />
    </div>
  );
}
