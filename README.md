# Frontend Quiz App

React + Vite ilə yazılmış quiz tətbiqi. Dörd mövzu var: HTML, CSS, JavaScript, Accessibility (hər birində 10 sual).

## İşə salmaq

```bash
npm install
npm run dev
```

Brauzerdə `http://localhost:5173` açılır.
Deploy `https://multiplatform-programming-project.vercel.app`

## Fayl strukturu

```
src/
  main.jsx              giriş nöqtəsi, App-i #root-a qoşur
  App.jsx               əsas state: tema, seçilmiş mövzu, nəticə
  data/questions.js     bütün mövzular və suallar
  components/
    Header.jsx          yuxarı zolaq (mövzu adı + tema düyməsi)
    ThemeToggle.jsx     açıq/tünd tema keçidi
    StartMenu.jsx       mövzu seçimi ekranı
    Quiz.jsx            suallar, cavab yoxlama, xal sayma
    Result.jsx          son nəticə ekranı
    Icons.jsx           SVG ikonlar
  styles.css            bütün stillər
```

## Necə işləyir (müəllimə izah üçün)

**Ekranlar necə dəyişir?** `App.jsx`-də iki state var: `subject` və `score`.
- `subject === null` → StartMenu göstərilir
- `subject` var, `score === null` → Quiz göstərilir
- ikisi də varsa → Result göstərilir

Ayrıca router yoxdur, sadəcə şərtlə hansı komponentin render olunacağı seçilir.

**Quiz.jsx-də state-lər**
- `current` – hazırkı sualın indeksi
- `selected` – istifadəçinin seçdiyi variantın indeksi
- `submitted` – cavab təsdiqlənibmi (təsdiqdən sonra düzgün/səhv rəngləri çıxır)
- `error` – "Please select an answer" mesajı üçün
- `score` – düzgün cavabların sayı

**Axın:** variant seç → Submit Answer → düzgün/səhv göstərilir → Next Question → ... → Finish Quiz → `onFinish(score)` App-dəki `score` state-ini doldurur və Result açılır.

**Tema:** `useEffect` temanı `<html data-theme="...">` atributuna yazır və `localStorage`-də saxlayır. CSS-də `[data-theme='dark']` altında rəng dəyişənləri (`--bg`, `--card`, `--text`) override olunur. İlk açılışda saxlanmış tema yoxdursa, sistemin tema seçimi (`prefers-color-scheme`) istifadə olunur.

**Əlçatanlıq (accessibility):** variantlar əslində gizlədilmiş `radio` inputlardır, ona görə ox düymələri ilə seçmək və klaviatura ilə işləmək avtomatik olur. Xəta mesajında `role="alert"`, progress zolağında `role="progressbar"`, tema düyməsində `role="switch"` var.

## Müəllimin verə biləcəyi suallar və cavablar

**useState nədir?** Komponentin yadda saxladığı dəyərdir. Dəyər dəyişəndə React komponenti yenidən çəkir. `const [selected, setSelected] = useState(null)` – `selected` cari dəyər, `setSelected` onu dəyişən funksiyadır.

**useEffect nə üçündür?** Render-dən sonra yan təsir (side effect) işlətmək üçün. Burada tema dəyişəndə `<html>` atributunu və localStorage-i yeniləyir. `[theme]` massivi o deməkdir ki, yalnız `theme` dəyişəndə işləsin.

**Props nədir?** Valideyn komponentin uşaq komponentə ötürdüyü məlumat. Məsələn `<Quiz subject={subject} onFinish={setScore} />`.

**Niyə `key` yazırıq?** `.map()` ilə siyahı çəkəndə React hansı elementin hansı olduğunu bilsin deyə (`key={subject.id}`).

**Niyə `e.preventDefault()`?** Form submit olanda səhifə yenilənməsin deyə.

**`score` niyə Quiz-in içində hesablanır, App-də yox?** Quiz zamanı yalnız Quiz-ə lazımdır. Bitəndə nəticəni `onFinish` ilə App-ə ötürürük, çünki Result-un da ona ehtiyacı var ("state-i lazım olan yerdə saxla" prinsipi).

**Düzgün cavab necə yoxlanılır?** Hər sualda `answer` sahəsi düzgün variantın indeksidir. `selected === question.answer` olarsa xal artır.
