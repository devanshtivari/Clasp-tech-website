# Fonts for generated images

`AnekLatin-SemiBold-87.ttf` and `AnekLatin-Regular-87.ttf` are static instances of
Anek Latin (SIL Open Font License 1.1) at weight 600 / 400 and width 87.5%, subset to
basic Latin plus ₹, · and →. They are used only by `src/app/og.png/route.tsx`, because
the Open Graph renderer cannot read variable fonts or `.woff2`. The website itself loads
Anek Latin through `next/font/google`.
