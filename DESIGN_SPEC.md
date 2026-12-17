# Design spec (measured from reference screenshot, 1920px wide, DPR 1)

## Layout
| Area | Value |
|---|---|
| Sidebar | fixed, 312px + 1px border `#252b46`, bg `#1b213c`; collapses to 81px (hamburger) and becomes an off-canvas drawer under 1100px |
| Top bar | sticky, 84px + 1px border `#242843`, bg `#191e39` |
| Content container | 1460px centered in the area right of the sidebar |
| Banner strip | bg `#191e39`, padding 25/26, 3 banners 473×197, gap 20, radius 8 |
| Live wins | tiles 110×148, gap 13, user row, green amount `#7dd934` |
| Search row | input + 652px category tabs, both 60px high, radius 8 |
| Section header | icon `#5daaea`, title 24/500, "View All" 18/500 `#8388a7`; arrows 2×(61×40) |
| Game cards | 8 per row, 172×226, gap 12, radius 6 (7/6/5/4/3 per row as width shrinks) |
| Section spacing | 21px header→cards, 59px between sections |
| Bets table | bg `#191f3b` radius 12; rows 62px, striped `#272c4e` + border `#3a4164` |
| Footer | bg `#151b33`; grid `1fr 263 263 203`; badges 4×80px `#1d233e` |

## Colors
Page `#0f1328` · panels `#1b203c` / `#283152` / `#29304e` · primary blue `#0c83e4` → `#0b78d0` ·
text secondary `#b5b4ce` · muted `#8388a7` · win `#4ade6c` · live dot `#38ff63`.

## Type
Montserrat (400–900, italic for the promo rows). Base sizes: 16px nav/buttons, 24px section titles.
Card art titles use Lilita One; the placeholder wordmark uses Pacifico.

## Motion
- Cards: lift `translateY(-6px)` + shadow, 300ms; art scales 1.07–1.08
- Banners: lift 3px, art zooms 1.04
- Accordions: grid-rows 0fr→1fr, 300ms; chevron rotates 180°
- Live wins: new tile slides in from the left every ~2.6s
- Live bets: new row is inserted at the top every 0.9–2.3s (height + fade)
- Live dot pulse, card sparkle twinkle, banner lightning flashes
