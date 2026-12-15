export type PhotoCity = "hk" | "beijing" | "shanghai" | "qinhuangdao" | "taiwan";

export interface PhotoEntry {
  id: string;
  src: string;
  city: PhotoCity;
  location: {
    en: string;
    zh: string;
  };
  width: number;
  height: number;
  featured?: boolean;
}

export const PHOTO_CITIES: readonly {
  id: "all" | PhotoCity;
  en: string;
  zh: string;
}[] = [
  { id: "all", en: "All", zh: "全部" },
  { id: "hk", en: "Hong Kong", zh: "香港" },
  { id: "qinhuangdao", en: "Qinhuangdao", zh: "秦皇岛" },
  { id: "taiwan", en: "Taiwan", zh: "台湾" },
  { id: "beijing", en: "Beijing", zh: "北京" },
  { id: "shanghai", en: "Shanghai", zh: "上海" },
];

export const PHOTOGRAPHY_COLLECTION: readonly PhotoEntry[] = [
  {
    id: "hk-1",
    src: "/images/photography/hk.webp",
    city: "hk",
    location: { en: "Hong Kong", zh: "香港" },
    width: 1620,
    height: 1080,
    featured: true,
  },
  {
    id: "hk-4",
    src: "/images/photography/hk4.webp",
    city: "hk",
    location: { en: "Hong Kong", zh: "香港" },
    width: 1800,
    height: 1350,
    featured: true,
  },
  {
    id: "hk-6",
    src: "/images/photography/hk6.webp",
    city: "hk",
    location: { en: "Hong Kong", zh: "香港" },
    width: 1080,
    height: 1620,
  },
  {
    id: "beijing-1",
    src: "/images/photography/beijing.webp",
    city: "beijing",
    location: { en: "Beijing", zh: "北京" },
    width: 1706,
    height: 1279,
    featured: true,
  },
  {
    id: "shanghai-1",
    src: "/images/photography/shanghai.webp",
    city: "shanghai",
    location: { en: "Shanghai", zh: "上海" },
    width: 1013,
    height: 1800,
    featured: true,
  },
  {
    id: "qinhuangdao-1",
    src: "/images/photography/qinghuangdao.webp",
    city: "qinhuangdao",
    location: { en: "Qinhuangdao", zh: "秦皇岛" },
    width: 1800,
    height: 1800,
    featured: true,
  },
  {
    id: "taiwan-6",
    src: "/images/photography/taiwan-6.webp",
    city: "taiwan",
    location: { en: "Taiwan", zh: "台湾" },
    width: 768,
    height: 1024,
    featured: true,
  },
  {
    id: "taiwan-7",
    src: "/images/photography/taiwan-7.webp",
    city: "taiwan",
    location: { en: "Taiwan", zh: "台湾" },
    width: 768,
    height: 1024,
  },
  {
    id: "taiwan-5",
    src: "/images/photography/taiwan-5.webp",
    city: "taiwan",
    location: { en: "Taiwan", zh: "台湾" },
    width: 768,
    height: 1024,
  },
  {
    id: "taiwan-3",
    src: "/images/photography/taiwan-3.webp",
    city: "taiwan",
    location: { en: "Taiwan", zh: "台湾" },
    width: 768,
    height: 1024,
  },
  {
    id: "taiwan-2",
    src: "/images/photography/taiwan-2.webp",
    city: "taiwan",
    location: { en: "Taiwan", zh: "台湾" },
    width: 768,
    height: 1024,
  },
  {
    id: "taiwan-4",
    src: "/images/photography/taiwan-4.webp",
    city: "taiwan",
    location: { en: "Taiwan", zh: "台湾" },
    width: 768,
    height: 1024,
  },
  {
    id: "taiwan-1",
    src: "/images/photography/taiwan-1.webp",
    city: "taiwan",
    location: { en: "Taiwan", zh: "台湾" },
    width: 768,
    height: 1024,
  },
  {
    id: "hk-2",
    src: "/images/photography/hk2.webp",
    city: "hk",
    location: { en: "Hong Kong", zh: "香港" },
    width: 1080,
    height: 1620,
  },
  {
    id: "hk-3",
    src: "/images/photography/hk3.webp",
    city: "hk",
    location: { en: "Hong Kong", zh: "香港" },
    width: 1080,
    height: 1620,
  },
  {
    id: "hk-5",
    src: "/images/photography/hk5.webp",
    city: "hk",
    location: { en: "Hong Kong", zh: "香港" },
    width: 1620,
    height: 1080,
  },
  {
    id: "hk-7",
    src: "/images/photography/hk7.webp",
    city: "hk",
    location: { en: "Hong Kong", zh: "香港" },
    width: 1080,
    height: 1620,
  },
  {
    id: "beijing-3",
    src: "/images/photography/beijing3.webp",
    city: "beijing",
    location: { en: "Beijing", zh: "北京" },
    width: 1800,
    height: 1800,
  },
  {
    id: "beijing-4",
    src: "/images/photography/beijing4.webp",
    city: "beijing",
    location: { en: "Beijing", zh: "北京" },
    width: 1800,
    height: 1800,
  },
  {
    id: "shanghai-2",
    src: "/images/photography/shanghai2.webp",
    city: "shanghai",
    location: { en: "Shanghai", zh: "上海" },
    width: 1800,
    height: 1013,
  },
  {
    id: "qinhuangdao-2",
    src: "/images/photography/qinghuangdao2.webp",
    city: "qinhuangdao",
    location: { en: "Qinhuangdao", zh: "秦皇岛" },
    width: 1800,
    height: 1800,
  },
  {
    id: "qinhuangdao-3",
    src: "/images/photography/qinghuangdao3.webp",
    city: "qinhuangdao",
    location: { en: "Qinhuangdao", zh: "秦皇岛" },
    width: 1800,
    height: 1800,
  },
  {
    id: "qinhuangdao-4",
    src: "/images/photography/qinghuangdao4.webp",
    city: "qinhuangdao",
    location: { en: "Qinhuangdao", zh: "秦皇岛" },
    width: 1800,
    height: 1800,
  },
  {
    id: "qinhuangdao-5",
    src: "/images/photography/qinghuangdao5.webp",
    city: "qinhuangdao",
    location: { en: "Qinhuangdao", zh: "秦皇岛" },
    width: 1800,
    height: 1800,
  },
  {
    id: "qinhuangdao-6",
    src: "/images/photography/qinghuangdao6.webp",
    city: "qinhuangdao",
    location: { en: "Qinhuangdao", zh: "秦皇岛" },
    width: 1800,
    height: 1800,
  },
  {
    id: "qinhuangdao-7",
    src: "/images/photography/qinghuangdao7.webp",
    city: "qinhuangdao",
    location: { en: "Qinhuangdao", zh: "秦皇岛" },
    width: 1379,
    height: 1800,
  },
  {
    id: "qinhuangdao-8",
    src: "/images/photography/qinghuangdao8.webp",
    city: "qinhuangdao",
    location: { en: "Qinhuangdao", zh: "秦皇岛" },
    width: 1800,
    height: 1350,
  },
];
