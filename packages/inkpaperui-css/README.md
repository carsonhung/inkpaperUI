# inkpaperui-css

Line-art UI for Tailwind CSS v4: ink outlines on warm paper, one red accent. Sister to
[gamifiedui-css](https://www.npmjs.com/package/gamifiedui-css) (`gx-btn` there is `ip-btn`
here).

```bash
npm i inkpaperui-css tailwindcss
```

```css
@import "tailwindcss";
@import "inkpaperui-css";
@import "inkpaperui-icons";
```

```html
<body class="ip-paper" data-ip-surface="paper">
<button class="ip-btn ip-btn-primary">Order</button>
</body>
```

The stylesheet is a Tailwind v4 entry point, so Tailwind must process it (Vite or PostCSS
plugin). Live sample: [carsonhung.github.io/inkpaperUI](https://carsonhung.github.io/inkpaperUI/).
Design brief: [docs/BRIEF.md](https://github.com/carsonhung/inkpaperUI/blob/main/docs/BRIEF.md).

## Surfaces and inks

Set `data-ip-surface` on `<body>` (or any `.ip-paper` box) to pick the board. Cards, panels and
other boxed parts follow it.

| Group | `data-ip-surface` |
| --- | --- |
| Paper | `paper`, `xuan`, `grid`, `jiugong`, `vellum`, `kraft`, `ruled`, `dots`, `mizi` (米字格), `gaozhi` (原稿紙), `washi` (和紙) |
| Wood | `wood`, `pinewood`, `teak` |
| Bamboo | `bamboo`, `mat`, `weave` |
| Plastic | `gloss`, `matte`, `rib` |
| Metal | `steel`, `brushed`, `silver`, `brass`, `bronze`, `gilt` |
| Cloth | `linen`, `silk`, `canvas`, `denim`, `felt` |
| Elements | `glass`, `fire`, `water`, `wind`, `earth`, `bricks` |
| Stone | `marble`, `stone`, `ceramic`, `terracotta` |
| Nature | `cork`, `sand`, `ice`, `snow` |
| Materials | `leather`, `concrete`, `plaster`, `rust`, `wicker`, `cardboard` |

Set `data-ip-ink` to pick the pen. Ink names: `lamp`, `pine` (松煙), `brush` (毛筆), `oil` (油煙), `walnut`, `green`,
`gold` (泥金, dark enough for a light board), `silver`, `bronze`, `pastel`, `crayon`, `chalk`,
`pencil`, `sketch`, plus one ink for each surface material from `glass` to `snow` (`glass`, `fire`, `water`, `wind`,
`earth`, `bricks`, `ruled`, `marble`, `stone`, `ceramic`, `terracotta`, `cork`, `sand`, `ice`,
`denim`, `felt`, `leather`, `concrete`, `plaster`, `rust`, `wicker`, `cardboard`, `snow`).

```html
<body class="ip-paper" data-ip-surface="xuan" data-ip-ink="pine">
```

A 揮春 is `.ip-faichun`: crimson paper, words down the strip in a gold brush. Headings use
Patrick Hand, and the 揮春 uses Ma Shan Zheng. Load the fonts yourself, for example from
`@fontsource`.

## Licence

[Apache License 2.0](LICENSE). See [NOTICE](NOTICE).
