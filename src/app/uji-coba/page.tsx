import demoQuestions from "@/lib/uji-coba-questions.json";
import { DemoCatExamClient, DemoQuestion } from "@/components/DemoCatExamClient";

export const metadata = {
  title: "Uji Coba Live CAT SKD CPNS 2026 (20 Soal) | CAT CPNS 2026",
  description:
    "Coba langsung sistem ujian CAT SKD CPNS 2026 dengan batas waktu 20 menit berisi 20 soal campuran terbaik TWK, TIU, dan TKP lengkap beserta skor dan pembahasan.",
};

export default function UjiCobaPage() {
  return <DemoCatExamClient questions={demoQuestions as DemoQuestion[]} />;
}
