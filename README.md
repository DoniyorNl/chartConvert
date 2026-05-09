# CSV Chart Converter

CSV faylni yuklab, ustunlarni tanlab, uni turli grafiklarda ko'rsatishga mo'ljallangan React + TypeScript loyihasi.

## Loyiha maqsadi

Bu ilova foydalanuvchidan `.csv` fayl qabul qiladi, fayldagi ustunlarni aniqlaydi va tanlangan `X` hamda `Y` o'qlar asosida quyidagi grafiklardan birini chizadi:

- Bar chart
- Line chart
- Pie chart

Asosiy vazifa: oddiy CSV ma'lumotni tezkor vizual ko'rinishga o'tkazish.

## Ishga tushirish

```bash
npm install
npm run dev
```

Build qilish:

```bash
npm run build
```

Preview:

```bash
npm run preview
```

## Texnologiyalar

- React
- TypeScript
- Vite
- PapaParse (`csv` parse qilish uchun)
- Recharts (grafik chizish uchun)
- TailwindCSS (UI stillari uchun)

## Arxitektura va ma'lumot oqimi

1. Foydalanuvchi CSV faylni drag-and-drop yoki fayl tanlash orqali yuklaydi.
2. `FileUpload` komponenti faylni `Papa.parse` bilan o'qiydi.
3. Parse natijasidagi:
   - `data` (`Record<string, string>[]`)
   - `columns` (`string[]`)
   qiymatlari `App` ga callback orqali uzatiladi.
4. `App` birinchi ikkita ustunni default `xAxis` va `yAxis` qilib o'rnatadi.
5. Foydalanuvchi grafik turini `ChartTypeSelector` orqali tanlaydi.
6. Foydalanuvchi o'qlarni `AxisSelector` orqali tanlaydi.
7. `ChartDisplay` tanlangan tur va o'qlarga mos grafikni render qiladi.

## Komponentlar bo'yicha to'liq tushuntirish

### `src/App.tsx`

Bu root komponent bo'lib, butun ilovaning state boshqaruvini qiladi.

Saqlanadigan state-lar:

- `data`: CSV dan kelgan barcha qatorlar.
- `columns`: CSV sarlavhalari.
- `chartType`: `bar | line | pie`.
- `xAxis`: X o'qi uchun tanlangan ustun.
- `yAxis`: Y o'qi uchun tanlangan ustun.

Muhim nuqta:

- `data.length > 0` bo'lgandan keyingina grafik sozlamalari va grafikning o'zi ko'rsatiladi.
- Demak, avval CSV yuklanmasdan turib chart bloklari render qilinmaydi.

### `src/components/FileUpload.tsx`

CSV yuklashni amalga oshiradi.

Funksionallik:

- Faqat `.csv` faylni qabul qiladi (`file.name.endsWith('.csv')` tekshiruvi).
- Noto'g'ri formatda `alert` chiqaradi.
- `Papa.parse` bilan parse qiladi:
  - `header: true` — birinchi qator sarlavha deb olinadi.
  - `skipEmptyLines: true` — bo'sh qatorlar tashlab yuboriladi.
- Parse tugagach:
  - `result.data` ni
  - `result.meta.fields` ni
  `onDataLoaded` callback orqali `App` ga qaytaradi.

UI qismi:

- Drag-and-drop zonasi bor (`onDragOver`, `onDrop`).
- Yashirin `<input type='file'>` orqali oddiy fayl tanlash ham mavjud.

### `src/components/ChartTypeSelector.tsx`

Grafik turini tanlash uchun tugmalar to'plami.

Props:

- `value`: joriy tanlangan chart (`bar | line | pie`).
- `onChange`: yangi chart turini yuqoriga uzatish funksiyasi.

Ishlash tartibi:

- `types` massivida mavjud chart variantlari saqlanadi.
- Har bir variant uchun tugma chiqariladi.
- Tanlangan tugma boshqa tugmalardan vizual ajralib turadi (`bg-indigo-600 text-white`).

### `src/components/AxisSelector.tsx`

X va Y o'qlar uchun ustun tanlash UI komponenti.

Props:

- `columns`: CSV dagi barcha ustun nomlari.
- `xAxis`, `yAxis`: joriy tanlangan ustunlar.
- `onXChange`, `onYChange`: tanlov o'zgarganda chaqiriladigan funksiyalar.

Ishlash tartibi:

- Ikkita `<select>` mavjud:
  - X o'qi (`kategoriya`)
  - Y o'qi (`son`)
- `columns.map(...)` orqali har bir ustun variant sifatida ko'rsatiladi.

### `src/components/ChartDisplay.tsx`

Grafikni chizadigan asosiy render komponent.

Props:

- `data`: CSV qatorlari.
- `chartType`: qaysi chart chizilishi.
- `xAxis`, `yAxis`: chart uchun data key lar.

Ichki ishlash:

- `chartData` hosil qilinadi: `yAxis` qiymati `parseFloat(...)` orqali songa o'tkaziladi.
- Agar son bo'lmasa, `0` ishlatiladi.

Shartli render:

- `chartType === 'bar'` -> `BarChart`
- `chartType === 'line'` -> `LineChart`
- aks holda -> `PieChart`

Qo'shimcha:

- `ResponsiveContainer` sabab chartlar container kengligiga moslashadi.
- Pie chart segmentlari uchun `COLORS` massividan ranglar aylanma tarzda olinadi.

### `src/components/parseStore.tsx`

Hozircha bu yordamchi funksiya (`parseCSV`) alohida yozilgan, lekin amaldagi oqimda ishlatilmayapti.

Unda:

- `Papa.parse` chaqiruvi bor.
- `complete` va `error` callbacklar `console` ga log qiladi.

Agar xohlasangiz, keyingi bosqichda parse logikasini `FileUpload` ichidan ajratib, shu faylga ko'chirib modular holatga keltirish mumkin.

## Turlar (`types`)

### `src/types/index.ts`

Bu fayl hozircha bo'sh. Loyihaning keyingi rivoji uchun umumiy turlarni shu yerga yig'ish yaxshi amaliyot bo'ladi.

Masalan:

- CSV row turi
- ChartType union turi
- Komponent props turlari

## CSV format bo'yicha tavsiya

Ilova to'g'ri ishlashi uchun CSV faylda:

- 1-qator sarlavha bo'lishi kerak (`header`lar).
- Y o'qi sifatida tanlanadigan ustunda sonli qiymatlar bo'lishi kerak.

Misol:

```csv
Month,Sales,Profit
Jan,1200,300
Feb,1400,350
Mar,1100,280
```

## Kelajak uchun yaxshilash g'oyalari

- Parse xatolari uchun foydalanuvchiga tushunarli UI xabar chiqarish.
- Y o'qi uchun faqat sonli ustunlarni filtrlab ko'rsatish.
- Katta CSV fayllar uchun loading/progress ko'rsatkich qo'shish.
- Grafiklarni PNG/PDF formatda eksport qilish.
