
export type CanvasSizeItem = {
  id: string;
  syntheticPrice: string | null;
  cottonPrice: string | null;
  dimensions: string;
  ratioClass: string;
  placementHint: string;
};
 
export const DEFAULT_CANVAS_SIZES: CanvasSizeItem[] = [
  {
    id: "size-20x30",
    dimensions: "20 × 30 սմ",
    syntheticPrice: null,
    cottonPrice: "7 900 դր.",
    ratioClass: "aspect-[2/3] h-24 w-auto",
    placementHint:
      "Լավ է նայվում գրասեղանի, դարակի կամ փոքր շարքերում՝ մյուս նկարների կողքին",
  },
  {
    id: "size-30x40",
    dimensions: "30 × 40 սմ",
    syntheticPrice: "5 500 դր.",
    cottonPrice: "9 500 դր.",
    ratioClass: "aspect-[3/4] h-28 w-auto",
    placementHint:
      "Հարմար է նեղ պատերի, ընթերցանության անկյունների և միջանցքների համար",
  },
  {
    id: "size-40x50",
    dimensions: "40 × 50 սմ",
    syntheticPrice: "7 000 դր.",
    cottonPrice: "12 500 դր.",
    ratioClass: "aspect-[4/5] h-32 w-auto",
    placementHint:
      "Շատ բնական է ննջասենյակում կամ հանգիստ, չծանրաբեռնված պատի վրա",
  },
  {
    id: "size-40x60",
    dimensions: "40 × 60 սմ",
    syntheticPrice: "9 000 դր.",
    cottonPrice: "15 000 դր.",
    ratioClass: "aspect-[2/3] h-32 w-auto",
    placementHint:
      "Դասական ընտրություն՝ երբ ուզում եք հստակ, բայց չափավոր շեշտադրում",
  },
  {
    id: "size-50x70",
    dimensions: "50 × 70 սմ",
    syntheticPrice: "12 000 դր.",
    cottonPrice: "17 500 դր.",
    ratioClass: "aspect-[5/7] h-36 w-auto",
    placementHint:
      "Գեղեցիկ է նայվում բազմոցի կամ սեղանի վերևում՝ դառնալով սենյակի գլխավոր կետը",
  },
  {
    id: "size-60x80",
    dimensions: "60 × 80 սմ",
    syntheticPrice: "14 500 դր.",
    cottonPrice: "19 500 դր.",
    ratioClass: "aspect-[3/4] h-36 w-auto",
    placementHint:
      "Ավելի ընդարձակ սենյակների համար, որտեղ կտավը պետք է անմիջապես աչքի ընկնի",
  },
  {
    id: "size-70x90",
    dimensions: "70 × 90 սմ",
    syntheticPrice: "16 000 դր.",
    cottonPrice: "24 500 դր.",
    ratioClass: "aspect-[7/9] h-36 w-auto",
    placementHint:
      "Մեծ ու բաց պատերի համար՝ ինտերիերին ամբողջական և հանգիստ տրամադրություն տալու համար",
  },
];