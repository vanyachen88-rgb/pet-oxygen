import type { RentalPlan } from "@/types";

export const RENTAL_PLANS: RentalPlan[] = [
  {
    id: "short-term",
    name: "短期照護方案",
    duration: "7 天",
    price: 1800,
    deposit: 3000,
    features: [
      "適合術後短期恢復使用",
      "含製氧機一台＋基礎耗材",
      "到府教學操作方式",
      "24 小時緊急諮詢專線",
    ],
  },
  {
    id: "monthly",
    name: "月租安心方案",
    duration: "30 天",
    price: 5200,
    deposit: 3000,
    highlight: true,
    features: [
      "最多人選擇，適合長期慢性照護",
      "含製氧機＋氧氣艙組合",
      "每 2 週到府濾網保養",
      "免費更換耗材乙次",
      "24 小時緊急諮詢專線",
    ],
  },
  {
    id: "quarterly",
    name: "季租優惠方案",
    duration: "90 天",
    price: 13500,
    deposit: 3000,
    features: [
      "長期照護最划算選擇",
      "含製氧機＋氧氣艙組合",
      "每月到府保養乙次",
      "免費更換耗材三次",
      "獸醫師視訊諮詢乙次",
    ],
  },
];

export const RENTAL_PROCESS = [
  {
    title: "線上或電話諮詢",
    description: "告訴我們毛孩的狀況與需求，專人協助評估合適方案",
  },
  {
    title: "選擇租借方案",
    description: "依照護需求天數，選擇短期、月租或季租方案",
  },
  {
    title: "到府安裝教學",
    description: "專業人員到府安裝設備，並教學正確操作與清潔方式",
  },
  {
    title: "期間保養與支援",
    description: "租借期間提供定期保養與 24 小時緊急諮詢支援",
  },
  {
    title: "到期歸還或續租",
    description: "租期結束後可選擇歸還設備，或依需求續租",
  },
];
