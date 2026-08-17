import type { Testimonial, SuitableCondition } from "@/types";

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    petName: "多多",
    petType: "12 歲 米克斯犬",
    ownerName: "陳小姐",
    content:
      "多多確診心臟病後常常喘不過氣，租了氧氣艙搭配製氧機後，牠終於能安穩睡上一覺。客服人員也很有耐心，教我怎麼觀察呼吸頻率。",
    rating: 5,
  },
  {
    id: "t2",
    petName: "咪醬",
    petType: "8 歲 英國短毛貓",
    ownerName: "林先生",
    content:
      "咪醬做完呼吸道手術後醫生建議居家氧氣照護，租借流程很簡單，隔天就到府安裝完成，機器運轉很安靜，咪醬也沒有排斥。",
    rating: 5,
  },
  {
    id: "t3",
    petName: "豆豆",
    petType: "15 歲 柴犬",
    ownerName: "王太太",
    content:
      "豆豆年紀大了活力變差，用了大概兩週後精神明顯好轉，家人都說牠又願意搖尾巴迎接我們回家了，很感謝這段時間的陪伴支援。",
    rating: 5,
  },
];

export const SUITABLE_CONDITIONS: SuitableCondition[] = [
  {
    title: "心臟病",
    description:
      "如二尖瓣閉鎖不全、擴張性心肌病等，容易因心肺功能下降導致呼吸急促，穩定氧氣供應能減輕心臟負擔。",
    icon: "heart-pulse",
  },
  {
    title: "肺部疾病",
    description:
      "氣管塌陷、肺炎、慢性支氣管炎等呼吸道疾病，居家氧氣治療能協助緩解呼吸困難症狀。",
    icon: "lungs",
  },
  {
    title: "術後恢復",
    description:
      "手術麻醉後或呼吸道相關手術後，穩定的氧氣環境有助於身體機能恢復與傷口癒合。",
    icon: "bandage",
  },
  {
    title: "高齡犬貓",
    description:
      "年長毛孩心肺功能自然退化，日常活動力下降時，適度氧氣照護能提升生活品質。",
    icon: "paw-print",
  },
];
