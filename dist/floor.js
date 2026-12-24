// DPTK floor.js 1.0.0
const __DP_SKIN={"skins/prose.json": "{\"glyphs\":{\"fire\":\"<path d=\\\"M50 19c8 16 21 21 19 38-1 13-10 22-22 21-16-1-23-13-18-27 2 8 8 9 10 6 6-8-7-18 11-38Z\\\"/><path d=\\\"M49 51c1 8 11 10 9 18-2 9-15 9-17 1-2-7 6-9 8-19Z\\\"/>\",\"thunder\":\"<path d=\\\"M55 18 30 54h19l-5 28 27-38H52l3-26Z\\\"/><path d=\\\"m26 25-6 10m57 29-5 11\\\"/>\",\"wind\":\"<path d=\\\"M22 42h42c19 0 17-22 5-22-9 0-12 10-6 13M18 53h50c19 0 16 24 2 24-9 0-12-10-5-13M27 64h18M26 29h16\\\"/>\",\"ice\":\"<path d=\\\"M50 19v62M23 34l54 32M23 66l54-32M40 24l10 10 10-10M40 76l10-10 10 10M23 45l14-4-3-14M77 55l-14 4 3 14M24 56l13 4-3 14M76 44l-13-4 3-14\\\"/>\",\"water\":\"<path d=\\\"M50 19c-8 16-24 29-24 42 0 29 48 29 48 0 0-13-16-26-24-42Z\\\"/><path d=\\\"M35 62c0 8 7 13 15 13M36 53c9 7 18-7 28 0\\\"/>\",\"wood\":\"<path d=\\\"M48 80V47M49 61C22 64 23 39 23 30c23 1 33 13 26 31ZM50 52C47 28 68 24 79 25c-1 20-10 30-29 27ZM37 43l12 17m18-22L50 53M31 81h38\\\"/>\",\"earth\":\"<path d=\\\"m18 71 22-43 15 27 10-15 18 31H18ZM30 71l14-20 8 13m8 7 5-13M28 80h44\\\"/>\",\"poison\":\"<path d=\\\"M41 21h18m-15 0v26L25 71c-4 7 1 10 8 10h34c7 0 12-3 8-10L56 47V21M35 58h30M41 67l18 8m0-8-18 8\\\"/><circle cx=\\\"62\\\" cy=\\\"36\\\" r=\\\"3\\\"/>\",\"metal\":\"<path d=\\\"m50 19 27 20-10 34H33L23 39l27-20Zm0 0L39 39l11 34 11-34H23m27 0H39m22 0h16M34 81h32\\\"/>\",\"sword\":\"<path d=\\\"m68 20 12 1-1 12-31 31-12-12 32-32ZM29 49l25 25M40 63 23 80l-5-5 17-17M72 28 44 56\\\"/>\",\"palm\":\"<path d=\\\"M32 54V30c0-7 8-7 8 0v17-25c0-7 8-7 8 0v25-29c0-6 8-6 8 0v29-23c0-6 8-6 8 0v29l4-9c3-7 11-3 8 4L65 75c-5 9-24 11-32 0L20 58c-5-7 3-11 8-6l6 6M44 60c10-7 18 0 14 10\\\"/>\",\"fist\":\"<path d=\\\"M30 43V28c0-6 10-6 10 0v15-19c0-6 10-6 10 0v19-17c0-6 10-6 10 0v18-12c0-6 10-6 10 0v28l-9 19H37L25 61l-3-12c-2-8 9-10 12-2l6 11h16M37 79v5h25v-5\\\"/>\",\"book\":\"<path d=\\\"M50 29c-9-7-21-8-31-5v47c12-3 21-2 31 5 10-7 19-8 31-5V24c-10-3-22-2-31 5Zm0 0v47M27 36c6-1 10 0 15 3m-15 8c6-1 10 0 15 3m-15 8c6-1 10 0 15 3m16-22c5-3 9-4 15-3M58 50c5-3 9-4 15-3m-15 14c5-3 9-4 15-3\\\"/>\",\"soul\":\"<path d=\\\"M50 18c-5 14-18 18-18 33 0 17 13 28 18 32 5-4 18-15 18-32 0-15-13-19-18-33ZM50 36v33M39 49l11 9 11-9\\\"/><path d=\\\"M24 36c-12 18-1 37 12 43m40-43c12 18 1 37-12 43\\\"/>\",\"furnace\":\"<path d=\\\"M32 38h36l-4 30H36l-4-30ZM29 38h42M38 31h24M45 31v-8h10v8M31 45H21v13h13m33-13h12v13H66M39 69l-6 12m28-12 6 12M50 46c9 9 10 13 0 19-10-6-9-10 0-19Z\\\"/>\"},\"opening\":{\"stone\":\"<svg viewBox=\\\"0 0 450 320\\\" aria-hidden=\\\"true\\\" focusable=\\\"false\\\" xmlns=\\\"http://www.w3.org/2000/svg\\\"><defs><linearGradient id=\\\"dp-obsidian\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\".88\\\" y2=\\\"1\\\" gradientUnits=\\\"objectBoundingBox\\\"><stop stop-color=\\\"#66574a\\\"/><stop offset=\\\".35\\\" stop-color=\\\"#35302b\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#171411\\\"/><\/linearGradient><linearGradient id=\\\"dp-rock-side\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#2b2119\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#0c0a09\\\"/><\/linearGradient><radialGradient id=\\\"dp-pit\\\"><stop stop-color=\\\"#f5bf72\\\" stop-opacity=\\\".26\\\"/><stop offset=\\\".55\\\" stop-color=\\\"#a44f24\\\" stop-opacity=\\\".16\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#a44f24\\\" stop-opacity=\\\"0\\\"/><\/radialGradient><filter id=\\\"dp-basalts\\\"><feTurbulence type=\\\"fractalNoise\\\" baseFrequency=\\\".18\\\" numOctaves=\\\"3\\\" seed=\\\"6\\\" result=\\\"noise\\\"/><feColorMatrix in=\\\"noise\\\" values=\\\"0 0 0 0 .88 0 0 0 0 .76 0 0 0 0 .58 1.7 0 0 0 -.77\\\"/><feComposite in2=\\\"SourceGraphic\\\" operator=\\\"in\\\"/><feBlend in2=\\\"SourceGraphic\\\" mode=\\\"soft-light\\\"/><\/filter><filter id=\\\"dp-fissure\\\"><feGaussianBlur stdDeviation=\\\"3.5\\\"/><\/filter><\/defs><ellipse cx=\\\"241\\\" cy=\\\"213\\\" rx=\\\"199\\\" ry=\\\"108\\\" fill=\\\"url(#dp-pit)\\\"/><g fill=\\\"none\\\" stroke=\\\"#b38652\\\"><ellipse cx=\\\"235\\\" cy=\\\"268\\\" rx=\\\"174\\\" ry=\\\"35\\\" opacity=\\\".33\\\"/><ellipse cx=\\\"235\\\" cy=\\\"268\\\" rx=\\\"194\\\" ry=\\\"43\\\" stroke-dasharray=\\\"1 8\\\" opacity=\\\".52\\\"/><path d=\\\"M32 268h406m-203-46v87m-143-22 29-8m232 2 33 9\\\" opacity=\\\".22\\\"/><\/g><path d=\\\"m46 280 80-20 191-13 92 21-39 35-200 7z\\\" fill=\\\"#120e0c\\\" stroke=\\\"#6e4630\\\" stroke-opacity=\\\".55\\\"/><path d=\\\"m115 248 10-22 138-15 70 21 4 27-103 33-102-15z\\\" fill=\\\"#241d18\\\" stroke=\\\"#72573a\\\" stroke-width=\\\"1.2\\\"/><path d=\\\"m125 226 112-18 96 24-112 31-106-15z\\\" fill=\\\"#534131\\\" stroke=\\\"#96643a\\\" stroke-opacity=\\\".65\\\"/><path d=\\\"m161 61 33-25 105 12 23 21 2 164-49 32-109-34-13-51z\\\" fill=\\\"url(#dp-rock-side)\\\" stroke=\\\"#816547\\\" stroke-opacity=\\\".66\\\"/><path d=\\\"m161 61 33-25 87 14 25 18-12 42-4 118-30 24-94-21-13-51z\\\" fill=\\\"url(#dp-obsidian)\\\" filter=\\\"url(#dp-basalts)\\\"/><path d=\\\"m170 73 26-24 79 13 18 12-11 31-5 115-20 19-79-18-13-44z\\\" fill=\\\"none\\\" stroke=\\\"#bb9764\\\" opacity=\\\".58\\\"/><path d=\\\"m180 79 20-17 70 10 11 11-10 29-4 100-13 17-69-18-10-34z\\\" fill=\\\"#0e0c0a\\\" fill-opacity=\\\".28\\\" stroke=\\\"#1c1711\\\" stroke-width=\\\"2\\\"/><g fill=\\\"none\\\" stroke=\\\"#8a6b4c\\\" stroke-opacity=\\\".5\\\"><path d=\\\"m196 86 65 10m-70 6 72 13m-71 7 61 12m-59 44 47 13m-45 0 55 13m-55 0 40 10\\\"/><path d=\\\"m194 36 11-5 93 17 24 21-16 3m-20 155 38 6m-91 59-12-29\\\"/><\/g><path d=\\\"M302 78l-54 48-19 4-21 26 9 14-31 22-20 39m43-75-23-12-26 9m66 13 20 16 27 2 21-9m-77-5 16 35\\\" class=\\\"prose-crack-halo\\\" fill=\\\"none\\\" stroke=\\\"#fd701e\\\" stroke-width=\\\"5\\\" filter=\\\"url(#dp-fissure)\\\"/><path d=\\\"M302 78l-54 48-19 4-21 26 9 14-31 22-20 39m43-75-23-12-26 9m66 13 20 16 27 2 21-9m-77-5 16 35\\\" fill=\\\"none\\\" stroke=\\\"#ffc375\\\" stroke-width=\\\"1.25\\\"/><path d=\\\"M58 267l18 -7 12.6 11z\\\" fill=\\\"#7b5634\\\"/><path d=\\\"M88 283l12 -11 8.399999999999999 11z\\\" fill=\\\"#332a20\\\"/><path d=\\\"M109 240l13 -15 9.1 11z\\\" fill=\\\"#332a20\\\"/><path d=\\\"M136 282l24 -7 16.799999999999997 11z\\\" fill=\\\"#7b5634\\\"/><path d=\\\"M152 261l12 -11 8.399999999999999 11z\\\" fill=\\\"#332a20\\\"/><path d=\\\"M183 292l17 -15 11.899999999999999 11z\\\" fill=\\\"#332a20\\\"/><path d=\\\"M259 263l15 -7 10.5 11z\\\" fill=\\\"#7b5634\\\"/><path d=\\\"M283 279l25 -11 17.5 11z\\\" fill=\\\"#332a20\\\"/><path d=\\\"M319 250l14 -15 9.799999999999999 11z\\\" fill=\\\"#332a20\\\"/><path d=\\\"M351 274l20 -7 14 11z\\\" fill=\\\"#7b5634\\\"/><path d=\\\"M373 231l13 -11 9.1 11z\\\" fill=\\\"#332a20\\\"/><path d=\\\"M388 278l25 -15 17.5 11z\\\" fill=\\\"#332a20\\\"/><g class=\\\"prose-embers\\\" fill=\\\"#ffb66d\\\"><circle cx=\\\"152\\\" cy=\\\"109\\\" r=\\\"1.6\\\"/><circle cx=\\\"333\\\" cy=\\\"84\\\" r=\\\"2\\\"/><circle cx=\\\"347\\\" cy=\\\"157\\\" r=\\\"1.1\\\"/><circle cx=\\\"113\\\" cy=\\\"209\\\" r=\\\"1.3\\\"/><circle cx=\\\"136\\\" cy=\\\"167\\\" r=\\\"1\\\"/><circle cx=\\\"380\\\" cy=\\\"219\\\" r=\\\"1.5\\\"/><\/g><\/svg>\",\"fire\":\"<svg viewBox=\\\"0 0 820 370\\\" aria-hidden=\\\"true\\\" focusable=\\\"false\\\" xmlns=\\\"http://www.w3.org/2000/svg\\\"><defs><radialGradient id=\\\"dp-flower-glow\\\"><stop stop-color=\\\"#74f4d1\\\" stop-opacity=\\\".43\\\"/><stop offset=\\\".42\\\" stop-color=\\\"#30a8a3\\\" stop-opacity=\\\".2\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#0f7777\\\" stop-opacity=\\\"0\\\"/><\/radialGradient><linearGradient id=\\\"dp-flower-petal\\\" x2=\\\"0\\\" y2=\\\"1\\\"><stop stop-color=\\\"#a1fbe1\\\" stop-opacity=\\\".8\\\"/><stop offset=\\\".64\\\" stop-color=\\\"#25b7b4\\\" stop-opacity=\\\".18\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#053131\\\" stop-opacity=\\\"0\\\"/><\/linearGradient><radialGradient id=\\\"dp-flower-core\\\"><stop offset=\\\".48\\\" stop-color=\\\"#071e26\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#081921\\\" stop-opacity=\\\".06\\\"/><\/radialGradient><\/defs><g transform=\\\"translate(410 181)\\\"><ellipse rx=\\\"375\\\" ry=\\\"177\\\" fill=\\\"url(#dp-flower-glow)\\\"/><g fill=\\\"none\\\" stroke=\\\"#66dec6\\\" opacity=\\\".31\\\"><ellipse rx=\\\"315\\\" ry=\\\"116\\\" transform=\\\"rotate(-14)\\\"/><ellipse rx=\\\"315\\\" ry=\\\"116\\\" transform=\\\"rotate(14)\\\"/><path d=\\\"M120 -114 C186 -136.79999999999998 226 -72.96000000000001 305 -119.7\\\"/><circle cx=\\\"305\\\" cy=\\\"-119.7\\\" r=\\\"2\\\"/><path d=\\\"M145 -76 C186 -91.2 226 -48.64 305 -79.8\\\"/><circle cx=\\\"305\\\" cy=\\\"-79.8\\\" r=\\\"3\\\"/><path d=\\\"M120 -37 C186 -44.4 226 -23.68 305 -38.85\\\"/><circle cx=\\\"305\\\" cy=\\\"-38.85\\\" r=\\\"2\\\"/><path d=\\\"M145 39 C186 46.8 226 24.96 305 40.95\\\"/><circle cx=\\\"305\\\" cy=\\\"40.95\\\" r=\\\"3\\\"/><path d=\\\"M120 76 C186 91.2 226 48.64 305 79.8\\\"/><circle cx=\\\"305\\\" cy=\\\"79.8\\\" r=\\\"2\\\"/><path d=\\\"M145 114 C186 136.79999999999998 226 72.96000000000001 305 119.7\\\"/><circle cx=\\\"305\\\" cy=\\\"119.7\\\" r=\\\"3\\\"/><g transform=\\\"scale(-1 1)\\\"><path d=\\\"M120 -114 C186 -136.79999999999998 226 -72.96000000000001 305 -119.7\\\"/><circle cx=\\\"305\\\" cy=\\\"-119.7\\\" r=\\\"2\\\"/><path d=\\\"M145 -76 C186 -91.2 226 -48.64 305 -79.8\\\"/><circle cx=\\\"305\\\" cy=\\\"-79.8\\\" r=\\\"3\\\"/><path d=\\\"M120 -37 C186 -44.4 226 -23.68 305 -38.85\\\"/><circle cx=\\\"305\\\" cy=\\\"-38.85\\\" r=\\\"2\\\"/><path d=\\\"M145 39 C186 46.8 226 24.96 305 40.95\\\"/><circle cx=\\\"305\\\" cy=\\\"40.95\\\" r=\\\"3\\\"/><path d=\\\"M120 76 C186 91.2 226 48.64 305 79.8\\\"/><circle cx=\\\"305\\\" cy=\\\"79.8\\\" r=\\\"2\\\"/><path d=\\\"M145 114 C186 136.79999999999998 226 72.96000000000001 305 119.7\\\"/><circle cx=\\\"305\\\" cy=\\\"119.7\\\" r=\\\"3\\\"/><\/g><\/g><g class=\\\"prose-fire-orbit\\\"><circle r=\\\"167\\\" fill=\\\"none\\\" stroke=\\\"#53988f\\\" stroke-dasharray=\\\"1 5\\\"/><circle r=\\\"154\\\" fill=\\\"none\\\" stroke=\\\"#69dcc4\\\" stroke-dasharray=\\\"40 203\\\"/><circle r=\\\"143\\\" fill=\\\"none\\\" stroke=\\\"#7cf1c4\\\" stroke-opacity=\\\".28\\\"/><g fill=\\\"url(#dp-flower-petal)\\\" stroke=\\\"#75fadc\\\" stroke-opacity=\\\".62\\\" stroke-width=\\\"1.1\\\"><path transform=\\\"rotate(0)\\\" d=\\\"M0 -16 Q-68 -91.79 0 -137 Q68 -91.79 0 -16Z\\\"/><path transform=\\\"rotate(40)\\\" d=\\\"M0 -16 Q-68 -91.79 0 -137 Q68 -91.79 0 -16Z\\\"/><path transform=\\\"rotate(80)\\\" d=\\\"M0 -16 Q-68 -91.79 0 -137 Q68 -91.79 0 -16Z\\\"/><path transform=\\\"rotate(120)\\\" d=\\\"M0 -16 Q-68 -91.79 0 -137 Q68 -91.79 0 -16Z\\\"/><path transform=\\\"rotate(160)\\\" d=\\\"M0 -16 Q-68 -91.79 0 -137 Q68 -91.79 0 -16Z\\\"/><path transform=\\\"rotate(200)\\\" d=\\\"M0 -16 Q-68 -91.79 0 -137 Q68 -91.79 0 -16Z\\\"/><path transform=\\\"rotate(240)\\\" d=\\\"M0 -16 Q-68 -91.79 0 -137 Q68 -91.79 0 -16Z\\\"/><path transform=\\\"rotate(280)\\\" d=\\\"M0 -16 Q-68 -91.79 0 -137 Q68 -91.79 0 -16Z\\\"/><path transform=\\\"rotate(320)\\\" d=\\\"M0 -16 Q-68 -91.79 0 -137 Q68 -91.79 0 -16Z\\\"/><\/g><g transform=\\\"rotate(20)\\\" fill=\\\"none\\\" stroke=\\\"#4c98ba\\\" stroke-opacity=\\\".55\\\"><path transform=\\\"rotate(0)\\\" d=\\\"M0 -16 Q-49 -81.74000000000001 0 -122 Q49 -81.74000000000001 0 -16Z\\\"/><path transform=\\\"rotate(40)\\\" d=\\\"M0 -16 Q-49 -81.74000000000001 0 -122 Q49 -81.74000000000001 0 -16Z\\\"/><path transform=\\\"rotate(80)\\\" d=\\\"M0 -16 Q-49 -81.74000000000001 0 -122 Q49 -81.74000000000001 0 -16Z\\\"/><path transform=\\\"rotate(120)\\\" d=\\\"M0 -16 Q-49 -81.74000000000001 0 -122 Q49 -81.74000000000001 0 -16Z\\\"/><path transform=\\\"rotate(160)\\\" d=\\\"M0 -16 Q-49 -81.74000000000001 0 -122 Q49 -81.74000000000001 0 -16Z\\\"/><path transform=\\\"rotate(200)\\\" d=\\\"M0 -16 Q-49 -81.74000000000001 0 -122 Q49 -81.74000000000001 0 -16Z\\\"/><path transform=\\\"rotate(240)\\\" d=\\\"M0 -16 Q-49 -81.74000000000001 0 -122 Q49 -81.74000000000001 0 -16Z\\\"/><path transform=\\\"rotate(280)\\\" d=\\\"M0 -16 Q-49 -81.74000000000001 0 -122 Q49 -81.74000000000001 0 -16Z\\\"/><path transform=\\\"rotate(320)\\\" d=\\\"M0 -16 Q-49 -81.74000000000001 0 -122 Q49 -81.74000000000001 0 -16Z\\\"/><\/g><\/g><circle r=\\\"104\\\" fill=\\\"url(#dp-flower-core)\\\" stroke=\\\"#60a99c\\\" stroke-opacity=\\\".22\\\"/><circle r=\\\"98\\\" fill=\\\"none\\\" stroke=\\\"#a0ffdf\\\" stroke-opacity=\\\".55\\\" stroke-dasharray=\\\"2 9\\\"/><g fill=\\\"#9affdd\\\" opacity=\\\".84\\\"><circle cx=\\\"-252\\\" cy=\\\"-41\\\" r=\\\"2.5\\\"/><circle cx=\\\"236\\\" cy=\\\"80\\\" r=\\\"2.5\\\"/><circle cx=\\\"124\\\" cy=\\\"-115\\\" r=\\\"2\\\"/><circle cx=\\\"-169\\\" cy=\\\"57\\\" r=\\\"2\\\"/><circle cx=\\\"83\\\" cy=\\\"145\\\" r=\\\"2\\\"/><\/g><\/g><\/svg>\",\"sky\":\"<svg viewBox=\\\"0 0 870 268\\\" aria-hidden=\\\"true\\\" focusable=\\\"false\\\" xmlns=\\\"http://www.w3.org/2000/svg\\\"><defs><linearGradient id=\\\"dp-ink-air\\\" x2=\\\"0\\\" y2=\\\"1\\\"><stop stop-color=\\\"#fffdf2\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#e4e9e1\\\"/><\/linearGradient><linearGradient id=\\\"dp-ink-fog\\\" x2=\\\"0\\\" y2=\\\"1\\\"><stop stop-color=\\\"#f2f3e9\\\" stop-opacity=\\\".95\\\"/><stop offset=\\\".47\\\" stop-color=\\\"#f7f5ec\\\" stop-opacity=\\\".65\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#f5f3eb\\\" stop-opacity=\\\"0\\\"/><\/linearGradient><linearGradient id=\\\"dp-ink-river\\\" x2=\\\"0\\\" y2=\\\"1\\\"><stop stop-color=\\\"#b2c1be\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#f5f3eb\\\"/><\/linearGradient><\/defs><rect width=\\\"870\\\" height=\\\"268\\\" fill=\\\"url(#dp-ink-air)\\\"/><circle cx=\\\"688\\\" cy=\\\"70\\\" r=\\\"31\\\" fill=\\\"#c96042\\\" opacity=\\\".75\\\"/><path d=\\\"M0 137 67 123 105 117 167 76 190 71 229 101 264 114 306 92 351 63 421 121 480 105 544 69 603 40 625 65 648 68 698 116 746 96 788 119 870 131V242H0Z\\\" fill=\\\"#b7c5c5\\\"/><path d=\\\"M0 172 69 161 132 139 188 101 210 96 252 138 314 161 364 144 401 118 446 102 497 139 527 131 565 105 586 110 632 148 699 157 754 116 792 102 821 129 870 149V244H0Z\\\" fill=\\\"#8ca7ad\\\"/><path d=\\\"M0 145Q158 120 342 160T648 138T870 141V189Q751 159 586 184T253 175T0 179Z\\\" fill=\\\"url(#dp-ink-fog)\\\"/><path d=\\\"M0 192 68 184 105 164 145 152 183 170 258 180 312 174 365 150 396 163 420 154 463 180 527 187 575 164 621 144 652 155 684 174 733 183 787 168 839 150 870 162V254H0Z\\\" fill=\\\"#698891\\\"/><path d=\\\"M0 238 54 208 95 190 136 191 174 181 217 208 265 219 335 224 405 216 458 203 526 228 577 214 638 196 678 203 720 221 797 217 870 204V268H0Z\\\" fill=\\\"#3a5662\\\"/><g fill=\\\"none\\\" stroke=\\\"#dce7df\\\" stroke-opacity=\\\".55\\\"><path d=\\\"M143 136l45-35 22-5 42 42m112 6 37-26 45-16m132 51 43-9 31 11m68 29 63-17 55-17\\\"/><path d=\\\"M18 235l43-24 49-20m85 7 21 10 49 11m379-21 34 5 42 18m-85-17 15 8 23 4\\\"/><\/g><path d=\\\"M337 268q-17-16 29-24l123-18q60-10 75-28-1 14-39 26l-106 25q-25 9 7 19z\\\" fill=\\\"url(#dp-ink-river)\\\"/><path d=\\\"M64 207l12-25 14 22m-4 1 10-18 12 15m-43 6h29m667 7 9-20 12 19m-2 1 10-16 9 16\\\" fill=\\\"#263f47\\\" stroke=\\\"#263f47\\\" stroke-linecap=\\\"round\\\" stroke-width=\\\"2\\\"/><g fill=\\\"none\\\" stroke=\\\"#324954\\\" stroke-width=\\\"1.15\\\" stroke-linecap=\\\"round\\\"><path d=\\\"M370 62q4-3 9 1 3-5 8-4m12-4q4-3 8 1 4-5 8-3m15 8q3-2 6 1 3-3 7-3\\\"/><\/g><\/svg>\"},\"skill\":{\"stone\":\"<svg viewBox=\\\"0 0 100 100\\\" aria-hidden=\\\"true\\\" focusable=\\\"false\\\" xmlns=\\\"http://www.w3.org/2000/svg\\\"><path d=\\\"M47 9l36 12 8 54-39 15-40-15 7-50z\\\" fill=\\\"#4a3c2c\\\" stroke=\\\"#ad8651\\\"/><path d=\\\"M47 17l30 11 6 42-32 13-32-13 6-39z\\\" fill=\\\"#25201a\\\" stroke=\\\"#796040\\\"/><path d=\\\"m74 24-19 18 7 5-20 15 5 9-20 9\\\" fill=\\\"none\\\" stroke=\\\"#ff9e51\\\"/><\/svg>\",\"fire\":\"<svg viewBox=\\\"0 0 100 100\\\" aria-hidden=\\\"true\\\" focusable=\\\"false\\\" xmlns=\\\"http://www.w3.org/2000/svg\\\"><g transform=\\\"translate(50 50)\\\" fill=\\\"none\\\" stroke=\\\"#78ebd3\\\"><circle r=\\\"46\\\" stroke-dasharray=\\\"1 4\\\"/><circle r=\\\"39\\\" opacity=\\\".46\\\"/><circle r=\\\"32\\\" opacity=\\\".76\\\"/><g opacity=\\\".28\\\" transform=\\\"scale(.32)\\\"><path transform=\\\"rotate(0)\\\" d=\\\"M0 -16 Q-54 -79.06 0 -118 Q54 -79.06 0 -16Z\\\"/><path transform=\\\"rotate(40)\\\" d=\\\"M0 -16 Q-54 -79.06 0 -118 Q54 -79.06 0 -16Z\\\"/><path transform=\\\"rotate(80)\\\" d=\\\"M0 -16 Q-54 -79.06 0 -118 Q54 -79.06 0 -16Z\\\"/><path transform=\\\"rotate(120)\\\" d=\\\"M0 -16 Q-54 -79.06 0 -118 Q54 -79.06 0 -16Z\\\"/><path transform=\\\"rotate(160)\\\" d=\\\"M0 -16 Q-54 -79.06 0 -118 Q54 -79.06 0 -16Z\\\"/><path transform=\\\"rotate(200)\\\" d=\\\"M0 -16 Q-54 -79.06 0 -118 Q54 -79.06 0 -16Z\\\"/><path transform=\\\"rotate(240)\\\" d=\\\"M0 -16 Q-54 -79.06 0 -118 Q54 -79.06 0 -16Z\\\"/><path transform=\\\"rotate(280)\\\" d=\\\"M0 -16 Q-54 -79.06 0 -118 Q54 -79.06 0 -16Z\\\"/><path transform=\\\"rotate(320)\\\" d=\\\"M0 -16 Q-54 -79.06 0 -118 Q54 -79.06 0 -16Z\\\"/><\/g><path d=\\\"M-50 0h15M50 0H35M0-50v14M0 50V36\\\" stroke-width=\\\"2\\\"/><\/g><\/svg>\",\"sky\":\"<svg viewBox=\\\"0 0 100 100\\\" aria-hidden=\\\"true\\\" focusable=\\\"false\\\" xmlns=\\\"http://www.w3.org/2000/svg\\\"><path d=\\\"M12 67q19-48 72-39-26 1-39 20 24-17 46-10-21 4-30 15 16-7 27-1-32 17-61 28z\\\" fill=\\\"#b7c9c9\\\"/><path d=\\\"M8 76q31-18 74-17M20 82q26-13 58-15\\\" fill=\\\"none\\\" stroke=\\\"#789399\\\" stroke-dasharray=\\\"3 4\\\"/><\/svg>\"},\"scene\":{\"stone\":\"<svg viewBox=\\\"0 0 240 50\\\" aria-hidden=\\\"true\\\" focusable=\\\"false\\\" xmlns=\\\"http://www.w3.org/2000/svg\\\"><path d=\\\"M0 21h76l8-5 22 7 11-4 17 18 7-21 15 6 12-3h72\\\" fill=\\\"none\\\" stroke=\\\"#f3a45b\\\" stroke-width=\\\"1.6\\\"/><path d=\\\"M0 25h76l9-5 19 6 11-2 21 20 7-24 13 6 15-3h69\\\" fill=\\\"none\\\" stroke=\\\"#8e522e\\\"/><path d=\\\"M136 8l4-5 4 5-4 5z\\\" fill=\\\"#f6c78c\\\"/><\/svg>\",\"fire\":\"<svg viewBox=\\\"0 0 240 50\\\" aria-hidden=\\\"true\\\" focusable=\\\"false\\\" xmlns=\\\"http://www.w3.org/2000/svg\\\"><g fill=\\\"none\\\" stroke=\\\"#59c9b8\\\"><path d=\\\"M0 28c56-30 74 8 110 0m20 0c40-10 56 22 110-1M7 23c38-18 76-10 99 1m28 0c24 9 57 17 98 1\\\" opacity=\\\".53\\\"/><g transform=\\\"translate(120 27) scale(.18)\\\" fill=\\\"#113d40\\\"><path transform=\\\"rotate(0)\\\" d=\\\"M0 -16 Q-49 -75.04 0 -112 Q49 -75.04 0 -16Z\\\"/><path transform=\\\"rotate(40)\\\" d=\\\"M0 -16 Q-49 -75.04 0 -112 Q49 -75.04 0 -16Z\\\"/><path transform=\\\"rotate(80)\\\" d=\\\"M0 -16 Q-49 -75.04 0 -112 Q49 -75.04 0 -16Z\\\"/><path transform=\\\"rotate(120)\\\" d=\\\"M0 -16 Q-49 -75.04 0 -112 Q49 -75.04 0 -16Z\\\"/><path transform=\\\"rotate(160)\\\" d=\\\"M0 -16 Q-49 -75.04 0 -112 Q49 -75.04 0 -16Z\\\"/><path transform=\\\"rotate(200)\\\" d=\\\"M0 -16 Q-49 -75.04 0 -112 Q49 -75.04 0 -16Z\\\"/><path transform=\\\"rotate(240)\\\" d=\\\"M0 -16 Q-49 -75.04 0 -112 Q49 -75.04 0 -16Z\\\"/><path transform=\\\"rotate(280)\\\" d=\\\"M0 -16 Q-49 -75.04 0 -112 Q49 -75.04 0 -16Z\\\"/><path transform=\\\"rotate(320)\\\" d=\\\"M0 -16 Q-49 -75.04 0 -112 Q49 -75.04 0 -16Z\\\"/><\/g><circle cx=\\\"120\\\" cy=\\\"27\\\" r=\\\"16\\\" stroke-dasharray=\\\"2 4\\\"/><\/g><\/svg>\",\"sky\":\"<svg viewBox=\\\"0 0 240 50\\\" aria-hidden=\\\"true\\\" focusable=\\\"false\\\" xmlns=\\\"http://www.w3.org/2000/svg\\\"><path d=\\\"M0 46l40-18 18 2 17-11 23 12 17-9 35-6 25 12 17-9 29 15 19 3v11H0z\\\" fill=\\\"#a7bdbb\\\"/><path d=\\\"M0 47l30-10 23 4 30-11 19 9 39-11 32 8 23-3 44 11v5H0z\\\" fill=\\\"#668995\\\"/><circle cx=\\\"172\\\" cy=\\\"14\\\" r=\\\"10\\\" fill=\\\"#bf5d45\\\" opacity=\\\".77\\\"/><\/svg>\"},\"css\":\" :host{display:block;max-width:100%;white-space:normal}*,*::before,*::after{box-sizing:border-box}h1,h2,p{margin:0}\\n.fd-glyph-art{fill:none;stroke:var(--fd-ac);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}\\n[data-gallery]{cursor:pointer}[data-original-name]{object-position:50% 23%}\\n.prose-verdict{border-block:1px solid var(--read-edge);color:var(--read-ink);padding:8px 4px;font:14px/1.7 var(--read-serif)}.prose-verdict summary{color:var(--read-accent);cursor:pointer}.prose-verdict dl{display:grid;grid-template-columns:max-content 1fr;gap:3px 12px}.prose-verdict dd{margin:0}.prose-verdict dt{color:var(--read-muted)}\\n[data-reader] {\\n  --read-serif:\\\"Noto Serif SC\\\",\\\"Songti SC\\\",\\\"SimSun\\\",serif;\\n  --read-display:\\\"STKaiti\\\",\\\"KaiTi\\\",\\\"Noto Serif SC\\\",serif;\\n  --read-sans:\\\"Microsoft YaHei\\\",sans-serif;\\n  background:var(--read-outside);\\n}\\n[data-reader] .demo-bar[hidden]{display:none}\\n[data-reader] .stage{position:relative;max-width:1080px;height:100%;background:var(--read-paper);border-inline:1px solid var(--read-edge)}\\n.prose-toolbar{flex:none;display:flex;align-items:center;justify-content:space-between;min-height:54px;padding:8px clamp(13px,4vw,43px);gap:12px;border-bottom:1px solid var(--read-edge);background:var(--read-paper);color:var(--read-ink)}\\n.prose-brand,.prose-toolbar button{display:flex;align-items:center;gap:10px}\\n.prose-brand>span{display:grid;place-items:center;width:24px;height:25px;border:1px solid currentColor;color:var(--read-accent);font:19px/1 var(--read-display)}\\n.prose-brand b{font:600 18px/1.4 var(--read-serif);letter-spacing:.14em}\\n.prose-brand i{height:14px;border-left:1px solid var(--read-edge)}\\n.prose-brand small{color:var(--read-muted);font:11px var(--read-sans)}\\n.prose-toolbar button{min-height:34px;padding:5px 10px;border:1px solid var(--read-edge);color:var(--read-muted);font:11px var(--read-sans);gap:7px}\\n.prose-toolbar button:hover,.prose-toolbar button:focus-visible{border-color:var(--read-accent);color:var(--read-ink)}\\n.prose-toolbar button i{width:6px;height:6px;background:var(--read-accent);transform:rotate(45deg)}\\n.prose-toolbar button b{color:var(--read-ink)}\\n.prose-toolbar button span{border-left:1px solid var(--read-edge);padding-left:7px}\\n.prose-reader{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--read-edge) var(--read-paper);font:16px/1.9 var(--read-serif);color:var(--read-ink);outline-offset:-2px}\\n.prose-reader:focus-visible{outline:1px solid var(--read-accent)}\\n.prose-volume{max-width:1000px;margin:auto;padding:24px clamp(12px,3vw,34px) 42px}\\n.prose-opening{position:relative;isolation:isolate;min-width:0;overflow:hidden}\\n.prose-opening-art{pointer-events:none}\\n.prose-opening-art svg,.prose-scene-art svg{display:block;width:100%;height:100%}\\n.prose-opening-copy,.prose-imprint{min-width:0;z-index:1}\\n.prose-opening h1{font:500 clamp(38px,7vw,74px)/1.1 var(--read-display);overflow-wrap:anywhere}\\n.prose-kicker,.prose-imprint{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;font:11px/1.65 var(--read-sans);color:var(--read-muted)}\\n.prose-act{font:14px/1.65 var(--read-serif);color:var(--read-muted)}\\n.prose-flow{max-width:688px;margin:25px auto 0;display:grid;gap:18px;min-width:0}\\n.prose-flow>*{min-width:0}\\n.prose-narration{color:var(--read-ink);line-height:2.05;overflow-wrap:anywhere}\\n.prose-speech{--voice:var(--read-secondary);max-width:92%;justify-self:start;min-width:0}\\n.prose-speech.is-player{justify-self:end;--voice:var(--read-accent)}\\n.prose-avatar{position:relative;display:grid;place-items:center;width:36px;height:38px;color:var(--voice);font:22px/1 var(--read-display)}\\n.prose-avatar img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\\n.prose-dialogue{min-width:0;display:grid;justify-items:start}\\n.is-player .prose-dialogue{justify-items:end}\\n.prose-speaker{font:600 12px/1.5 var(--read-sans);color:var(--voice)}\\n.prose-bubble{font:16px/1.78 var(--read-serif);color:var(--read-ink);overflow-wrap:anywhere;min-width:0}\\n.prose-skill{position:relative;isolation:isolate;min-width:0;color:var(--read-ink)}\\n.prose-skill-copy{min-width:0}\\n.prose-skill-line,.prose-skill-rank{font:11px/1.55 var(--read-sans);color:var(--read-muted)}\\n.prose-skill h2{font:500 32px/1.22 var(--read-display);overflow-wrap:anywhere}\\n.prose-skill-copy p{font:14px/1.85 var(--read-serif);color:var(--read-muted)}\\n.prose-skill-seal{position:relative;display:grid;place-items:center;width:84px;height:84px;--fd-ac:var(--read-accent)}\\n.prose-skill-seal>svg:first-child{position:absolute;inset:0;width:100%;height:100%}\\n.prose-skill-seal .fd-glyph{width:62%;height:62%;z-index:1}\\n.prose-skill-seal .fd-orbit,.prose-skill-seal .fd-glyph-progress,.prose-skill-seal .fd-glyph-corners{display:none}\\n.prose-scene{margin-top:8px}\\n.prose-scene-line h2{font:500 18px/1.55 var(--read-display);overflow-wrap:anywhere}\\n.prose-scene-line>span,.prose-mood{font:11px var(--read-sans);color:var(--read-muted)}\\n.prose-scene-line{margin-bottom:12px}\\n[data-reader] #dp{z-index:2}\\n[data-reader] .panel{max-height:calc(100dvh - 132px)}\\n[data-reader] #dp[data-open=\\\"false\\\"] .panel{visibility:hidden}\\n.large .prose-reader,.large .prose-bubble{font-size:18px}\\n\\n/* Ma thạch bi: bia khắc, phiến đá cắt cạnh, vết nứt hàn vàng. */\\n[data-reader=stone] {\\n  --read-paper:#181512;--read-outside:#0f0d0b;--read-edge:#4a3e31;\\n  --read-ink:#eee4d3;--read-muted:#bcae95;--read-accent:#ecc185;--read-secondary:#c6c09f;\\n}\\n[data-reader=stone] .prose-reader{background:radial-gradient(ellipse at 80% 0,#33241977,transparent 57%),var(--read-paper)}\\n[data-reader=stone] .prose-opening{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);grid-template-rows:1fr auto;min-height:290px;border-top:1px solid #735536;border-bottom:3px solid #36271d;background:linear-gradient(90deg,#211a14,#201711 56%,#110d0b),#201710}\\n[data-reader=stone] .prose-opening::before{content:'';position:absolute;inset:7px;border:1px solid #77543570;pointer-events:none}\\n[data-reader=stone] .prose-opening::after{content:'';position:absolute;inset:0;background:var(--grain);opacity:.18;z-index:-1;pointer-events:none}\\n[data-reader=stone] .prose-opening-copy{align-self:center;padding:32px 0 18px clamp(20px,6.1vw,70px)}\\n[data-reader=stone] .prose-kicker{gap:6px 12px}\\n[data-reader=stone] .prose-part{padding-left:8px;border-left:2px solid #cb904e;color:#e9c78e}\\n[data-reader=stone] .prose-opening h1{color:#ffebba;letter-spacing:.14em;margin:13px 0 12px;text-shadow:0 2px #774723,0 0 35px #c0753f52}\\n[data-reader=stone] .prose-act{color:#cfbfa2;letter-spacing:.10em}\\n[data-reader=stone] .prose-imprint{grid-column:1;grid-row:2;padding:0 0 32px clamp(20px,6.1vw,70px)}\\n[data-reader=stone] .prose-imprint time{padding-top:6px;border-top:1px solid #8d6843;color:#e7be84}\\n[data-reader=stone] .prose-opening-art{grid-column:2;grid-row:1/3;height:100%;min-height:0;position:absolute;inset:0}\\n[data-reader=stone] .prose-narration{text-indent:2em}\\n[data-reader=stone] .prose-speech{display:flex;gap:10px;align-items:start}\\n[data-reader=stone] .prose-speech.is-player{flex-direction:row-reverse}\\n[data-reader=stone] .prose-avatar{background:linear-gradient(135deg,#8d6c41,#262019);border:2px ridge #a38155;box-shadow:0 4px 10px #100b085c;clip-path:polygon(6px 0,100% 0,100% calc(100% - 6px),calc(100% - 6px) 100%,0 100%,0 6px)}\\n[data-reader=stone] .prose-dialogue{gap:4px}\\n[data-reader=stone] .prose-bubble{padding:9px 16px;background:linear-gradient(150deg,#362a20,#211c18);border-block:1px solid #68543c;box-shadow:inset 2px 0 #b59864,inset 0 -4px #13100e66;clip-path:polygon(0 0,calc(100% - 7px) 0,100% 7px,100% 100%,7px 100%,0 calc(100% - 7px))}\\n[data-reader=stone] .is-player .prose-bubble{box-shadow:inset -2px 0 #bf9052,inset 0 -4px #13100e66}\\n[data-reader=stone] .prose-skill{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:14px;border-block:1px solid #72583a;padding:13px 15px;background:linear-gradient(110deg,#362a1d,#201a15 75%);box-shadow:inset 0 3px #19110e,inset 0 -3px #100f0d;clip-path:polygon(0 8px,9px 0,100% 0,100% calc(100% - 8px),calc(100% - 9px) 100%,0 100%)}\\n[data-reader=stone] .prose-skill::before{content:'';position:absolute;inset:4px 0;z-index:-1;background:var(--grain);opacity:.2}\\n[data-reader=stone] .prose-skill-copy{border-left:1px solid #6c543a;padding-left:14px}\\n[data-reader=stone] .prose-skill h2{margin:5px 0;color:#f6dbad;text-shadow:0 2px #442716}\\n[data-reader=stone] .prose-skill-rank{writing-mode:vertical-rl;align-self:stretch;display:grid;place-items:center;letter-spacing:.13em;padding:8px 6px;border:1px solid #9a673d;background:#301c14;color:#f2c28b}\\n[data-reader=stone] .prose-scene-line{display:grid;grid-template-columns:minmax(0,1fr) minmax(80px,36%);column-gap:16px;align-items:center;padding:9px 15px;background:linear-gradient(90deg,#291f17,#201813);border-top:1px solid #61472e;color:#dfba84}\\n[data-reader=stone] .prose-scene-art{grid-column:2;grid-row:1/4;height:29px;filter:drop-shadow(0 0 4px #e9793b90)}\\n[data-reader=stone] .prose-crack-halo{animation:read-ember 4.8s ease-in-out infinite alternate}\\n@keyframes read-ember{from{opacity:.54}to{opacity:1}}\\n\\n/* Dị hỏa: hoa sen lửa ở giữa, kinh mạch xoáy nối lời thoại, đấu kỹ và chuyển cảnh. */\\n[data-reader=fire] {\\n  --read-paper:#081820;--read-outside:#050f15;--read-edge:#1e454e;\\n  --read-ink:#e4f0ed;--read-muted:#a2c8c6;--read-accent:#82f7db;--read-secondary:#c6b4f5;\\n}\\n[data-reader=fire] .prose-toolbar{background:#0d2029}\\n[data-reader=fire] .prose-brand>span,[data-reader=fire] .prose-toolbar button{border-radius:99px}\\n[data-reader=fire] .prose-reader{background:radial-gradient(ellipse at 50% 0,#133a4080,transparent 65%),var(--read-paper)}\\n[data-reader=fire] .prose-opening{min-height:clamp(290px,32vw,350px);display:grid;place-items:center;text-align:center;border-block:1px solid #41867f;background:radial-gradient(ellipse at 50% 50%,#103541,#07161f 73%);margin-inline:clamp(0px,2vw,22px)}\\n[data-reader=fire] .prose-opening-art{position:absolute;inset:-6px -8px}\\n[data-reader=fire] .prose-opening-copy{max-width:min(100%,15rem);align-self:center;padding:4px 12px}\\n[data-reader=fire] .prose-kicker{justify-content:center;flex-direction:column;gap:2px;color:#baf4e6}\\n[data-reader=fire] .prose-chapter{color:#9ac6cb;font-size:10px}\\n[data-reader=fire] .prose-opening h1{font-size:clamp(34px,6vw,59px);color:#e4fff4;text-shadow:0 0 14px #5fffd388,0 0 36px #25bdba70;margin:5px 0 7px}\\n[data-reader=fire] .prose-act{color:#b3e7d6;font-size:11px;letter-spacing:.05em}\\n[data-reader=fire] .prose-imprint{position:absolute;inset:auto 20px 13px;justify-content:space-between;color:#a0d1cf;border-top:1px solid #4378795c;padding-top:6px}\\n[data-reader=fire] .prose-fire-orbit{transform-origin:0 0;animation:read-orbit 35s linear infinite}\\n@keyframes read-orbit{to{transform:rotate(360deg)}}\\n[data-reader=fire] .prose-flow{gap:17px}\\n[data-reader=fire] .prose-speech{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;column-gap:9px}\\n[data-reader=fire] .prose-speech.is-player{grid-template-columns:minmax(0,1fr) auto}\\n[data-reader=fire] .is-player .prose-avatar{grid-column:2;grid-row:1}\\n[data-reader=fire] .is-player .prose-dialogue{grid-column:1;grid-row:1}\\n[data-reader=fire] .prose-avatar{width:40px;height:40px;border:1px solid currentColor;border-radius:50%;background:radial-gradient(circle,#1c5260,#0c2632);box-shadow:0 0 14px color-mix(in srgb,var(--voice) 22%,transparent)}\\n[data-reader=fire] .prose-avatar img{border-radius:inherit}\\n[data-reader=fire] .prose-avatar::before{content:'';position:absolute;inset:3px;border:1px dashed currentColor;opacity:.45;border-radius:inherit;z-index:1;pointer-events:none}\\n[data-reader=fire] .prose-dialogue{gap:5px}\\n[data-reader=fire] .prose-bubble{padding:8px 17px;border-radius:0 18px 18px 13px;border:1px solid color-mix(in srgb,var(--voice) 33%,#132733);background:radial-gradient(ellipse at 0 40%,color-mix(in srgb,var(--voice) 15%,#0c1b28),#0c1b28 75%)}\\n[data-reader=fire] .is-player .prose-bubble{border-radius:18px 0 13px 18px;background:radial-gradient(ellipse at 100% 40%,#184248,#0c1d2b 78%)}\\n[data-reader=fire] .prose-skill{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto 1fr;column-gap:16px;margin-inline:7px;padding:12px 16px;border-inline:1px solid #5bbaa3;border-radius:31px 5px;background:radial-gradient(ellipse at 20% 60%,#194549,#0a1d29 64%);box-shadow:inset 0 1px #346269,inset 0 -1px #234951}\\n[data-reader=fire] .prose-skill::before{content:'';position:absolute;inset:5px;border:1px solid #51cdb133;border-radius:26px 3px;pointer-events:none}\\n[data-reader=fire] .prose-skill-seal{grid-row:1/3;align-self:center;filter:drop-shadow(0 0 5px #5bedd477)}\\n[data-reader=fire] .prose-skill-rank{grid-column:2;grid-row:1;justify-self:start;color:#a0f6dc;font-size:10px;border-radius:20px;padding:2px 9px;background:#1a4048;border:1px solid #45847e;margin-bottom:5px}\\n[data-reader=fire] .prose-skill-copy{grid-column:2;grid-row:2}\\n[data-reader=fire] .prose-skill h2{color:#e3fff9;margin:3px 0;text-shadow:0 0 13px #6df7d061}\\n[data-reader=fire] .prose-scene-line{display:grid;justify-items:center;gap:4px;color:#a8eee2;text-align:center}\\n[data-reader=fire] .prose-scene-art{width:min(100%,300px);height:46px;margin-bottom:2px}\\n[data-reader=fire] .prose-skill[data-arrival] .prose-skill-seal{animation:read-flare .9s ease-out both}\\n@keyframes read-flare{35%{filter:drop-shadow(0 0 13px #80fbdb) brightness(1.4);transform:scale(1.055)}}\\n/* Thương khung: đề bạt phía trên, sơn thủy phía dưới, ấn son dẫn đọc. */\\n[data-reader=sky] {\\n  --read-paper:#f7f5ed;--read-outside:#e3e9e6;--read-edge:#c6ceca;\\n  --read-ink:#2c4047;--read-muted:#546972;--read-accent:#3f6776;--read-secondary:#9b503a;\\n}\\n[data-reader=sky] .prose-brand>span{color:#974936;outline:1px solid #984b3438;outline-offset:2px}\\n[data-reader=sky] .prose-toolbar button{border:0;border-bottom:1px solid var(--read-edge)}\\n[data-reader=sky] .prose-reader{background:linear-gradient(#fffdf5b0,transparent 340px),var(--read-paper)}\\n[data-reader=sky] .prose-opening{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;border-top:2px solid #708891;border-bottom:1px solid #7a929b;background:#faf8ef}\\n[data-reader=sky] .prose-opening-copy{padding:21px 0 9px clamp(15px,4vw,46px)}\\n[data-reader=sky] .prose-kicker{color:#556c75;gap:6px 9px}\\n[data-reader=sky] .prose-kicker .prose-part{font-weight:600}\\n[data-reader=sky] .prose-chapter{border-left:1px solid #a4b2ad;padding-left:9px}\\n[data-reader=sky] .prose-opening h1{color:#223c4b;letter-spacing:.12em;font-size:clamp(42px,6vw,66px);margin:7px 0 5px}\\n[data-reader=sky] .prose-act{letter-spacing:.11em}\\n[data-reader=sky] .prose-imprint{justify-content:end;align-content:end;gap:5px 12px;padding:15px clamp(15px,4vw,42px) 13px;color:#536b74;text-align:right;max-width:310px}\\n[data-reader=sky] .prose-imprint time{color:#823e2c}\\n[data-reader=sky] .prose-opening-art{grid-row:2;grid-column:1/-1;height:clamp(122px,19vw,220px);width:100%}\\n[data-reader=sky] .prose-opening-art svg{overflow:hidden;object-fit:cover}\\n[data-reader=sky] .prose-flow{margin-top:28px;gap:23px}\\n[data-reader=sky] .prose-narration{letter-spacing:.08em}\\n[data-reader=sky] .prose-flow>.prose-narration:first-child::first-letter{font:650 1.32em var(--read-display);color:#9b503a}\\n[data-reader=sky] .prose-speech{display:flex;align-items:baseline;gap:9px}\\n[data-reader=sky] .prose-speech.is-player{flex-direction:row-reverse}\\n[data-reader=sky] .prose-avatar{flex:none;width:25px;height:25px;margin-top:4px;align-self:start;background:#f4ebe1;color:#954c36;border:2px double #9c5644;font:650 15px/1 var(--read-display);transform:rotate(-3deg)}\\n[data-reader=sky] .is-player .prose-avatar{transform:rotate(3deg);background:#e5edeb;color:#3e6574;border-color:#6f8f98}\\n[data-reader=sky] .prose-dialogue{gap:4px}\\n[data-reader=sky] .prose-speaker{font:600 13px/1.5 var(--read-display);align-self:end;letter-spacing:.14em}\\n[data-reader=sky] .prose-bubble{position:relative;padding:7px 14px 9px 24px;background:linear-gradient(90deg,#eaeae1,#faf7ee);border-top:1px solid #c8cfcb}\\n[data-reader=sky] .prose-bubble::before{content:'“';position:absolute;left:7px;top:3px;color:var(--voice);line-height:1.3;font-size:23px}\\n[data-reader=sky] .is-player .prose-bubble{padding:7px 24px 9px 14px;background:linear-gradient(-90deg,#e1eae8,#faf7ee)}\\n[data-reader=sky] .is-player .prose-bubble::before{content:'”';left:auto;right:7px}\\n[data-reader=sky] .prose-skill{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto;column-gap:12px;align-items:center;border-block:1px solid #98afb0;padding:12px 19px;background:linear-gradient(90deg,#f1f1e7,#e4ece7)}\\n[data-reader=sky] .prose-skill::before{content:'';position:absolute;inset:3px 0;border-block:1px solid #8da7ad3c;pointer-events:none}\\n[data-reader=sky] .prose-skill-seal{grid-row:1/3;grid-column:2;--fd-ac:#416d7a}\\n[data-reader=sky] .prose-skill-copy{grid-row:2;grid-column:1}\\n[data-reader=sky] .prose-skill h2{margin:4px 0;color:#2e4d5f}\\n[data-reader=sky] .prose-skill-rank{grid-column:1;grid-row:1;justify-self:start;color:#8a3d2a;border:1px solid #af725b;padding:1px 5px;font-family:var(--read-serif)}\\n[data-reader=sky] .prose-skill[data-arrival] .prose-skill-rank{animation:read-seal .6s ease-out both}\\n@keyframes read-seal{from{opacity:.52;transform:translateY(-5px)}}\\n[data-reader=sky] .prose-scene-line{display:grid;grid-template-columns:minmax(0,1fr) minmax(85px,40%);align-items:end;padding:0 0 0 12px;border-bottom:1px solid #9cafb2;border-left:3px solid #b0644b;color:#365167}\\n[data-reader=sky] .prose-scene-art{grid-row:1/4;grid-column:2;height:50px;max-width:220px;justify-self:end}\\n[data-reader=sky] .prose-scene-line h2{margin:0 0 7px}\\n\\n[data-reader=stone] .dk-realm[title^=\\\"Đấu Chi Lực\\\"] .dk-realm-g{white-space:nowrap;font-size:23px}\\n[data-reader]:not([data-motion=full]) .prose-fire-orbit,\\n[data-reader]:not([data-motion=full]) .prose-crack-halo,\\n[data-reader]:not([data-motion=full]) .prose-skill[data-arrival] *{animation:none}\\n@media(max-width:600px){\\n  .prose-toolbar{min-height:46px;padding:5px 11px}\\n  .prose-brand,.prose-toolbar button{gap:6px}\\n  .prose-brand b{font-size:15px}\\n  .prose-volume{padding:12px 11px 32px}\\n  .prose-reader,.prose-bubble{font-size:15px}\\n  .prose-flow{gap:15px;padding-inline:3px;margin-top:17px}\\n  .prose-skill h2{font-size:27px}\\n  .prose-skill-copy p{font-size:13px}\\n  .prose-skill-seal{width:61px;height:61px}\\n  .prose-opening-copy .prose-act{font-size:12px}\\n  [data-reader=stone] .prose-opening{min-height:218px;grid-template-columns:minmax(0,1.17fr) minmax(0,.83fr)}\\n  [data-reader=stone] .prose-opening-copy{padding:17px 0 13px 17px}\\n  [data-reader=stone] .prose-imprint{padding:0 0 17px 17px;gap:3px 8px}\\n  [data-reader=stone] .prose-opening-art{inset:8px -41% -5px -21%}\\n  [data-reader=stone] .prose-skill{gap:7px;padding:10px 9px}\\n  [data-reader=stone] .prose-skill-copy{padding-left:8px}\\n  [data-reader=stone] .prose-skill-rank{padding:4px 3px;font-size:10px}\\n  [data-reader=fire] .prose-opening{min-height:273px;margin:0}\\n  [data-reader=fire] .prose-opening-art{inset:-5px -40%;height:100%}\\n  [data-reader=fire] .prose-imprint{inset:auto 12px 6px}\\n  [data-reader=fire] .prose-opening h1{font-size:41px}\\n  [data-reader=fire] .prose-opening-copy{max-width:200px}\\n  [data-reader=fire] .prose-skill{gap:8px;margin-inline:3px;padding:11px 12px}\\n  [data-reader=sky] .prose-opening{grid-template-columns:1fr}\\n  [data-reader=sky] .prose-opening-copy{padding:12px 14px 5px}\\n  [data-reader=sky] .prose-imprint{grid-row:2;justify-content:start;text-align:left;max-width:none;padding:0 14px 3px}\\n  [data-reader=sky] .prose-opening-art{grid-row:3;height:116px}\\n  [data-reader=sky] .prose-flow{margin-top:17px;gap:17px}\\n  [data-reader=sky] .prose-skill{padding:9px 12px}\\n}\\n:host{display:block;container:dp-story / inline-size;min-width:0;max-width:100%;margin:.85em 0;font-size:inherit;line-height:1.6}\\n[data-reader]{background:transparent!important;--face:64px;--say-gap:.75em;--skill-seal:5.4em;--card-pad:.65em .95em;color:var(--read-ink);font-size:inherit}\\n[data-reader].large{font-size:1.125em}\\n[data-reader] .prose-opening{display:grid;place-items:center start;grid-template-columns:auto minmax(0,1fr) auto;grid-template-rows:auto;gap:.2em .9em;min-height:0;padding:var(--card-pad);margin:0;text-align:left}\\n[data-reader] .prose-opening-art{position:relative;inset:auto;grid-area:1/1;align-self:center;width:2.4em;height:2.4em;overflow:hidden;margin:0;transform:none}\\n[data-reader] .prose-opening-art svg{width:100%;height:100%}\\n[data-reader] .prose-opening-copy{position:static;grid-area:1/2;place-self:center start;width:auto;max-width:none;min-width:0;margin:0;padding:0;text-align:left}\\n[data-reader] .prose-opening h1{margin:0;font:700 1.22em/1.4 var(--read-display);letter-spacing:.09em}\\n[data-reader] .prose-kicker,[data-reader] .prose-act{font-size:.8em;line-height:1.5}\\n[data-reader] .prose-imprint{position:static;inset:auto;grid-area:1/3;justify-self:end;justify-content:flex-end;max-width:18em;width:auto;margin:0;padding:0;text-align:right;font-size:.8em;line-height:1.5;gap:0 .6em}\\n[data-reader] .prose-speech{display:flex;align-items:flex-start;gap:var(--say-gap);width:100%;max-width:100%;padding:0;margin:0}\\n[data-reader] .prose-speech.is-player{flex-direction:row-reverse}\\n[data-reader] .prose-avatar{display:grid;flex:0 0 var(--face);width:var(--face);height:var(--face);place-items:center;margin:0;border-radius:50%;overflow:hidden;clip-path:none;transform:none;font-size:calc(var(--face) * .42);line-height:1}\\n[data-reader] .prose-avatar img{object-position:50% 23%}\\n[data-reader] .prose-dialogue{display:flex;flex-direction:column;align-items:flex-start;gap:.34em;min-width:0;max-width:min(34em,calc(100% - var(--face) - var(--say-gap)))}\\n[data-reader] .is-player .prose-dialogue{align-items:flex-end}\\n[data-reader] .prose-speaker{align-self:auto;margin:0;color:var(--dp-speaker-ink,inherit);font:500 1.12em/1.3 var(--read-display);letter-spacing:.04em}\\n[data-reader] .dp-person-name{font-style:normal;color:inherit}\\n[data-reader] .dp-person-name>b{font-weight:600;color:var(--dp-dark)}\\n[data-reader=sky] .dp-person-name>b{color:var(--dp-light)}\\n[data-reader] .prose-speaker .dp-person-name>b{font-size:1.32em;font-weight:700;color:var(--dp-dark)}\\n:host-context([data-dp-light]) .prose-speaker .dp-person-name>b{color:var(--dp-light)}\\n[data-reader] .prose-bubble,[data-reader] .is-player .prose-bubble{margin:0;padding:.55em .9em;width:fit-content;max-width:100%;font-size:1em;line-height:1.75;white-space:pre-wrap}\\n[data-reader=sky] .prose-bubble::before{display:none}\\n[data-reader] .prose-skill{min-height:0;margin:0;padding:.75em 1em;gap:.2em 1em}\\n[data-reader] .prose-skill-seal{width:var(--skill-seal);height:var(--skill-seal)}\\n[data-reader] .prose-skill h2{margin:.12em 0;font:700 1.32em/1.35 var(--read-display);letter-spacing:.07em}\\n[data-reader] .prose-skill-copy p{font-size:.94em;line-height:1.6}\\n[data-reader] .prose-skill-line,[data-reader] .prose-skill-rank{font-size:.82em}\\n[data-reader] .prose-scene{margin:0}\\n[data-reader] .prose-scene-line{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.15em .7em;min-height:0;margin:0;padding:.35em .6em}\\n[data-reader] .prose-scene-line h2{font:600 .95em/1.5 var(--read-display);margin:0;max-width:84%}\\n[data-reader] .prose-scene-line>span,[data-reader] .prose-scene-line>small{font-size:.8em}\\n[data-reader] .prose-scene-art{width:2.4em;height:1em;margin:0}\\n[data-reader] .prose-verdict{font-size:1em}\\n@container dp-story (max-width:520px){\\n  [data-reader]{--face:56px;--say-gap:.6em;--skill-seal:4.2em;--card-pad:.6em .8em}\\n  [data-reader] .prose-opening{grid-template-columns:auto minmax(0,1fr)}\\n  [data-reader] .prose-opening-art{grid-row:1/3}\\n  [data-reader] .prose-imprint{grid-area:2/2;justify-self:start;justify-content:flex-start;text-align:left}\\n  [data-reader] .prose-skill{padding:.65em .8em;gap:.2em .75em}\\n}\\n\\n/* DPTK remake, bản Việt: lớp đè cho CSS làm đẹp tầng chính văn (skins/prose.json → script 0005).\\n   CSS này chèn vào trang SillyTavern, nên chỉ đè trong [data-reader] (khung đọc của thẻ). */\\n[data-reader] {\\n  --read-serif: \\\"Noto Serif\\\", \\\"Times New Roman\\\", serif !important;\\n  --read-display: \\\"Noto Serif Display\\\", \\\"Noto Serif\\\", \\\"Times New Roman\\\", serif !important;\\n  --read-sans: \\\"Be Vietnam Pro\\\", \\\"Segoe UI\\\", sans-serif !important;\\n}\\n[data-reader], [data-reader] * { letter-spacing: normal !important; }\\n[data-reader] .prose-skill-rank { writing-mode: horizontal-tb !important; white-space: nowrap; }\\n\"}"};
(() => {
const DP_BASE="https://cdn.jsdelivr.net/gh/Jzilan/OOO@8f02eec4bb2a43661583cdbbd199a966c8cacff8/doupo/";const DP_MIRROR="https://raw.githubusercontent.com/Jzilan/OOO/8f02eec4bb2a43661583cdbbd199a966c8cacff8/doupo/";const DP_HASH={"skins/stone.html":"sha256-+eGlPZMdfszUXsTUGoEXdoQZkZMtkBBHQNqkdCBkmyc=","skins/fire.html":"sha256-LFLWZ40+tBC+V2MbRtlklpU13d6nkJioHxFw07ts+BQ=","skins/sky.html":"sha256-FgVDdTQEwkSpYmQtJawbYfQ4b1clhDDMtEdVaHLtEmU=","skins/opening.html":"sha256-37L7T4Rlwdkk+BhkbZwQ9H08POFXtfyxLsYyA6pkXv0=","skins/prose.json":"sha256-cQHp8zdtz8Owije6DdxO6QBuvWRe1eXO75IQ04DAfw4="};
const artFiles=new Map();
function loadArt(file){
  if(typeof __DP_SKIN!=='undefined'&&__DP_SKIN[file]!=null)return Promise.resolve(__DP_SKIN[file]);
  if(artFiles.has(file))return artFiles.get(file);
  const request=(async()=>{
    for(const base of [DP_BASE,DP_MIRROR]){
      try{
        const response=await fetch(base+file,{credentials:'omit',integrity:DP_HASH[file],signal:AbortSignal.timeout(12000)});
        if(response.ok)return await response.text();
      }catch{}
    }
    throw Error('Tài nguyên mỹ thuật tạm thời không thể tải, vui lòng kiểm tra mạng rồi thử lại.');
  })().catch(e=>{artFiles.delete(file);throw e;});
  artFiles.set(file,request);return request;
}

const W=window.parent, D=W.document;
const api=name=>window[name]||W.TavernHelper?.[name];
const context=()=>W.SillyTavern?.getContext();
const chat=()=>context()?.chat||[];
const chatId=()=>context()?.getCurrentChatId?.()||context()?.chatId||'';
const onCard=()=>String(chat()[0]?.mes||'').includes('【Đấu Phá Thương Khung·Quyển khai cục】') ||
  context()?.characters?.[context()?.characterId]?.name==='Đấu Phá Thương Khung remake';
const mvu=()=>window.Mvu||W.Mvu;
const preferencesKey='doupo-status-original-v2';
const defaults=()=>({theme:'stone',motion:'auto',font:'std',dock:'bar',avatars:{},tracks:[],volume:.6});
function preferences(){
  let value;
  try{value=JSON.parse(W.localStorage.getItem(preferencesKey));}catch{}
  value=W.__doupoSessionPreferences??value;
  const settings={...defaults(),...value};
  if(!['stone','fire','sky'].includes(settings.theme))settings.theme='stone';
  return settings;
}
function statAt(index){
  const opts={type:'message',message_id:index};
  try{
    const s=api('getVariables')?.(opts)?.stat_data;
    if(s?.Nhân_vật_chính&&s?.Thời_không)return s;
  }catch{}
  try{
    const s=mvu()?.getMvuData?.(opts)?.stat_data;
    if(s?.Nhân_vật_chính&&s?.Thời_không)return s;
  }catch{}
}
function latest(index){
  for(let i=index;i>=0;i--){const stat=statAt(i);if(stat)return stat;}
}
const gallery={
  portraitList:(...args)=>W.__doupoArt?.portraitList(...args)||[],
  portraitUrl:(...args)=>W.__doupoArt?.portraitUrl(...args)||''
};
function runOnChat(name,refresh,cleanup,watchFloor=false){
  const slot='__doupoRun'+name;
  W[slot]?.();
  let timer,stopped=false;
  const unbind=[];
  function schedule(){
    if(stopped||timer)return;
    timer=setTimeout(()=>{timer=0;if(!stopped)Promise.resolve().then(refresh).catch(e=>console.warn('Đấu Phá'+name,e));},55);
  }
  function listen(event,callback){
    if(!event||!api('eventOn'))return;
    const binding=api('eventOn')(event,callback);
    if(typeof binding==='function')unbind.push(binding);
    else if(binding?.stop)unbind.push(()=>binding.stop());
  }
  const events=window.tavern_events||context()?.eventTypes||{};
  for(const key of ['CHAT_CHANGED','CHARACTER_MESSAGE_RENDERED','USER_MESSAGE_RENDERED','MESSAGE_RECEIVED','MESSAGE_UPDATED','MESSAGE_EDITED','MESSAGE_SWIPED','MESSAGE_DELETED','MORE_MESSAGES_LOADED','GENERATION_ENDED','GENERATION_STOPPED'])listen(events[key],schedule);
  Promise.resolve(api('waitGlobalInitialized')?.('Mvu')).then(()=>{
    if(!stopped){listen(mvu()?.events?.VARIABLE_UPDATE_ENDED,schedule);schedule();}
  }).catch(()=>{});
  const observer=new MutationObserver(records=>{
    for(const record of records){
      const el=record.target.nodeType===1?record.target:record.target.parentElement;
      if(watchFloor&&el?.closest('#chat .mes_text')&&!el.closest('[data-dp-owned]')){schedule();return;}
      for(const node of [...record.addedNodes,...record.removedNodes]){
        if(node.nodeType===1&&(node.matches('.mes,#chat,#send_form,#form_sheld')||node.querySelector('#chat,#send_form'))){schedule();return;}
      }
    }
  });
  observer.observe(D.body,{childList:true,subtree:true,characterData:watchFloor});
  W.addEventListener('doupo-preferences',schedule);
  W.addEventListener('doupo-art',schedule);
  function stop(){
    if(stopped)return;
    stopped=true;clearTimeout(timer);observer.disconnect();unbind.forEach(fn=>fn());
    W.removeEventListener('doupo-preferences',schedule);W.removeEventListener('doupo-art',schedule);
    window.removeEventListener('pagehide',stop);cleanup();
    if(W[slot]===stop)delete W[slot];
  }
  W[slot]=stop;window.addEventListener('pagehide',stop,{once:true});schedule();
  return schedule;
}

const DP_FLOOR_CSS=".dp-floor-replaced:not(:has(.mes_edit_textarea,.mes_text textarea)) .mes_text:not(.dp-floor-fallback),.mes:has(.mes_edit_textarea,.mes_text textarea) .dp-floor-fallback{display:none}\n.mes_text [data-dp-content]{display:contents}.mes_text [data-dp-update]{min-width:0;white-space:normal}\n.dp-floor-aside{white-space:pre-wrap}\n.mes_text .dp-person-name{color:inherit;font-style:normal}.mes_text .dp-person-name>b{font-size:inherit;font-weight:600;color:var(--dp-dark)}.mes[data-dp-light] .mes_text .dp-person-name>b{color:var(--dp-light)}\n.dp-floor-update{--paper:#201b16;--line:#78654c;--ink:#eee0cc;--accent:#e9c58b;box-sizing:border-box;margin:8px 0 4px;padding:0 14px;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-inline-start:3px solid var(--accent);font:14px/1.6 \"Microsoft YaHei\",sans-serif;overflow-wrap:anywhere;white-space:normal}\n[data-dp-theme=fire]>.dp-floor-update{--paper:#0d2029;--line:#326669;--ink:#d8f3ec;--accent:#65dec4;border-radius:9px 1px 9px 1px}\n[data-dp-theme=sky]>.dp-floor-update{--paper:#f6f4eb;--line:#a6b5bc;--ink:#273e4d;--accent:#446b81;border-block-style:double;border-block-width:3px}\n.dp-floor-update summary{display:list-item;cursor:pointer;padding:8px 0;color:var(--accent);font-weight:600}\n.dp-floor-update summary small{display:inline-block;margin-inline-start:12px;font-weight:400;color:var(--ink)}\n.dp-floor-update p,.dp-floor-update pre{white-space:pre-wrap;margin:4px 0 10px}\n.dp-floor-update ol{margin:2px 0 12px;padding-inline-start:24px}\n.dp-floor-update li{padding:5px 0;border-top:1px solid var(--line)}\n.dp-floor-update b{margin-right:.6em}\n.dp-floor-update pre,.dp-floor-update code{background:transparent;color:var(--ink);border:0;font:12px/1.6 Consolas,monospace;overflow-wrap:anywhere}\n.dp-floor-update small{display:block}\n.dp-snapshot{margin:5px 0;padding:3px 9px;border:1px solid var(--SmartThemeBorderColor,#897858);background:transparent;color:inherit;font-family:inherit;font-size:12px;line-height:1.6;cursor:pointer}.dp-snapshot[aria-pressed=true]{box-shadow:inset 0 -2px #b39860}.mes:has(.mes_edit_textarea,.mes_text textarea) .dp-snapshot{display:none}\n";
const detailPct=v=>Math.max(0,Math.min(100,Number(v)||0));

function detailGlyph(name='',attribute='',kind='Công_pháp',progress=0){
  const paths=DP_ART.glyphs;
  const __w=(re)=>re.test(' '+String(name).toLowerCase()+' ');let key=/\u5251|\u5203|\u5200|\u65a9/.test(name)||__w(/\s(?:kiếm|nhận|đao|trảm)\s/u)?'sword':/\u638c|\u5438|\u624b/.test(name)||__w(/\s(?:chưởng|hấp|thủ)\s/u)?'palm':/\u62f3|\u5d29|\u9707|\u7834/.test(name)||__w(/\s(?:quyền|băng|chấn|phá)\s/u)?'fist':/\u711a|\u708e|\u706b/.test(name)||__w(/\s(?:phần|viêm|hỏa|hoả|diễm)\s/u)?'fire':/\u96f7|\u7535/.test(name)||__w(/\s(?:lôi|điện)\s/u)?'thunder':/\u98ce|\u6b65|\u7ffc/.test(name)||__w(/\s(?:phong|bộ|dực)\s/u)?'wind':(({'hỏa':'fire','hoả':'fire','lôi':'thunder','phong':'wind','băng':'ice','thủy':'water','thuỷ':'water','mộc':'wood','thổ':'earth','độc':'poison','kim':'metal'}[String(attribute).toLowerCase().split(/[\s,·/]+/u).find(a=>['hỏa','hoả','lôi','phong','băng','thủy','thuỷ','mộc','thổ','độc','kim'].includes(a))])||({'\u706b':'fire','\u96f7':'thunder','\u98ce':'wind','\u51b0':'ice','\u6c34':'water','\u6728':'wood','\u571f':'earth','\u6bd2':'poison','\u91d1':'metal'}[Array.from(String(attribute)).find(a=>'\u706b\u96f7\u98ce\u51b0\u6c34\u6728\u571f\u6bd2\u91d1'.includes(a))])||'book');
  if(paths[kind])key=kind;
  return `<svg class="fd-glyph" viewBox="0 0 100 100" role="img" aria-label="${esc(name||attribute||kind)}Huy hiệu"><circle class="fd-orbit" cx="50" cy="50" r="47"/><circle class="fd-orbit" cx="50" cy="50" r="42" stroke-dasharray="1 5"/><circle class="fd-glyph-progress" cx="50" cy="50" r="47" pathLength="100" stroke-dasharray="${detailPct(progress)} 100" transform="rotate(-90 50 50)"/><g class="fd-glyph-art">${paths[key]||''}</g><path class="fd-glyph-corners" d="m47 3 3 3 3-3m44 44-3 3 3 3M53 97l-3-3-3 3M3 53l3-3-3-3"/></svg>`;
}

function esc(value){return String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');}
function renderProse(reader,text,S,settings,host){
  const document=reader.ownerDocument,theme=settings.theme;
  const block=(tag,cls,txt)=>{
    const el=document.createElement(tag);
    if(cls)el.className=cls;
    if(txt!=null)el.textContent=txt;
    return el;
  };
  function opening(doc,meta) {
    const rawTitle=(doc.querySelector('story')?.textContent||'').trim().replace(/^(?:\u5267\u60c5|C\u1ed1t truy\u1ec7n)[-\uff0d]/u,'');
    const [part,...rest]=rawTitle.split('·');
    const act=rest.join('·');
    const card=block('header','prose-opening');
    const art=block('div','prose-opening-art');
    art.dataset.art=theme;
    art.innerHTML=DP_ART.opening[theme];
    if(theme==='sky')art.firstElementChild?.setAttribute('preserveAspectRatio','none');
    const heading=block('div','prose-opening-copy');
    const title=block('h1','',meta.title||act||part||'Cốt truyện');
    const kicker=block('div','prose-kicker');
    if(part)kicker.append(block('span','prose-part',part));
    if(meta.chapter&&meta.chapter!==part)kicker.append(block('span','prose-chapter',meta.chapter));
    const imprint=block('div','prose-imprint');
    const date=doc.querySelector('time')?.textContent.trim().replace(/^(?:\u65f6\u95f4|Th\u1eddi gian)\s*/u,'');
    if(date)imprint.append(block('time','',date));
    if(meta.location)imprint.append(block('span','',meta.location));
    heading.append(kicker,title);
    if(meta.title && act)heading.append(block('p','prose-act',act));
    card.append(art,heading,imprint);
    return card;
  }
  function speaker(name, words) {
    const row=block('div','prose-speech');
    row.dataset.speaker=name;
    row.classList.toggle('is-player',name===S.Nhân_vật_chính.Họ_tên);
    const portrait=block('span','prose-avatar',Array.from(name)[0]);
    const custom=settings.avatars?.[name],src=custom||host.portraitUrl(name);
    if(host.portraitList(name).length){portrait.dataset.gallery=name;portrait.tabIndex=0;portrait.setAttribute('role','button');portrait.setAttribute('aria-label','Xem'+name+'Ảnh đại diện');}
    if(src){const img=block('img');img.alt=name+'Ảnh đại diện';if(!custom)img.dataset.originalName=name;img.src=src;img.onerror=()=>img.remove();portrait.append(img);}
    const stack=block('div','prose-dialogue');
    stack.append(block('b','prose-speaker',name),block('p','prose-bubble',words));
    row.append(portrait,stack);
    return row;
  }
  function skill(node){
    const fields=node.textContent.trim().split(/[｜|]/).map(s=>s.trim());
    const [actor,category,name,rank,effect]=fields.length===2?[fields[0],'đấu kỹ',fields[1]]:fields;
    const performer=actor===S.Nhân_vật_chính.Họ_tên?S.Nhân_vật_chính:(S.Nhân_vật[actor]||S.Bạn_lữ[actor]||S.Thú_sủng[actor]);
    const art=performer?.Đấu_kỹ?.[name]||performer?.Công_pháp?.[name]||{};
    const card=block('section','prose-skill');
    const seal=block('div','prose-skill-seal');
    seal.innerHTML=DP_ART.skill[theme]+detailGlyph(name||'',art.Thuộc_tính||'','đấu kỹ',0);
    const copy=block('div','prose-skill-copy');
    const attribution=block('span','prose-skill-line',[actor,category||'đấu kỹ'].filter(Boolean).join('　/　'));
    const rankBadge=art.Đẳng_giai||rank?block('b','prose-skill-rank',art.Đẳng_giai||rank):null;
    copy.append(attribution,block('h2','',name||'đấu kỹ'));
    if(art.Hiệu_quả||effect)copy.append(block('p','',art.Hiệu_quả||effect));
    card.append(seal,copy);
    if(rankBadge)card.append(rankBadge);
    return card;
  }
  function scene(node) {
    const hasLocation=node.hasAttribute('location');
    const [location,time]=hasLocation?[node.getAttribute('location'),node.getAttribute('time')]:node.textContent.trim().split(/[｜|]/);
    const result=block('section','prose-scene');
    const line=block('div','prose-scene-line');
    const ornament=block('div','prose-scene-art');
    ornament.innerHTML=DP_ART.scene[theme];
    line.append(ornament);
    line.append(block('h2','',location||'Chuyển cảnh'));
    if(time)line.append(block('span','',time));
    result.append(line);
    if(node.getAttribute('mood'))line.append(block('small','prose-mood',node.getAttribute('mood')));
    if(hasLocation&&node.textContent.trim())result.append(block('p','prose-narration',node.textContent.trim()));
    return result;
  }
  let flow;
  function render(story,meta={}){
    const doc=new DOMParser().parseFromString(story,'text/html');
    const content=doc.querySelector('now_plot')||doc.body;
    const volume=block('article','prose-volume');
    flow=block('div','prose-flow');
    for(const node of content.childNodes) {
      if(node.nodeType===1 && node.matches('story,time'))continue;
      if(node.nodeType===1 && node.matches('battle_review')){
        const card=block('details','prose-verdict');
        const outcome=node.getAttribute('result')||node.getAttribute('review')||'';
        card.append(block('summary','',['Phán định chiến cục',outcome].filter(Boolean).join(' · ')),block('p','',node.textContent.trim()));
        const fields=block('dl','');
        for(const [key,label] of Object.entries({actor:'Bên hành động',actor_realm:'Cảnh_giới',target:'Bên mục tiêu',target_realm:'Cảnh giới mục tiêu',action:'Hành động',gap:'So sánh cảnh giới',basis:'Căn cứ',cost:'Cái giá',scope:'Phạm vi',review:'Phán quyết'})){
          const value=node.getAttribute(key);if(value)fields.append(block('dt','',label),block('dd','',value));
        }
        card.append(fields);flow.append(card);continue;
      }
      if(node.nodeType===1 && node.matches('skill,scene')){
        flow.append(node.matches('skill')?skill(node):scene(node));continue;
      }
      for(const line of node.textContent.split(/\r?\n/).map(s=>s.trim()).filter(Boolean)){
        const say=line.match(/^\{([^}]+)\}\s*「([\s\S]*?)」?$/u);
        if(!say){flow.append(block('p','prose-narration',line));continue;}
        const previous=flow.lastElementChild;
        if(previous?.dataset.speaker===say[1])previous.querySelector('.prose-dialogue').append(block('p','prose-bubble',say[2]));
        else flow.append(speaker(say[1],say[2]));
      }
    }
    if(doc.querySelector('story,time'))volume.append(opening(doc,meta));volume.append(flow);
    reader.replaceChildren(volume);

  }
  render(text,{location:S.Thời_không?.Địa_điểm,chapter:S.Thời_không?.Thiên_hiện_tại});
}
function nameContext(stat,source){
  const lib=W.__doupoArt,hero=stat.Nhân_vật_chính?.Họ_tên||'';
  const names=new Set([hero,...(lib?.portraitNames||[]),...Object.keys(lib?.portraitAliases||{}),...Object.keys(stat.Nhân_vật||{}),...Object.keys(stat.Bạn_lữ||{}),...Object.keys(stat.Thú_sủng||{})]);
  for(const match of source.matchAll(/\{([^{}\n]{1,30})\}\s*「/gu))names.add(match[1]);
  const list=[...names].filter(n=>n&&n.length>=2&&!['chưa đặt tên','không rõ','Không rõ'].includes(n)).sort((a,b)=>b.length-a.length);
  const escaped=list.map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
  const finder=new RegExp('\\{([^{}<>\\n]{1,30})\\}'+(escaped.length?'|'+escaped.join('|'):''),'gu');
  return {hero,lib,finder};
}
function colorNames(root,names,exact=false){
  const palette=[['#7cc7d9','#1d6a80'],['#bfcb6a','#5e6a12'],['#e28a9a','#a23a52'],['#7fcb96','#2a6e45'],['#b39be6','#5c3f9e'],['#e5a070','#9a4e1c'],['#86a9ea','#2c4f9e'],['#a9b8b0','#4c5f56']];
  function tag(name,original){
    const id=names.lib?.portraitName(name)||name,heroId=names.lib?.portraitName(names.hero)||names.hero;
    let hash=2166136261;for(const ch of id)hash=Math.imul(hash^ch.codePointAt(0),16777619);
    const [dark,light]=id===heroId?['#f0ce6a','#7a4b00']:palette[(hash>>>0)%8];
    const el=node('span');el.className='dp-person-name';el.dataset.original=original;
    el.style.setProperty('--dp-dark',dark);el.style.setProperty('--dp-light',light);
    el.append(node('b',name));const chars=[],count=0;let i=0;
    for(const ch of chars){
      const counted=!/[·・\s]/u.test(ch);
      const mark=counted&&(/^[A-Za-z]/.test(name)?i===0:count===1||i%2===0&&i<count-1);
      el.append(mark?node('b',ch):ch);if(counted)i++;
    }
    return el;
  }
  if(exact){root.replaceChildren(tag(root.textContent,root.textContent));return;}
  const walker=D.createTreeWalker(root,4),nodes=[];
  while(walker.nextNode()){
    const t=walker.currentNode;
    if(!t.parentElement?.closest('code,pre,a,button,textarea,input,script,style,svg,[contenteditable=true],.dp-person-name,[data-dp-update],.dp-floor-update'))nodes.push(t);
  }
  for(const t of nodes){
    const s=t.data,frag=D.createDocumentFragment();let last=0;
    for(const m of s.matchAll(names.finder)){frag.append(s.slice(last,m.index),tag(m[1]||m[0],m[0]));last=m.index+m[0].length;}
    if(last){frag.append(s.slice(last));t.replaceWith(frag);}
  }
}
function nativeText(text,msg,id,names){
  const box=node('div');box.style.display='contents';
  const format=context()?.messageFormatting;
  try{
    if(format){box.innerHTML=format(text,msg?.name,!!msg?.is_system,!!msg?.is_user,id);colorNames(box,names);return box;}
    const helper=api('formatAsDisplayedMessage');
    if(helper){const html=helper(text,{message_id:id});if(typeof html==='string'){box.innerHTML=html;colorNames(box,names);return box;}}
  }catch{}
  for(const paragraph of text.trim().split(/\n\s*\n/))box.append(node('p',paragraph));
  colorNames(box,names);return box;
}
function prose(part,settings,stat,msg,id){
  const shell=node('div');shell.style.display='contents';
  const source=String(part.body).replace(/<zh\b[^>]*>[\s\S]*?<\/zh\s*>/gi,''),names=nameContext(stat,source);
  const fence=/^[ \t]*(```|~~~)[^\n]*\n[\s\S]*?(?:^[ \t]*\1[ \t]*(?=\r?$)|(?![\s\S]))/gm;
  const token=/<(story|time|skill|scene|battle_review)\b[^>]*>[\s\S]*?(?:<\/\1\s*>|(?![\s\S]))|(?:^|(?<=>))[\t ]*\{[^}\r\n]+\}[\t ]*「[^\r\n]*?(?:」(?=[\t ]*(?:\r?$|<(?:skill|scene|battle_review)\b))|(?=\r?$))/gim;
  let sourceText=source.replace(/<\/?(?:now_plot|content)\b[^>]*>/gi,'\n');
  let native='',heading='',speech='';
  function special(text){
    const buffer=node('div');renderProse(buffer,text,stat,settings,gallery);
    const cards=buffer.querySelectorAll('.prose-opening,.prose-speech,.prose-skill,.prose-scene,.prose-verdict');
    for(const card of cards){
      const speaker=card.querySelector('.prose-speaker');
      if(speaker)colorNames(speaker,names,true);
      colorNames(card,names);
      const host=node('div');host.dataset.dpProse='';
      const root=host.attachShadow({mode:'open'});root.adoptedStyleSheets=[sheet];
      const wrap=node('div');wrap.dataset.reader=settings.theme;wrap.style.background='transparent';
      wrap.classList.toggle('large',settings.font==='large');wrap.append(card);root.append(wrap);shell.append(host);
    }
  }
  function flushNative(){if(native.trim())shell.append(nativeText(native,msg,id,names));native='';}
  function flushHeading(){if(heading)special('<content>'+heading+'<now_plot></now_plot></content>');heading='';}
  function flushSpeech(){if(speech)special('<now_plot>'+speech+'</now_plot>');speech='';}
  function consume(text){
    let pos=0;
    for(const m of text.matchAll(token)){
      const gap=text.slice(pos,m.index);
      if(gap.trim()){flushHeading();flushSpeech();}native+=gap;
      flushNative();
      if(/^(?:story|time)$/i.test(m[1]||'')){flushSpeech();heading+=m[0];}
      else if(!m[1]){flushHeading();speech+=(speech?'\n':'')+m[0];}
      else{flushHeading();flushSpeech();special('<now_plot>'+m[0]+'</now_plot>');}
      pos=m.index+m[0].length;
    }
    const rest=text.slice(pos);if(rest.trim()){flushHeading();flushSpeech();}native+=rest;
  }
  let pos=0;
  for(const match of sourceText.matchAll(fence)){consume(sourceText.slice(pos,match.index));flushHeading();flushSpeech();native+=match[0];pos=match.index+match[0].length;}
  consume(sourceText.slice(pos));flushHeading();flushSpeech();flushNative();return shell;
}

const rendered=new WeakMap(), fallbackSources=new WeakMap(), expanded=new Map();
let currentChat,previousArt,artVersion=0;
const sheet=new W.CSSStyleSheet();
const blankMarks={stone:'',fire:'',sky:''};
let DP_ART={glyphs:{},opening:blankMarks,scene:blankMarks,skill:blankMarks},skinLoading=false,retryAfter=0;
function loadProse(){
  if(DP_ART.css||skinLoading||Date.now()<retryAfter)return;
  skinLoading=true;
  loadArt('skins/prose.json').then(text=>{
    DP_ART=JSON.parse(text);sheet.replaceSync(DP_ART.css);artVersion++;refresh();
  }).catch(()=>{retryAfter=Date.now()+10000;}).finally(()=>{skinLoading=false;});
}
const css=D.createElement('style');css.textContent=DP_FLOOR_CSS;D.head.append(css);
if(!D.getElementById('dp-vi-fonts')){const l=D.createElement('link');l.id='dp-vi-fonts';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Noto+Serif:ital,wght@0,400;0,600;0,700;1,400&family=Noto+Serif+Display:wght@500;600;700&display=swap';D.head.append(l);}
function node(tag,text){
  const el=D.createElement(tag);if(text!=null)el.textContent=text;return el;
}
function blocks(raw){
  const result=[];
  let pos=0;
  const matches=/^[ \t]*<(content)\b[^>]*>((?:(?!^[ \t]*<content\b)[\s\S])*?)(?:<\/content\s*>|(?=<UpdateVariable\b)|(?![\s\S]))|<(UpdateVariable)\b[^>]*>([\s\S]*?)(?:<\/UpdateVariable\s*>|(?=<(?:content|UpdateVariable)\b)|(?![\s\S]))/gim;
  for(const m of raw.matchAll(matches)){
    if(m.index>pos)result.push({kind:'other',body:raw.slice(pos,m.index)});
    result.push({kind:m[1]?'prose':'update',body:m[1]?m[2]:m[4],complete:/<\/(?:content|UpdateVariable)\s*>$/i.test(m[0])});
    pos=m.index+m[0].length;
  }
  if(pos<raw.length)result.push({kind:'other',body:raw.slice(pos)});
  return result;
}
function updateCard(part,key){
  const details=node('details'),summary=node('summary','Cập nhật biến');
  details.className='dp-floor-update';details.append(summary);
  let status='Đang nhận…';
  if(part.complete){
    const analysis=part.body.match(/<analysis\b[^>]*>([\s\S]*?)<\/analysis\s*>/i)?.[1]?.trim();
    if(analysis)details.append(node('p',analysis));
    const json=part.body.match(/<JSONPatch\b[^>]*>([\s\S]*?)<\/JSONPatch\s*>/i)?.[1];
    try{
      if(json==null)throw Error('Thiếu JSONPatch');
      let ops;
      try{ops=JSON.parse(json);}catch{throw Error('Định dạng JSONPatch bị lỗi');}
      if(!Array.isArray(ops))throw Error('JSONPatch phải là mảng');
      status=ops.length?ops.length+' thay đổi':'Lượt này không có thay đổi';
      if(ops.length){
        const list=node('ol'),names={insert:'Thêm mới',add:'Thêm',replace:'Thay thế',delta:'Tăng giảm',remove:'Loại bỏ',move:'Di chuyển',copy:'Sao chép',test:'Đối chiếu'};
        for(const op of ops){
          const li=node('li');
          if(op&&typeof op==='object'){
            li.append(node('b',names[op.op]||op.op||'Thao tác'),node('code',op.path||'／'));
            if(op.from!=null)li.append(node('small','Đến từ '+op.from));
            if('value' in op)li.append(node('pre',typeof op.value==='string'?op.value:JSON.stringify(op.value,null,2)));
          }else li.append(node('pre',JSON.stringify(op)));
          list.append(li);
        }
        details.append(list);
      }
    }catch(e){status=e.message;if(part.body.trim())details.append(node('pre',part.body.trim()));}
  }
  summary.append(node('small',status));
  details.open=expanded.get(key)===true;
  details.addEventListener('toggle',()=>{if(details.isConnected)expanded.set(key,details.open);});
  return details;
}
function fill(slot,part,settings,stat,signature,key,msg,id){
  const old=rendered.get(slot);
  const sig=part.kind==='update'?part.complete+'|'+part.body:signature+'|'+part.body;
  slot.dataset.dpTheme=settings.theme;
  if(old?.sig===sig&&old.child.parentNode===slot)return;
  const original=old?.child.parentNode===slot?old.original:[...slot.childNodes];
  const child=part.kind==='prose'?prose(part,settings,stat,msg,id):updateCard(part,key);
  child.dataset.dpOwned='';slot.replaceChildren(child);rendered.set(slot,{sig,child,original});
}
function renderRow(row,msg,state,settings){
  const id=Number(row.getAttribute('mesid'));
  const cell=row.querySelector('.mes_text'),editing=row.querySelector('.mes_edit_textarea,.mes_text textarea');
  if(!cell||editing)return;
  const display=msg.extra?.display_text;
  const raw=typeof display==='string'&&/<(?:content|UpdateVariable)\b/i.test(display)&&(!/<UpdateVariable\b/i.test(msg.mes)||/<UpdateVariable\b/i.test(display))?display:String(msg.mes||'');
  const parts=blocks(raw);
  const stat={Nhân_vật_chính:{},Thời_không:{},Nhân_vật:{},Bạn_lữ:{},Thú_sủng:{},...state};
  const ink=W.getComputedStyle(cell).color;
  row.style.setProperty('--dp-speaker-ink',ink);
  const rgb=ink.match(/[\d.]+/g)?.map(Number);
  row.toggleAttribute('data-dp-light',!!rgb&&rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722<135);
  const sig=JSON.stringify([settings.theme,settings.font,settings.motion,settings.avatars,artVersion,stat.Thời_không?.Địa_điểm,stat.Thời_không?.Thiên_hiện_tại,stat.Nhân_vật_chính?.Họ_tên,
    Object.keys(stat.Nhân_vật||{}),Object.keys(stat.Bạn_lữ||{}),Object.keys(stat.Thú_sủng||{}),
    ...Array.from(raw.matchAll(/<skill\b[^>]*>([^<｜|]*)[｜|]/gi),m=>{
      const n=m[1].trim(),p=n===stat.Nhân_vật_chính?.Họ_tên?stat.Nhân_vật_chính:stat.Nhân_vật?.[n]||stat.Bạn_lữ?.[n]||stat.Thú_sủng?.[n];return [p?.Đấu_kỹ,p?.Công_pháp];
    })]);
  const slots={prose:[...cell.querySelectorAll('[data-dp-content]')],update:[...cell.querySelectorAll('[data-dp-update]')]};
  let fallback=row.querySelector(':scope .dp-floor-fallback');
  const plainWithUpdate=!parts.some(p=>p.kind==='prose')&&parts.some(p=>p.kind==='other'&&p.body.trim())&&
    !Array.from(cell.querySelectorAll('button,iframe,pre,table,img,a,ul,ol,blockquote,details')).some(el=>!el.closest('[data-dp-update]'));
  if(slots.prose.length||(slots.update.length&&!plainWithUpdate)){
    fallback?.remove();row.classList.remove('dp-floor-replaced');
    const used={prose:0,update:0};
    const pieces=parts.filter(p=>p.kind!=='other').map(part=>{
      const index=used[part.kind]++;
      return {part,index,slot:slots[part.kind][index]};
    });
    const recovered=new Set(cell.querySelectorAll('[data-dp-recovered]'));
    for(const [order,piece] of pieces.entries()){
      const {part,index}=piece;
      if(!piece.slot){
        const key=part.kind+'-'+index;
        piece.slot=cell.querySelector('[data-dp-recovered="'+key+'"]');
        if(!piece.slot){
          piece.slot=node('div');piece.slot.dataset.dpRecovered=key;piece.slot.dataset.dpOwned='';
          const next=pieces.slice(order+1).find(p=>p.slot);
          if(next)next.slot.before(piece.slot);else cell.append(piece.slot);
        }
        recovered.delete(piece.slot);
      }
      fill(piece.slot,part,settings,stat,sig,row.getAttribute('mesid')+'|'+index+'|'+part.body,msg,id);
    }
    recovered.forEach(el=>el.remove());
    return;
  }
  fallback?.remove();row.classList.remove('dp-floor-replaced');return;
  const protocol=parts.some(p=>p.kind!=='other');
  const rich=!plainWithUpdate&&cell.querySelector('button,iframe,details,pre,table,img,a,ul,ol,blockquote,[contenteditable=true]');
  if(!raw.trim()||(!protocol&&!/^\s*\{[^}\n]+\}\s*「/m.test(raw))||rich||(!protocol&&/<[a-z][^>]*>/i.test(raw))){
    fallback?.remove();row.classList.remove('dp-floor-replaced');
    if(!protocol&&raw.trim())colorNames(cell,nameContext(stat,raw));
    return;
  }
  if(!fallback){
    fallback=node('div');fallback.className='mes_text dp-floor-fallback';fallback.dataset.dpOwned='';cell.after(fallback);
  }
  const sourceKey=raw+'|'+sig;
  if(fallbackSources.get(fallback)===sourceKey)return;
  const children=[];
  for(const [index,part] of parts.entries()){
    if(!part.body.trim()&&part.kind==='other')continue;
    const slot=node('div');
    if(part.kind==='other'&&protocol&&!plainWithUpdate){slot.append(nativeText(part.body,msg,id,nameContext(stat,raw)));}
    else{
      const typed=part.kind==='other'?{kind:'prose',body:part.body,plain:true}:part;
      fill(slot,typed,settings,stat,sig,row.getAttribute('mesid')+'|'+index+'|'+part.body,msg,id);
    }
    children.push(slot);
  }
  fallback.replaceChildren(...children);fallbackSources.set(fallback,sourceKey);row.classList.add('dp-floor-replaced');
}
function cleanupRows(){
  D.querySelectorAll('#chat .mes[style*="--dp-speaker-ink"]').forEach(el=>el.style.removeProperty('--dp-speaker-ink'));
  D.querySelectorAll('#chat .mes[data-dp-light]').forEach(el=>el.removeAttribute('data-dp-light'));
  D.querySelectorAll('#chat .mes_text .dp-person-name').forEach(el=>el.replaceWith(el.dataset.original));
  D.querySelectorAll('.dp-floor-replaced').forEach(row=>row.classList.remove('dp-floor-replaced'));
  D.querySelectorAll('.dp-floor-fallback,.dp-snapshot,[data-dp-recovered]').forEach(el=>el.remove());
  for(const slot of D.querySelectorAll('[data-dp-content],[data-dp-update]')){
    const entry=rendered.get(slot);if(!entry||entry.child.parentNode!==slot)continue;
    slot.replaceChildren(...entry.original);rendered.delete(slot);
  }
}
let viewed=null;
function markSnapshot(event){
  viewed=event.detail;
  D.querySelectorAll('.dp-snapshot').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.floor)===viewed)));
}
W.addEventListener('doupo-viewing',markSnapshot);
function snapshotButton(row,id,available){
  const existing=row.querySelector('.dp-snapshot');
  if(!available){existing?.remove();return;}
  if(existing&&Number(existing.dataset.floor)===id)return;
  existing?.remove();
  const button=node('button','Trạng thái tầng này');button.type='button';button.className='dp-snapshot';button.dataset.floor=id;
  button.setAttribute('aria-pressed',String(viewed===id));
  button.onclick=()=>W.dispatchEvent(new W.CustomEvent('doupo-snapshot',{detail:id}));
  (row.querySelector('.dp-floor-fallback')||row.querySelector('.mes_text'))?.after(button);
}
function refresh(){
  if(!onCard()){if(currentChat!==undefined){cleanupRows();expanded.clear();currentChat=undefined;}return;}
  loadProse();
  if(currentChat!==chatId()){expanded.clear();currentChat=chatId();}
  if(previousArt!==W.__doupoArt){previousArt=W.__doupoArt;artVersion++;}
  const settings=preferences(),messages=chat(),rows=D.querySelectorAll('#chat .mes[mesid]'),hasBar=!!D.querySelector('#dp-status-host');
  const states=new Map();
  function stateFor(id){
    let idx=id,stat;
    while(idx>=0&&!states.has(idx)){stat=statAt(idx);if(stat)break;idx--;}
    stat??=states.get(idx);
    for(let i=Math.max(0,idx);i<=id;i++)states.set(i,stat);
    return stat;
  }
  for(const row of rows){
    const id=Number(row.getAttribute('mesid')),msg=messages[id];
    if(!id||!msg||msg.is_user||msg.is_system)continue;
    renderRow(row,msg,stateFor(id),settings);
    snapshotButton(row,id,hasBar&&!!statAt(id));
  }
}
runOnChat('Tầng',refresh,()=>{cleanupRows();css.remove();W.removeEventListener('doupo-viewing',markSnapshot);},true);

})();
// DPTK het file
