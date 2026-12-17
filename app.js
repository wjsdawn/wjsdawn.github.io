(() => {
  'use strict';

  /* ------------------------------------------------------------
   * 《显影》· 第一至四章、照片墙与终章
   * 纯静态前端。插画是原创 SVG；背景音乐与照片墙图片使用本地文件。
   * ------------------------------------------------------------ */

  const STORAGE_KEY = 'xianying.our2027.v1';
  const MAX_WISH_LENGTH = 24;
  // 终章愿望默认留空。之后想把一句话预先写进相纸，可以填在这里；她在任何设备上打开都会看到。
  const PRESET_WISH = '';
  // 2027-01-01 00:00:00（北京时间，UTC+8）。
  const NEW_YEAR_2027 = Date.UTC(2026, 11, 31, 16, 0, 0);
  const BGM_VOLUME = 0.55;

  // 照片墙：134 个不同内容的图片，恰好填满下面 134 个 '#' 格子。
  // 图片来源见同目录 wall-images.js（由 显影2027/图片 生成，已排除 8 个完全相同副本）。
  const WALL_IMAGES = Array.isArray(window.XIANYING_WALL_IMAGES) ? window.XIANYING_WALL_IMAGES : [];
  const HEART_ROWS = [
    '..###...###..',
    '.#####.#####.',
    '.###########.',
    '.###########.',
    '.###########.',
    '.###########.',
    '.###########.',
    '.###########.',
    '.###########.',
    '..#########..',
    '..#########..',
    '...#######...',
    '...#######...',
    '....#####....',
    '.....###.....',
    '......#......'
  ];

  /* ---------- 封面插画：一台等待拍照的拍立得 ---------- */

  const ART = {
    cover: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="暖光下的一台拍立得相机">
  <defs>
    <radialGradient id="cvBg" cx="50%" cy="42%" r="75%">
      <stop offset="0" stop-color="#e9b588"/><stop offset=".55" stop-color="#a66559"/><stop offset="1" stop-color="#3b2b34"/>
    </radialGradient>
    <linearGradient id="cvBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff6e3"/><stop offset="1" stop-color="#dcc6a7"/>
    </linearGradient>
    <linearGradient id="cvLens" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1f2738"/><stop offset=".5" stop-color="#0c111b"/><stop offset="1" stop-color="#2e3d54"/>
    </linearGradient>
    <radialGradient id="cvGlass" cx="40%" cy="35%" r="70%">
      <stop offset="0" stop-color="#aac7d0"/><stop offset=".45" stop-color="#38627c"/><stop offset="1" stop-color="#172633"/>
    </radialGradient>
    <radialGradient id="cvFlash" cx="50%" cy="40%" r="60%">
      <stop offset="0" stop-color="#fffdf3"/><stop offset="1" stop-color="#e9d9b8"/>
    </radialGradient>
    <linearGradient id="cvRainbow" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#e67467"/><stop offset=".25" stop-color="#f1ae6d"/><stop offset=".5" stop-color="#f5d88d"/><stop offset=".75" stop-color="#90b8a0"/><stop offset="1" stop-color="#6f9ec0"/>
    </linearGradient>
    <linearGradient id="cvStrip" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a69c8c"/><stop offset=".52" stop-color="#55575d"/><stop offset="1" stop-color="#efe0c8"/>
    </linearGradient>
    <filter id="cvBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="cvShadow" x="-30%" y="-30%" width="160%" height="180%">
      <feDropShadow dx="0" dy="12" stdDeviation="10" flood-color="#1a1114" flood-opacity=".42"/>
    </filter>
  </defs>
  <rect width="400" height="400" fill="url(#cvBg)"/>
  <circle cx="200" cy="168" r="140" fill="#ffd59c" opacity=".28" filter="url(#cvBlur)"/>
  <g fill="#ffe6be">
    <circle cx="48" cy="70" r="32" opacity=".14" filter="url(#cvBlur)"/>
    <circle cx="350" cy="62" r="38" opacity=".12" filter="url(#cvBlur)"/>
    <circle cx="110" cy="48" r="12" opacity=".18"/>
    <circle cx="292" cy="56" r="8" opacity=".22"/>
    <circle cx="360" cy="128" r="10" opacity=".16"/>
    <circle cx="36" cy="166" r="6" opacity=".16"/>
  </g>
  <ellipse cx="200" cy="346" rx="146" ry="19" fill="#1d131c" opacity=".5" filter="url(#cvBlur)"/>

  <!-- 从相机下方吐出的相纸 -->
  <g transform="rotate(-3.2 200 325)" filter="url(#cvShadow)">
    <rect x="164" y="282" width="72" height="98" rx="2.5" fill="#fbf5e9"/>
    <rect x="170" y="288" width="60" height="62" rx="1" fill="url(#cvStrip)"/>
    <circle cx="210" cy="310" r="12" fill="#ffd9a1" opacity=".7"/>
    <path d="M170 337 Q186 319 200 331 Q214 319 230 332 L230 350 L170 350 Z" fill="#394960" opacity=".8"/>
    <text x="200" y="367" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="7" letter-spacing="1.5" fill="#816b55">OUR 2027</text>
  </g>

  <!-- 相机机身 -->
  <g filter="url(#cvShadow)">
    <rect x="92" y="100" width="216" height="54" rx="17" fill="#f1e3ca"/>
    <rect x="99" y="105" width="60" height="6" rx="3" fill="#fff8e9" opacity=".6"/>
    <rect x="62" y="130" width="276" height="179" rx="24" fill="url(#cvBody)"/>
    <rect x="62" y="130" width="276" height="179" rx="24" fill="none" stroke="#c9ad8c" stroke-width="2" opacity=".45"/>
    <rect x="82" y="144" width="13" height="66" rx="6.5" fill="url(#cvRainbow)" opacity=".9"/>

    <!-- 闪光灯 -->
    <rect x="102" y="111" width="45" height="25" rx="6" fill="#3c302c"/>
    <rect x="107" y="115" width="35" height="17" rx="4" fill="url(#cvFlash)"/>
    <!-- 取景窗 -->
    <rect x="235" y="113" width="45" height="25" rx="6" fill="#2c303b"/>
    <circle cx="251" cy="125.5" r="8.5" fill="#788b9d"/>
    <circle cx="248.5" cy="123" r="2.8" fill="#d8e9f1" opacity=".7"/>
    <!-- 红色快门 -->
    <circle cx="320" cy="131" r="10" fill="#cb5a4c"/>
    <circle cx="318" cy="128.5" r="3.4" fill="#ffc0aa" opacity=".65"/>

    <!-- 镜头 -->
    <circle cx="200" cy="219" r="70" fill="#343138"/>
    <circle cx="200" cy="219" r="63" fill="url(#cvLens)"/>
    <circle cx="200" cy="219" r="51" fill="none" stroke="#667181" stroke-width="2.5" opacity=".55"/>
    <circle cx="200" cy="219" r="40" fill="url(#cvGlass)"/>
    <circle cx="200" cy="219" r="40" fill="none" stroke="#0c121b" stroke-width="4"/>
    <ellipse cx="185" cy="201" rx="15" ry="8" fill="#fff8e6" opacity=".5" transform="rotate(-28 185 201)"/>
    <circle cx="219" cy="236" r="5.5" fill="#fff" opacity=".23"/>
    <text x="200" y="300" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="7.5" letter-spacing="1.9" fill="#76634f">XIANYING · INSTANT FILM</text>

    <!-- 机身反光 -->
    <path d="M85 139 Q96 136 110 136" fill="none" stroke="#fff8e8" stroke-width="2.4" stroke-linecap="round" opacity=".65"/>
    <path d="M276 140 Q294 142 312 140" fill="none" stroke="#a0886e" stroke-width="1.4" stroke-linecap="round" opacity=".35"/>
  </g>

  <!-- 细小的星芒 -->
  <g fill="#ffe9c4">
    <path d="M335 86 l2.5 7 7 2.5 -7 2.5 -2.5 7 -2.5 -7 -7 -2.5 7 -2.5z" opacity=".8"/>
    <path d="M57 158 l1.8 5 5 1.8 -5 1.8 -1.8 5 -1.8 -5 -5 -1.8 5 -1.8z" opacity=".55"/>
    <circle cx="345" cy="177" r="1.8" opacity=".5"/>
    <circle cx="42" cy="112" r="1.2" opacity=".45"/>
  </g>
</svg>`,

    /* ---------- 01 黑糖珍珠味：两杯香草圣代 ---------- */

    icecream: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="暖色灯光下，两杯香草圣代并排放在桌上">
  <defs>
    <linearGradient id="icBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fde3bb"/><stop offset=".48" stop-color="#f2b18b"/><stop offset="1" stop-color="#bd635d"/>
    </linearGradient>
    <radialGradient id="icGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#fff3c8" stop-opacity=".85"/><stop offset="1" stop-color="#fff3c8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="icTable" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a7574d"/><stop offset="1" stop-color="#6c3237"/>
    </linearGradient>
    <linearGradient id="icCream" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fffdf2"/><stop offset=".55" stop-color="#fff0c8"/><stop offset="1" stop-color="#ebca87"/>
    </linearGradient>
    <linearGradient id="icGlass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".45" stop-color="#ffffff" stop-opacity=".13"/><stop offset="1" stop-color="#ffffff" stop-opacity=".45"/>
    </linearGradient>
    <filter id="icBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>
    <filter id="icSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
  </defs>
  <rect width="400" height="400" fill="url(#icBg)"/>
  <circle cx="64" cy="72" r="42" fill="#ffe7be" opacity=".4" filter="url(#icBlur)"/>
  <circle cx="322" cy="78" r="50" fill="#ffe0b1" opacity=".3" filter="url(#icBlur)"/>
  <circle cx="118" cy="86" r="13" fill="#fff3d3" opacity=".28"/>
  <circle cx="290" cy="132" r="18" fill="#fff1cc" opacity=".22"/>
  <circle cx="344" cy="140" r="9" fill="#ffe4b6" opacity=".35"/>
  <circle cx="46" cy="148" r="7" fill="#ffe2b1" opacity=".25"/>
  <circle cx="252" cy="62" r="8" fill="#ffe6bd" opacity=".26"/>
  <ellipse cx="200" cy="140" rx="172" ry="112" fill="url(#icGlow)"/>

  <!-- 桌面 -->
  <path d="M0 272 Q160 247 400 268 L400 400 L0 400 Z" fill="url(#icTable)"/>
  <path d="M0 272 Q160 247 400 268" fill="none" stroke="#f4cba4" stroke-width="2" opacity=".32"/>
  <ellipse cx="154" cy="322" rx="70" ry="15" fill="#2c1318" opacity=".28" filter="url(#icSoft)"/>
  <ellipse cx="266" cy="330" rx="56" ry="12" fill="#2c1318" opacity=".24" filter="url(#icSoft)"/>

  <!-- 左边那杯 -->
  <g>
    <ellipse cx="154" cy="322" rx="42" ry="9.5" fill="#ffe9c7" opacity=".2"/>
    <ellipse cx="154" cy="322" rx="42" ry="9.5" fill="none" stroke="#fbe8cb" stroke-width="2" opacity=".78"/>
    <path d="M154 322 V262" fill="none" stroke="#f8e3c5" stroke-width="6" stroke-linecap="round" opacity=".9"/>
    <path d="M124 190 C126 236 136 260 154 266 C172 260 182 236 184 190 Z" fill="url(#icGlass)" stroke="#fdebd2" stroke-width="2.3"/>
    <circle cx="144" cy="194" r="29" fill="url(#icCream)"/>
    <circle cx="168" cy="190" r="31" fill="url(#icCream)"/>
    <circle cx="154" cy="172" r="29" fill="url(#icCream)"/>
    <path d="M133 184 Q153 164 177 178" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".55"/>
    <ellipse cx="145" cy="163" rx="10" ry="5" fill="#ffffff" opacity=".72" transform="rotate(-25 145 163)"/>
    <ellipse cx="174" cy="182" rx="5" ry="2.5" fill="#ffffff" opacity=".5" transform="rotate(-24 174 182)"/>
    <path d="M136 159 Q144 168 151 162 Q160 154 170 160 Q176 163 179 169" fill="none" stroke="#d79b55" stroke-width="3" stroke-linecap="round" opacity=".85"/>
    <g transform="rotate(-16 174 137)">
      <rect x="168" y="103" width="12" height="56" rx="3" fill="#e8b97d"/>
      <path d="M170 113 h8 M170 123 h8 M170 133 h8 M170 143 h8" stroke="#bb854f" stroke-width="1.4" opacity=".7"/>
    </g>
    <path d="M122 190 C140 201 168 201 186 190" fill="none" stroke="#fff7e6" stroke-width="3" stroke-linecap="round" opacity=".85"/>
    <path d="M131 209 C130 231 137 249 144 256" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".46"/>
  </g>

  <!-- 右边那杯 -->
  <g>
    <ellipse cx="266" cy="329" rx="34" ry="8" fill="#ffe9c7" opacity=".2"/>
    <ellipse cx="266" cy="329" rx="34" ry="8" fill="none" stroke="#fbe8cb" stroke-width="2" opacity=".78"/>
    <path d="M266 329 V285" fill="none" stroke="#f8e3c5" stroke-width="5" stroke-linecap="round" opacity=".9"/>
    <path d="M245 227 C247 263 253 281 266 286 C279 281 285 263 287 227 Z" fill="url(#icGlass)" stroke="#fdebd2" stroke-width="2.2"/>
    <circle cx="257" cy="232" r="22" fill="url(#icCream)"/>
    <circle cx="276" cy="230" r="23" fill="url(#icCream)"/>
    <circle cx="266" cy="213" r="23" fill="url(#icCream)"/>
    <ellipse cx="257" cy="205" rx="8" ry="4" fill="#ffffff" opacity=".72" transform="rotate(-25 257 205)"/>
    <path d="M250 207 Q264 194 282 209" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity=".52"/>
    <path d="M270 208 Q277 216 285 207" fill="none" stroke="#d79b55" stroke-width="2.5" stroke-linecap="round" opacity=".75"/>
    <path d="M243 227 C255 236 278 236 289 227" fill="none" stroke="#fff7e6" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
  </g>

  <!-- 细小的光点 -->
  <g fill="#fff3d0" opacity=".76">
    <path d="M96 121 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z"/>
    <path d="M312 148 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z" opacity=".7"/>
    <circle cx="295" cy="95" r="2.2"/><circle cx="112" cy="92" r="1.6"/>
  </g>
</svg>`,

    /* ---------- 02 晚间漫步：夜里的母校 ---------- */

    school: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="夜晚的校门口，暖黄路灯下两个并肩的人影">
  <defs>
    <linearGradient id="scSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0e1b2e"/><stop offset=".55" stop-color="#263b58"/><stop offset="1" stop-color="#6a5b63"/>
    </linearGradient>
    <radialGradient id="scLamp" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffd99f" stop-opacity=".95"/><stop offset=".3" stop-color="#ffc67c" stop-opacity=".45"/><stop offset="1" stop-color="#ffb56c" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="scBeam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffc77d" stop-opacity=".3"/><stop offset="1" stop-color="#ffc77d" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="scGround" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b2d3b"/><stop offset="1" stop-color="#101521"/>
    </linearGradient>
    <filter id="scBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="scSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4"/></filter>
  </defs>
  <rect width="400" height="400" fill="url(#scSky)"/>
  <g fill="#f9e8c8">
    <circle cx="46" cy="48" r="1.4" opacity=".7"/><circle cx="82" cy="88" r="1.1" opacity=".55"/>
    <circle cx="123" cy="42" r="1.7" opacity=".65"/><circle cx="168" cy="76" r="1" opacity=".45"/>
    <circle cx="219" cy="46" r="1.3" opacity=".66"/><circle cx="256" cy="96" r="1.1" opacity=".48"/>
    <circle cx="295" cy="48" r="1.9" opacity=".76"/><circle cx="357" cy="86" r="1.2" opacity=".6"/>
    <circle cx="370" cy="124" r="1.6" opacity=".46"/><circle cx="24" cy="117" r="1.1" opacity=".5"/>
    <circle cx="90" cy="136" r="1.3" opacity=".38"/><circle cx="274" cy="62" r="1.1" opacity=".48"/>
  </g>
  <path d="M323 49 a22 22 0 1 0 15 36 a18 18 0 1 1 -15 -36Z" fill="#ffe7b4" opacity=".86"/>
  <ellipse cx="120" cy="122" rx="84" ry="6" fill="#b7bad0" opacity=".08" filter="url(#scSoft)"/>

  <!-- 学校 -->
  <g>
    <rect x="58" y="168" width="284" height="128" rx="3" fill="#1d2c42"/>
    <rect x="58" y="168" width="284" height="7" fill="#3c526c" opacity=".5"/>
    <g fill="#f5cf92">
      <rect x="76" y="186" width="14" height="20" rx="1.5" opacity=".85"/>
      <rect x="106" y="186" width="14" height="20" rx="1.5" opacity=".24"/>
      <rect x="136" y="186" width="14" height="20" rx="1.5" opacity=".58"/>
      <rect x="76" y="216" width="14" height="20" rx="1.5" opacity=".24"/>
      <rect x="106" y="216" width="14" height="20" rx="1.5" opacity=".76"/>
      <rect x="136" y="216" width="14" height="20" rx="1.5" opacity=".2"/>
      <rect x="76" y="246" width="14" height="20" rx="1.5" opacity=".55"/>
      <rect x="106" y="246" width="14" height="20" rx="1.5" opacity=".22"/>
      <rect x="136" y="246" width="14" height="20" rx="1.5" opacity=".3"/>
      <rect x="250" y="186" width="14" height="20" rx="1.5" opacity=".24"/>
      <rect x="280" y="186" width="14" height="20" rx="1.5" opacity=".7"/>
      <rect x="310" y="186" width="14" height="20" rx="1.5" opacity=".3"/>
      <rect x="250" y="216" width="14" height="20" rx="1.5" opacity=".72"/>
      <rect x="280" y="216" width="14" height="20" rx="1.5" opacity=".24"/>
      <rect x="310" y="216" width="14" height="20" rx="1.5" opacity=".62"/>
      <rect x="250" y="246" width="14" height="20" rx="1.5" opacity=".28"/>
      <rect x="280" y="246" width="14" height="20" rx="1.5" opacity=".48"/>
      <rect x="310" y="246" width="14" height="20" rx="1.5" opacity=".22"/>
    </g>
    <g fill="#c89762" opacity=".35">
      <rect x="82" y="206" width="2" height="50"/><rect x="112" y="206" width="2" height="50"/><rect x="142" y="206" width="2" height="50"/>
      <rect x="256" y="206" width="2" height="50"/><rect x="286" y="206" width="2" height="50"/><rect x="316" y="206" width="2" height="50"/>
    </g>
    <rect x="170" y="138" width="60" height="158" fill="#243850"/>
    <path d="M158 138 L200 108 L242 138 Z" fill="#334862"/>
    <path d="M158 138 L200 108 L242 138" fill="none" stroke="#617b98" stroke-width="1.2" opacity=".42"/>
    <circle cx="200" cy="156" r="8" fill="#ecd6a8" opacity=".88"/>
    <circle cx="200" cy="156" r="6" fill="#2d3d54"/>
    <path d="M200 151.5 V156 L203 157.5" fill="none" stroke="#ecd6a8" stroke-width="1.3" stroke-linecap="round"/>
    <rect x="149" y="180" width="102" height="24" rx="3" fill="#edd4a3"/>
    <text x="200" y="197.5" text-anchor="middle" font-family="'KaiTi','STKaiti','SimSun',serif" font-size="14" letter-spacing="1" fill="#45302a">楚水实验学校</text>
    <rect x="184" y="266" width="32" height="30" rx="2" fill="#0e1828"/>
    <path d="M200 268 V296" stroke="#41566f" stroke-width="1.2" opacity=".5"/>
    <path d="M342 170 V294" stroke="#627f9c" stroke-width="1.1" opacity=".3"/>
  </g>

  <!-- 树影 -->
  <g fill="#0d1927">
    <ellipse cx="30" cy="230" rx="58" ry="76"/>
    <ellipse cx="62" cy="194" rx="35" ry="48"/>
    <rect x="31" y="258" width="9" height="100"/>
    <ellipse cx="376" cy="222" rx="42" ry="64"/>
    <rect x="370" y="258" width="9" height="100"/>
  </g>

  <!-- 地面 -->
  <rect x="0" y="294" width="400" height="106" fill="url(#scGround)"/>
  <path d="M0 295 Q200 287 400 295" fill="none" stroke="#8895ae" stroke-width="1" opacity=".3"/>
  <path d="M174 400 Q190 334 196 296 L209 296 Q220 334 248 400 Z" fill="#363a4d" opacity=".28"/>

  <!-- 暖黄路灯与光 -->
  <circle cx="298" cy="148" r="112" fill="url(#scLamp)" opacity=".8" filter="url(#scBlur)"/>
  <path d="M281 152 L174 364 L396 364 Z" fill="url(#scBeam)" opacity=".8"/>
  <ellipse cx="232" cy="352" rx="150" ry="24" fill="#ffca85" opacity=".17" filter="url(#scBlur)"/>
  <path d="M318 360 V170 Q318 144 294 144 H292" fill="none" stroke="#0b1420" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M279 127 H305 L313 146 H272 Z" fill="#131e2e"/>
  <ellipse cx="292" cy="148" rx="14" ry="5" fill="#ffe4af"/>
  <circle cx="292" cy="148" r="24" fill="#ffd08b" opacity=".35" filter="url(#scSoft)"/>

  <!-- 并肩的两个人 -->
  <g opacity=".98">
    <g transform="translate(173 291)">
      <ellipse cx="0" cy="92" rx="24" ry="5" fill="#050b13" opacity=".55"/>
      <path d="M-8 42 L-8 86 L-2 86 L0 54 L3 54 L5 86 L11 86 L11 42 Z" fill="#0d1726"/>
      <path d="M-12 14 Q-16 28 -10 45 L11 45 Q16 26 11 14 Q3 8 -3 9 Q-9 10 -12 14 Z" fill="#132033"/>
      <path d="M9 20 Q21 27 29 31" fill="none" stroke="#132033" stroke-width="7" stroke-linecap="round"/>
      <circle cx="29.5" cy="31.5" r="3.6" fill="#132033"/>
      <circle cx="0" cy="0" r="12" fill="#0b1524"/>
      <path d="M-3 -1.5 h6" stroke="#e4b88f" stroke-width="1.3" stroke-linecap="round" opacity=".72"/>
      <path d="M9 2 Q16 10 10 26" fill="none" stroke="#f6bf82" stroke-width="2" stroke-linecap="round" opacity=".6"/>
      <path d="M13 29 Q15 46 10 62" fill="none" stroke="#f6bf82" stroke-width="1.3" stroke-linecap="round" opacity=".28"/>
    </g>
    <g transform="translate(229 299)">
      <ellipse cx="0" cy="90" rx="24" ry="5" fill="#050b13" opacity=".5"/>
      <path d="M-11 -4 Q-17 14 -12 35 L-8 40 L12 38 Q18 15 10 -3 Z" fill="#0b1422"/>
      <path d="M-7 58 L-9 83 L-3 85 L0 67 L3 85 L9 82 L8 58 Z" fill="#0d1726"/>
      <path d="M-10 12 Q-14 30 -20 61 Q-19 68 -8 69 L13 68 Q21 62 15 55 Q11 34 8 14 Q0 9 -10 12 Z" fill="#111d2f"/>
      <circle cx="0" cy="0" r="11" fill="#0c1626"/>
      <path d="M-8 21 Q-16 31 -7 37" fill="none" stroke="#111d2f" stroke-width="6" stroke-linecap="round"/>
      <path d="M8 1 Q15 9 11 22" fill="none" stroke="#f6bf82" stroke-width="2" stroke-linecap="round" opacity=".62"/>
      <path d="M13 24 Q15 42 12 55" fill="none" stroke="#f6bf82" stroke-width="1.3" stroke-linecap="round" opacity=".28"/>
    </g>
  </g>

  <!-- 灯下浮尘 -->
  <g fill="#ffd79e">
    <circle cx="268" cy="196" r="1.7" opacity=".5"/><circle cx="326" cy="222" r="1.2" opacity=".42"/>
    <circle cx="244" cy="172" r="1.1" opacity=".38"/><circle cx="304" cy="244" r="1.5" opacity=".3"/>
    <circle cx="340" cy="178" r="0.9" opacity=".46"/>
  </g>
</svg>`,

    /* ---------- 03 新的体验：电影票根 ---------- */

    tickets: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="两张叠放的电影票根，上面写着心迷宫三重罪">
  <defs>
    <linearGradient id="tkBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#211323"/><stop offset=".55" stop-color="#3e1d2d"/><stop offset="1" stop-color="#22101d"/>
    </linearGradient>
    <linearGradient id="tkPaper" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fcf3e2"/><stop offset="1" stop-color="#ecd8bb"/>
    </linearGradient>
    <radialGradient id="tkWarm" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffb781" stop-opacity=".4"/><stop offset="1" stop-color="#ffb781" stop-opacity="0"/>
    </radialGradient>
    <filter id="tkBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>
    <filter id="tkSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
    <filter id="tkShadow" x="-20%" y="-25%" width="140%" height="160%">
      <feDropShadow dx="0" dy="10" stdDeviation="8" flood-color="#0d0710" flood-opacity=".55"/>
    </filter>
    <clipPath id="tkClip"><rect x="58" y="148" width="262" height="134" rx="12"/></clipPath>
  </defs>
  <rect width="400" height="400" fill="url(#tkBg)"/>
  <circle cx="332" cy="66" r="110" fill="#ffb680" opacity=".18" filter="url(#tkBlur)"/>
  <circle cx="48" cy="322" r="100" fill="#e16377" opacity=".12" filter="url(#tkBlur)"/>
  <g fill="#ffcf9f">
    <circle cx="44" cy="82" r="26" opacity=".09" filter="url(#tkBlur)"/>
    <circle cx="96" cy="42" r="12" opacity=".1" filter="url(#tkBlur)"/>
    <circle cx="362" cy="182" r="20" opacity=".1" filter="url(#tkBlur)"/>
    <circle cx="354" cy="278" r="8" opacity=".18"/>
    <circle cx="44" cy="254" r="5" opacity=".18"/>
    <circle cx="78" cy="306" r="3" opacity=".25"/>
    <circle cx="358" cy="38" r="4" opacity=".22"/>
  </g>

  <!-- 后面那张票 -->
  <g transform="rotate(9 220 190)" filter="url(#tkShadow)">
    <rect x="118" y="102" width="230" height="116" rx="10" fill="#e8cba7"/>
    <rect x="118" y="102" width="230" height="116" rx="10" fill="none" stroke="#c4a377" stroke-width="1.4" opacity=".4"/>
    <line x1="307" y1="112" x2="307" y2="208" stroke="#b08e68" stroke-width="1.4" stroke-dasharray="3 5" opacity=".55"/>
    <text x="137" y="130" font-family="Georgia,'Times New Roman',serif" font-size="8" letter-spacing="2.2" fill="#806756">ONE NIGHT · TWO TICKETS</text>
    <text x="137" y="166" font-family="'Songti SC','STSong','SimSun',serif" font-size="19" fill="#533c33" opacity=".8">说走就走的一场电影</text>
    <text x="137" y="190" font-family="Georgia,'Times New Roman',serif" font-size="9" letter-spacing="1.8" fill="#806756">SURPRISE PLAN</text>
  </g>

  <!-- 前面那张票 -->
  <g transform="rotate(-7 190 215)" filter="url(#tkShadow)">
    <rect x="58" y="148" width="262" height="134" rx="12" fill="url(#tkPaper)"/>
    <g clip-path="url(#tkClip)">
      <rect x="58" y="148" width="262" height="31" fill="#d76d63"/>
      <rect x="58" y="148" width="262" height="31" fill="url(#tkWarm)" opacity=".4"/>
      <text x="80" y="168" font-family="'Microsoft YaHei','PingFang SC',sans-serif" font-size="11" letter-spacing="2.2" fill="#fff4e3">万达影城 · 今晚见</text>
      <circle cx="307" cy="162" r="1.8" fill="#ffe8cd" opacity=".7"/>
      <circle cx="299" cy="162" r="1.1" fill="#ffe8cd" opacity=".6"/>
      <rect x="275" y="154" width="19" height="19" rx="9.5" fill="none" stroke="#ffe8cd" stroke-width="1" opacity=".55"/>
      <text x="284.5" y="167" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="8" fill="#ffe8cd">2</text>
    </g>

    <line x1="264" y1="179" x2="264" y2="282" stroke="#bca07d" stroke-width="1.5" stroke-dasharray="2 6" stroke-linecap="round"/>
    <text x="80" y="212" font-family="'Songti SC','STSong','SimSun',serif" font-size="25" font-weight="700" fill="#37251e">心迷宫三重罪</text>
    <text x="80" y="236" font-family="'Microsoft YaHei','PingFang SC',sans-serif" font-size="11" letter-spacing="1" fill="#775b4a">悬疑片 · 就它了</text>
    <text x="80" y="258" font-family="'Microsoft YaHei','PingFang SC',sans-serif" font-size="11" letter-spacing="1" fill="#775b4a">二十分钟后，开场。</text>
    <text x="80" y="274" font-family="Georgia,'Times New Roman',serif" font-size="7" letter-spacing="1.3" fill="#ab8c69">ADMIT TWO · ONE LITTLE NIGHT</text>

    <text x="291" y="192" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="8" letter-spacing="1.5" fill="#7e614f">ADMIT</text>
    <text x="291" y="216" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="21" fill="#b2544b">TWO</text>
    <text x="291" y="235" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="7.5" letter-spacing="1" fill="#7e614f">TO NIGHT</text>
    <g stroke="#6b5546" stroke-width="1" opacity=".5">
      <path d="M274 250 V270 M277 250 V270 M281 250 V270 M286 250 V270 M288 250 V270 M292 250 V270 M297 250 V270 M301 250 V270 M305 250 V270"/>
    </g>
    <rect x="58" y="148" width="262" height="134" rx="12" fill="none" stroke="#fff7e9" stroke-width="1" opacity=".38"/>
  </g>

  <!-- 心有灵犀的小印章 -->
  <g transform="rotate(9 319 108)">
    <circle cx="319" cy="108" r="39" fill="#2c1726" opacity=".55"/>
    <circle cx="319" cy="108" r="38" fill="none" stroke="#f2ae9a" stroke-width="2" opacity=".9"/>
    <circle cx="319" cy="108" r="32" fill="none" stroke="#f2ae9a" stroke-width="1" stroke-dasharray="2 4" opacity=".72"/>
    <text x="319" y="106" text-anchor="middle" font-family="'KaiTi','STKaiti','STSong',serif" font-size="15" fill="#f4b6a4">心有</text>
    <text x="319" y="123" text-anchor="middle" font-family="'KaiTi','STKaiti','STSong',serif" font-size="15" fill="#f4b6a4">灵犀</text>
  </g>

  <g fill="#ffe6bf">
    <path d="M64 112 l2.6 7.5 7.5 2.6 -7.5 2.6 -2.6 7.5 -2.6 -7.5 -7.5 -2.6 7.5 -2.6z" opacity=".7"/>
    <path d="M366 246 l1.8 5.2 5.2 1.8 -5.2 1.8 -1.8 5.2 -1.8 -5.2 -5.2 -1.8 5.2 -1.8z" opacity=".55"/>
    <circle cx="112" cy="318" r="1.8" opacity=".5"/>
    <circle cx="348" cy="164" r="1.2" opacity=".55"/>
  </g>
</svg>`,

    /* ---------- 04 失眠的理由：鸳鸯火锅 ---------- */

    hotpot: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="火锅店里，一锅热气腾腾的鸳鸯火锅和两副碗筷">
  <defs>
    <radialGradient id="hpBg" cx="50%" cy="34%" r="82%">
      <stop offset="0" stop-color="#7a3036"/><stop offset=".5" stop-color="#421b26"/><stop offset="1" stop-color="#200f17"/>
    </radialGradient>
    <radialGradient id="hpLamp" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffd793" stop-opacity=".55"/><stop offset="1" stop-color="#ffd793" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="hpTable" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#763d39"/><stop offset="1" stop-color="#351820"/>
    </linearGradient>
    <radialGradient id="hpSoupPale" cx="50%" cy="50%" r="65%">
      <stop offset="0" stop-color="#ffe9bc"/><stop offset="1" stop-color="#d9ac70"/>
    </radialGradient>
    <radialGradient id="hpSoupRed" cx="55%" cy="55%" r="65%">
      <stop offset="0" stop-color="#e26842"/><stop offset="1" stop-color="#922b26"/>
    </radialGradient>
    <linearGradient id="hpCopper" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f4d19b"/><stop offset=".5" stop-color="#c28f5d"/><stop offset="1" stop-color="#764a34"/>
    </linearGradient>
    <radialGradient id="hpBowl" cx="50%" cy="40%" r="72%">
      <stop offset="0" stop-color="#fff5e2"/><stop offset="1" stop-color="#e2c8a2"/>
    </radialGradient>
    <filter id="hpBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>
    <filter id="hpSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4"/></filter>
    <clipPath id="hpInner"><ellipse cx="200" cy="222" rx="118" ry="60"/></clipPath>
  </defs>
  <rect width="400" height="400" fill="url(#hpBg)"/>
  <circle cx="200" cy="104" r="112" fill="url(#hpLamp)"/>
  <g fill="#ffd6a0">
    <circle cx="56" cy="62" r="24" opacity=".08" filter="url(#hpBlur)"/>
    <circle cx="344" cy="72" r="28" opacity=".09" filter="url(#hpBlur)"/>
    <circle cx="104" cy="51" r="7" opacity=".18"/>
    <circle cx="321" cy="121" r="5" opacity=".2"/>
    <circle cx="42" cy="154" r="6" opacity=".14"/>
    <circle cx="362" cy="192" r="4" opacity=".16"/>
  </g>

  <!-- 桌面 -->
  <path d="M0 270 Q200 236 400 270 L400 400 L0 400 Z" fill="url(#hpTable)"/>
  <path d="M0 270 Q200 236 400 270" fill="none" stroke="#f4c59a" stroke-width="2" opacity=".22"/>
  <ellipse cx="200" cy="314" rx="170" ry="55" fill="#1a0c11" opacity=".45" filter="url(#hpBlur)"/>

  <!-- 锅后的热气 -->
  <g fill="none" stroke="#ffe8cf" stroke-linecap="round" filter="url(#hpSoft)">
    <path d="M154 192 C142 168 164 148 154 122 C146 100 162 84 158 66" stroke-width="6" opacity=".16"/>
    <path d="M188 184 C176 154 198 134 190 108 C184 88 198 72 196 52" stroke-width="8" opacity=".14"/>
    <path d="M232 182 C220 150 246 132 238 104 C232 84 246 68 244 46" stroke-width="7" opacity=".16"/>
    <path d="M266 195 C252 168 272 146 264 122 C258 102 270 88 268 68" stroke-width="5" opacity=".13"/>
  </g>

  <!-- 锅耳 -->
  <g>
    <rect x="42" y="211" width="50" height="16" rx="8" fill="#8c5f42"/>
    <rect x="308" y="211" width="50" height="16" rx="8" fill="#8c5f42"/>
    <rect x="47" y="214" width="40" height="3" rx="1.5" fill="#f1c38f" opacity=".45"/>
    <rect x="313" y="214" width="40" height="3" rx="1.5" fill="#f1c38f" opacity=".45"/>
  </g>

  <!-- 铜色锅身 -->
  <path d="M72 222 Q86 300 200 303 Q314 300 328 222 Z" fill="url(#hpCopper)"/>
  <path d="M101 266 Q139 297 199 301" fill="none" stroke="#ffe3b0" stroke-width="3" stroke-linecap="round" opacity=".25"/>
  <ellipse cx="200" cy="222" rx="128" ry="67" fill="#dbb17b"/>
  <ellipse cx="200" cy="222" rx="123" ry="63" fill="#986747"/>
  <ellipse cx="200" cy="222" rx="118" ry="60" fill="#2b1518"/>

  <!-- 鸳鸯汤底 -->
  <g clip-path="url(#hpInner)">
    <rect x="80" y="160" width="240" height="126" fill="url(#hpSoupPale)"/>
    <path d="M200 160 C178 190 224 246 200 284 L322 284 L322 160 Z" fill="url(#hpSoupRed)"/>
    <path d="M200 160 C178 190 224 246 200 284" fill="none" stroke="#f1c58f" stroke-width="5" opacity=".72"/>
    <g fill="#fbe8c1" opacity=".5">
      <ellipse cx="153" cy="203" rx="17" ry="4" opacity=".38"/>
      <ellipse cx="174" cy="243" rx="12" ry="3" opacity=".32"/>
      <ellipse cx="264" cy="198" rx="22" ry="5" opacity=".24"/>
      <ellipse cx="244" cy="252" rx="15" ry="4" opacity=".22"/>
    </g>
    <g fill="#ffd591" opacity=".5">
      <circle cx="134" cy="222" r="5"/><circle cx="160" cy="232" r="2.4"/><circle cx="174" cy="212" r="1.8"/>
      <circle cx="230" cy="211" r="3"/><circle cx="260" cy="238" r="4"/><circle cx="289" cy="207" r="2.4"/>
      <circle cx="220" cy="259" r="2"/><circle cx="282" cy="252" r="1.8"/>
    </g>
    <g fill="none" stroke="#ffe0ac" stroke-width="1.3" opacity=".45">
      <circle cx="151" cy="221" r="4"/><circle cx="238" cy="231" r="5"/><circle cx="270" cy="218" r="3.5"/>
    </g>
    <!-- 清汤里的葱段、小香菇与枸杞 -->
    <g>
      <ellipse cx="142" cy="196" rx="8" ry="3" fill="#6c9a6f"/>
      <ellipse cx="177" cy="226" rx="6" ry="2.4" fill="#85ae7b"/>
      <ellipse cx="121" cy="222" rx="5" ry="2" fill="#e45b41"/>
      <ellipse cx="160" cy="253" rx="7" ry="2.5" fill="#86aa79"/>
      <ellipse cx="182" cy="201" rx="4.5" ry="1.8" fill="#e45b41"/>
      <circle cx="143" cy="243" r="5.5" fill="#f6ddb4"/><circle cx="143" cy="243" r="2" fill="#b98f5a"/>
    </g>
    <!-- 红汤里的辣椒与花椒 -->
    <g>
      <path d="M233 197 Q245 190 255 197" fill="none" stroke="#ffe0a4" stroke-width="2.5" stroke-linecap="round" opacity=".55"/>
      <path d="M271 227 Q282 222 292 229" fill="none" stroke="#ffbb72" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>
      <path d="M226 242 Q236 236 245 241" fill="none" stroke="#ffe0a4" stroke-width="2" stroke-linecap="round" opacity=".45"/>
      <ellipse cx="251" cy="210" rx="5.5" ry="2" fill="#6b2a28" transform="rotate(28 251 210)"/>
      <ellipse cx="278" cy="246" rx="5" ry="2" fill="#762b25" transform="rotate(-20 278 246)"/>
      <circle cx="221" cy="221" r="1.8" fill="#ffe4b1"/><circle cx="237" cy="262" r="1.6" fill="#ffe4b1"/>
    </g>
  </g>
  <ellipse cx="200" cy="222" rx="118" ry="60" fill="none" stroke="#f4d7ab" stroke-width="3" opacity=".78"/>
  <ellipse cx="200" cy="222" rx="126" ry="66" fill="none" stroke="#6d4530" stroke-width="2" opacity=".55"/>
  <path d="M92 190 Q102 172 121 164" fill="none" stroke="#fff3d5" stroke-width="3.5" stroke-linecap="round" opacity=".55"/>

  <!-- 左前小碗和筷子 -->
  <g transform="translate(86 337)">
    <ellipse cx="0" cy="20" rx="47" ry="13" fill="#190b11" opacity=".25" filter="url(#hpSoft)"/>
    <path d="M-42 -7 Q-36 25 0 29 Q36 25 42 -7 Z" fill="url(#hpBowl)"/>
    <ellipse cx="0" cy="-8" rx="42" ry="15" fill="#fff7e7"/>
    <ellipse cx="0" cy="-8" rx="33" ry="10" fill="#d98e62"/>
    <path d="M-25 -10 Q0 -2 25 -10" fill="none" stroke="#fff0dc" stroke-width="1.4" opacity=".55"/>
    <path d="M7 -21 L60 -73" fill="none" stroke="#f0d3ae" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M19 -15 L73 -63" fill="none" stroke="#e6c39b" stroke-width="3" stroke-linecap="round"/>
  </g>

  <!-- 右前小碗 -->
  <g transform="translate(316 345)">
    <ellipse cx="0" cy="17" rx="39" ry="11" fill="#190b11" opacity=".25" filter="url(#hpSoft)"/>
    <path d="M-36 -6 Q-30 22 0 25 Q30 22 36 -6 Z" fill="url(#hpBowl)"/>
    <ellipse cx="0" cy="-6" rx="36" ry="13" fill="#fff7e7"/>
    <ellipse cx="0" cy="-6" rx="28" ry="8.5" fill="#db9365"/>
    <path d="M-18 -17 L-62 -57" fill="none" stroke="#efd0ab" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M-7 -12 L-52 -50" fill="none" stroke="#e3bf96" stroke-width="2.6" stroke-linecap="round"/>
  </g>

  <!-- 前侧蒸汽与暖光 -->
  <g fill="none" stroke="#ffe6cc" stroke-linecap="round" filter="url(#hpSoft)" opacity=".4">
    <path d="M139 208 C129 186 147 170 139 148" stroke-width="4"/>
    <path d="M250 203 C240 183 257 167 250 147" stroke-width="4"/>
  </g>
  <g fill="#ffe4bd">
    <circle cx="124" cy="140" r="1.3" opacity=".45"/><circle cx="278" cy="124" r="1" opacity=".5"/>
    <circle cx="210" cy="86" r="1.2" opacity=".38"/><circle cx="304" cy="178" r="1.4" opacity=".26"/>
  </g>
</svg>`,

    /* ---------- 05 最开心的一天：草地野餐 ---------- */

    picnic: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="晴天的草地上铺着格子野餐垫，篮子、炸鸡桶、两杯饮料和羽毛球">
  <defs>
    <linearGradient id="pcSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8ac8d1"/><stop offset=".55" stop-color="#c3e3d1"/><stop offset="1" stop-color="#f8e5b5"/>
    </linearGradient>
    <radialGradient id="pcSun" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#fff7cb" stop-opacity=".95"/><stop offset=".5" stop-color="#ffe39a" stop-opacity=".6"/><stop offset="1" stop-color="#ffe39a" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="pcHillFar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a7cec4"/><stop offset="1" stop-color="#87b6a2"/>
    </linearGradient>
    <linearGradient id="pcHillMid" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#86b78d"/><stop offset="1" stop-color="#5c9270"/>
    </linearGradient>
    <linearGradient id="pcMeadow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9bc57d"/><stop offset="1" stop-color="#58874e"/>
    </linearGradient>
    <linearGradient id="pcBasket" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#dfad72"/><stop offset="1" stop-color="#9f683b"/>
    </linearGradient>
    <pattern id="pcGing" width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(-3) skewX(-12)">
      <rect width="36" height="36" fill="#fff0cc"/>
      <rect width="18" height="36" fill="#e8b060" opacity=".48"/>
      <rect width="36" height="18" fill="#e8b060" opacity=".45"/>
    </pattern>
    <clipPath id="pcBlanketClip"><path d="M18 287 Q205 258 392 281 L400 400 L0 400 Z"/></clipPath>
    <filter id="pcBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
    <filter id="pcSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>
  </defs>
  <rect width="400" height="400" fill="url(#pcSky)"/>
  <circle cx="300" cy="96" r="104" fill="url(#pcSun)"/>
  <circle cx="300" cy="96" r="31" fill="#fff3bd"/>

  <!-- 云朵 -->
  <g fill="#fffaf0" opacity=".88">
    <ellipse cx="82" cy="86" rx="46" ry="15"/>
    <ellipse cx="106" cy="75" rx="28" ry="15"/>
    <ellipse cx="62" cy="79" rx="22" ry="13"/>
  </g>
  <g fill="#fff8e8" opacity=".68">
    <ellipse cx="234" cy="136" rx="50" ry="12"/>
    <ellipse cx="262" cy="127" rx="30" ry="12"/>
    <ellipse cx="212" cy="129" rx="24" ry="10"/>
  </g>

  <!-- 飞鸟 -->
  <g fill="none" stroke="#617f83" stroke-width="1.6" stroke-linecap="round" opacity=".65">
    <path d="M212 73 q6 -5 12 0 q6 -5 12 0"/>
    <path d="M246 90 q4 -4 9 0 q5 -4 9 0"/>
    <path d="M187 104 q4 -3 7 0 q4 -3 7 0" opacity=".6"/>
  </g>

  <!-- 风筝 -->
  <path d="M112 138 Q128 178 158 208" fill="none" stroke="#6d7c72" stroke-width="1.2" opacity=".45"/>
  <g transform="rotate(-11 110 98)">
    <path d="M110 54 L145 96 L110 146 L75 96 Z" fill="#fff4de" stroke="#e0705b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M110 54 V146 M75 96 H145" fill="none" stroke="#e7a15d" stroke-width="1.6" opacity=".8"/>
    <path d="M110 54 L145 96 L110 96 Z" fill="#e77f68" opacity=".9"/>
    <path d="M110 54 L75 96 L110 96 Z" fill="#f4c978" opacity=".75"/>
  </g>
  <path d="M115 143 Q98 171 112 188 Q122 202 108 222" fill="none" stroke="#e88b6e" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M119 170 l9 -6 7 9 -10 4z" fill="#f2b66d"/>
  <path d="M112 199 l9 -6 7 9 -10 4z" fill="#e87f76"/>

  <!-- 远山、近坡和草地 -->
  <path d="M0 222 Q64 184 144 206 Q224 190 300 208 Q350 194 400 214 L400 400 L0 400 Z" fill="url(#pcHillFar)"/>
  <path d="M0 250 Q86 214 174 236 Q252 218 320 232 Q364 218 400 236 L400 400 L0 400 Z" fill="url(#pcHillMid)"/>
  <path d="M0 280 Q106 252 204 266 Q314 244 400 268 L400 400 L0 400 Z" fill="url(#pcMeadow)"/>

  <!-- 远处的树 -->
  <g fill="#4d7d62">
    <circle cx="52" cy="214" r="21"/><circle cx="69" cy="222" r="15"/><rect x="48" y="229" width="7" height="32"/>
    <circle cx="342" cy="209" r="24"/><circle cx="361" cy="218" r="16"/><rect x="346" y="226" width="8" height="34"/>
  </g>
  <g fill="#bfdc92" opacity=".58">
    <circle cx="30" cy="263" r="2.6"/><circle cx="42" cy="268" r="1.8"/><circle cx="76" cy="258" r="2"/>
    <circle cx="302" cy="254" r="2.4"/><circle cx="319" cy="262" r="1.9"/><circle cx="372" cy="258" r="2.2"/>
    <circle cx="387" cy="264" r="1.6"/><circle cx="146" cy="255" r="1.8"/>
  </g>

  <!-- 格子野餐垫 -->
  <path d="M18 287 Q205 258 392 281 L400 400 L0 400 Z" fill="url(#pcGing)"/>
  <path d="M18 287 Q205 258 392 281" fill="none" stroke="#fff3d6" stroke-width="3" opacity=".65"/>
  <g clip-path="url(#pcBlanketClip)" opacity=".22">
    <path d="M20 350 Q180 315 400 345" fill="none" stroke="#fff6e2" stroke-width="22"/>
    <path d="M18 390 Q200 360 400 380" fill="none" stroke="#fff6e2" stroke-width="10"/>
  </g>

  <!-- 野餐篮 -->
  <g>
    <ellipse cx="135" cy="351" rx="70" ry="12" fill="#2d2b17" opacity=".25" filter="url(#pcSoft)"/>
    <path d="M91 297 C92 228 174 228 175 297" fill="none" stroke="#b27a45" stroke-width="9"/>
    <path d="M94 291 C98 238 168 238 172 291" fill="none" stroke="#dfac72" stroke-width="3.5" opacity=".85"/>
    <path d="M88 297 L91 343 Q91 355 107 355 L161 355 Q176 355 178 341 L180 297 Z" fill="url(#pcBasket)"/>
    <path d="M88 297 H180" fill="none" stroke="#f0c38a" stroke-width="5" opacity=".9"/>
    <g fill="none" stroke="#754a27" stroke-width="1.7" opacity=".55">
      <path d="M98 303 V349 M110 302 V352 M123 300 V353 M136 298 V354 M149 297 V354 M162 297 V353 M174 300 V349"/>
      <path d="M92 314 H177 M92 329 H177 M93 343 H176"/>
    </g>
    <path d="M94 301 H174" fill="none" stroke="#f8dcae" stroke-width="2" opacity=".42"/>
    <path d="M134 294 L157 271 Q170 272 174 285 L163 300 Z" fill="#fdf0d9" opacity=".95"/>
    <path d="M147 284 Q160 273 170 281" fill="none" stroke="#e99d83" stroke-width="3" opacity=".7"/>
  </g>

  <!-- 炸鸡桶 -->
  <g transform="translate(250 318)">
    <ellipse cx="0" cy="40" rx="40" ry="9" fill="#2d2b17" opacity=".25" filter="url(#pcSoft)"/>
    <path d="M-27 -8 Q-38 -23 -24 -36 Q-11 -44 -2 -31 Q8 -23 0 -10 Z" fill="#e2aa5e"/>
    <path d="M2 -8 Q-2 -28 13 -39 Q30 -44 35 -29 Q38 -16 23 -7 Z" fill="#efc573"/>
    <path d="M13 -38 Q26 -48 35 -40 Q30 -31 18 -30 Z" fill="#fff1d4"/>
    <path d="M-15 -23 Q-7 -15 -2 -22 M10 -25 Q20 -34 27 -26" fill="none" stroke="#b77a39" stroke-width="2" stroke-linecap="round" opacity=".5"/>
    <path d="M-34 -13 L34 -13 L28 37 Q0 44 -28 37 Z" fill="#d65247"/>
    <path d="M-33 -5 L33 -5 L31 5 L-31 5 Z" fill="#f7ecd6" opacity=".95"/>
    <path d="M-24 6 L-21 6 L-20 33 L-23 34 Z" fill="#ffeacb" opacity=".8"/>
    <path d="M-11 6 L-8 6 L-8 37 L-11 37 Z" fill="#ffeacb" opacity=".8"/>
    <path d="M4 6 L7 6 L7 39 L4 39 Z" fill="#ffeacb" opacity=".8"/>
    <path d="M18 6 L21 6 L20 37 L17 37 Z" fill="#ffeacb" opacity=".8"/>
    <ellipse cx="0" cy="-13" rx="34" ry="8" fill="#b5413a"/>
    <ellipse cx="0" cy="-14" rx="30" ry="6" fill="#882d2b"/>
    <path d="M0 22 C-4 17 -11 19 -10 25 C-9 31 -2 34 0 37 C2 34 9 31 10 25 C11 19 4 17 0 22 Z" fill="#fff0d7" opacity=".85"/>
  </g>

  <!-- 两杯饮料 -->
  <g transform="translate(323 321)">
    <ellipse cx="0" cy="28" rx="18" ry="5" fill="#2d2b17" opacity=".25"/>
    <path d="M-14 -24 L-10 25 Q0 29 10 25 L14 -24 Z" fill="#fff4df"/>
    <path d="M-11.5 -2 L-8.5 22 Q0 25 8.5 22 L11.5 -2 Z" fill="#f0b35f" opacity=".9"/>
    <rect x="-16" y="-29" width="32" height="7" rx="3.5" fill="#fff9eb"/>
    <path d="M6 -29 L15 -55" fill="none" stroke="#d86155" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g transform="translate(357 325) scale(.92)">
    <ellipse cx="0" cy="28" rx="18" ry="5" fill="#2d2b17" opacity=".25"/>
    <path d="M-14 -24 L-10 25 Q0 29 10 25 L14 -24 Z" fill="#fff4df"/>
    <path d="M-11.5 -2 L-8.5 22 Q0 25 8.5 22 L11.5 -2 Z" fill="#e9c674" opacity=".9"/>
    <rect x="-16" y="-29" width="32" height="7" rx="3.5" fill="#fff9eb"/>
    <path d="M-5 -29 L-13 -53" fill="none" stroke="#739a8e" stroke-width="3" stroke-linecap="round"/>
  </g>

  <!-- 草地上的羽毛球 -->
  <g transform="translate(58 360) rotate(-24)">
    <path d="M0 0 Q-20 -14 -25 -34 Q-10 -31 0 -17 Q8 -35 20 -40 Q18 -19 8 -2 Z" fill="#fff9ee" stroke="#dfcfb4" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M0 0 Q-4 -20 0 -35" fill="none" stroke="#e2d3b8" stroke-width="1.2"/>
    <circle cx="0" cy="4" r="10" fill="#e4b474"/>
    <path d="M-6 1 Q0 -5 6 1" fill="none" stroke="#b9874f" stroke-width="1.5"/>
  </g>

  <!-- 草地边缘的小花 -->
  <g fill="#fff8e7">
    <circle cx="24" cy="303" r="3"/><circle cx="35" cy="309" r="2"/><circle cx="374" cy="300" r="2.6"/>
    <circle cx="386" cy="306" r="1.8"/><circle cx="150" cy="287" r="2"/>
  </g>
  <g fill="#f1c96e">
    <circle cx="24" cy="303" r="1.2"/><circle cx="35" cy="309" r=".8"/><circle cx="374" cy="300" r="1"/><circle cx="150" cy="287" r=".8"/>
  </g>
</svg>`,

    /* ---------- 06 花与答案：一束红玫瑰 ---------- */

    roses: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="夜色与暖灯下的一束红玫瑰，系着酒红色丝带">
  <defs>
    <radialGradient id="rsBg" cx="50%" cy="42%" r="75%">
      <stop offset="0" stop-color="#3d2235"/><stop offset=".55" stop-color="#201726"/><stop offset="1" stop-color="#0c0b14"/>
    </radialGradient>
    <radialGradient id="rsGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffb388" stop-opacity=".46"/><stop offset=".55" stop-color="#f08879" stop-opacity=".18"/><stop offset="1" stop-color="#f08879" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="rsPaper" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fcefdc"/><stop offset=".55" stop-color="#efd3b8"/><stop offset="1" stop-color="#c99a82"/>
    </linearGradient>
    <linearGradient id="rsPaperInner" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e0b59c"/><stop offset="1" stop-color="#b07f70"/>
    </linearGradient>
    <filter id="rsBlur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="12"/></filter>
    <filter id="rsSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter>
    <g id="rsRose">
      <circle r="25" fill="#97213b"/>
      <path d="M-24 3 C-25 -14 -14 -26 1 -25 C15 -24 25 -14 25 0 C25 14 13 25 -1 25 C-15 25 -24 16 -24 3Z" fill="#b62f4a"/>
      <path d="M-18 -5 C-11 -18 5 -21 15 -11 C23 -2 18 11 7 15 C-4 19 -15 13 -16 4 C-17 -1 -11 -4 -7 -1 C-4 2 -5 7 -1 8" fill="#d7435f"/>
      <path d="M-8 -3 C-2 -11 8 -10 11 -3 C14 4 8 10 1 8 C-4 6 -3 1 1 1 C4 1 6 3 4 5" fill="#ee6f83"/>
      <path d="M-1 -1 C3 -3 6 -1 5 2" fill="none" stroke="#ffd0c6" stroke-width="1.5" stroke-linecap="round" opacity=".86"/>
      <path d="M-17 -8 Q-22 1 -17 9" fill="none" stroke="#f08a96" stroke-width="1.5" stroke-linecap="round" opacity=".58"/>
    </g>
  </defs>
  <rect width="400" height="400" fill="url(#rsBg)"/>
  <circle cx="200" cy="196" r="170" fill="url(#rsGlow)"/>

  <!-- 夜色里的暖光粒子 -->
  <g fill="#ffd1a1">
    <circle cx="56" cy="74" r="27" opacity=".15" filter="url(#rsBlur)"/>
    <circle cx="346" cy="64" r="34" opacity=".16" filter="url(#rsBlur)"/>
    <circle cx="356" cy="104" r="9" opacity=".38"/>
    <circle cx="322" cy="62" r="5" opacity=".42"/>
    <circle cx="52" cy="124" r="5" opacity=".3"/>
    <circle cx="280" cy="42" r="3" opacity=".36"/>
    <circle cx="80" cy="54" r="3" opacity=".28"/>
    <circle cx="354" cy="270" r="3" opacity=".24"/>
    <circle cx="38" cy="212" r="4" opacity=".22"/>
    <circle cx="372" cy="170" r="2" opacity=".34"/>
  </g>

  <!-- 玫瑰背后的叶子 -->
  <g fill="#335742">
    <path d="M116 224 Q70 190 58 144 Q98 164 124 212 Z"/>
    <path d="M278 218 Q322 184 342 138 Q352 184 306 228 Z"/>
    <path d="M112 210 Q74 162 76 122 Q120 156 132 206 Z" fill="#2d503d"/>
    <path d="M288 210 Q326 162 324 120 Q282 154 270 208 Z" fill="#2e533e"/>
    <path d="M152 190 Q118 138 94 114 Q144 124 172 174 Z" fill="#3a634c"/>
    <path d="M248 190 Q282 138 306 114 Q264 128 232 174 Z" fill="#3a634c"/>
    <path d="M186 174 Q170 120 194 84 Q218 122 216 170 Z" fill="#355d47"/>
  </g>
  <g fill="none" stroke="#82a68e" stroke-width="1.5" stroke-linecap="round" opacity=".3">
    <path d="M116 214 Q88 180 70 152"/>
    <path d="M284 212 Q312 178 330 152"/>
    <path d="M110 194 Q92 156 86 136"/>
    <path d="M290 194 Q306 156 314 134"/>
    <path d="M200 164 Q198 128 196 102"/>
  </g>

  <!-- 满天星的小枝 -->
  <g fill="none" stroke="#9fb292" stroke-width="1.3" stroke-linecap="round" opacity=".7">
    <path d="M112 222 Q88 192 78 164 M102 205 Q86 180 86 158 M126 186 Q110 158 110 136"/>
    <path d="M292 222 Q316 190 324 160 M302 205 Q322 178 322 152 M272 186 Q288 154 288 132"/>
    <path d="M200 168 Q197 136 202 110"/>
  </g>
  <g fill="#fbf1df">
    <circle cx="78" cy="160" r="4"/><circle cx="69" cy="171" r="2.6"/><circle cx="90" cy="174" r="2.2"/>
    <circle cx="86" cy="153" r="2.8"/><circle cx="96" cy="163" r="2"/><circle cx="111" cy="132" r="3"/>
    <circle cx="119" cy="142" r="2.2"/><circle cx="103" cy="125" r="1.8"/>
    <circle cx="323" cy="156" r="4"/><circle cx="332" cy="167" r="2.6"/><circle cx="312" cy="171" r="2.2"/>
    <circle cx="325" cy="145" r="2.8"/><circle cx="312" cy="158" r="2.2"/><circle cx="288" cy="128" r="3"/>
    <circle cx="300" cy="139" r="2.2"/><circle cx="280" cy="143" r="1.8"/>
    <circle cx="202" cy="106" r="3"/><circle cx="193" cy="118" r="2.2"/><circle cx="213" cy="119" r="2.4"/>
  </g>
  <g fill="#f0d49a">
    <circle cx="78" cy="160" r="1.3"/><circle cx="323" cy="156" r="1.3"/><circle cx="202" cy="106" r="1.2"/>
  </g>

  <!-- 奶油色包装纸 -->
  <ellipse cx="200" cy="371" rx="92" ry="12" fill="#08060a" opacity=".5" filter="url(#rsSoft)"/>
  <path d="M200 374 L70 196 Q118 228 148 250 Q177 264 200 268 Q223 264 252 250 Q282 228 330 196 Z" fill="url(#rsPaperInner)"/>
  <path d="M200 374 L84 210 Q132 244 156 255 Q180 266 200 270 Q220 266 244 255 Q268 244 316 210 Z" fill="url(#rsPaper)"/>
  <g fill="none" stroke="#bb8f79" stroke-width="1.4" opacity=".48">
    <path d="M200 373 L142 226"/><path d="M200 373 L169 256"/><path d="M200 373 L234 258"/><path d="M200 373 L266 228"/>
  </g>
  <path d="M94 208 Q130 234 159 251" fill="none" stroke="#fff8e8" stroke-width="2.4" opacity=".55" stroke-linecap="round"/>
  <path d="M306 208 Q270 234 241 251" fill="none" stroke="#fff8e8" stroke-width="2.4" opacity=".35" stroke-linecap="round"/>

  <!-- 玫瑰 -->
  <use href="#rsRose" transform="translate(137 183) rotate(-14) scale(1.05)"/>
  <use href="#rsRose" transform="translate(179 158) rotate(8) scale(1.17)"/>
  <use href="#rsRose" transform="translate(223 158) rotate(-18) scale(1.14)"/>
  <use href="#rsRose" transform="translate(266 181) rotate(20) scale(1.04)"/>
  <use href="#rsRose" transform="translate(112 223) rotate(-22) scale(.9)"/>
  <use href="#rsRose" transform="translate(156 214) rotate(15) scale(1.16)"/>
  <use href="#rsRose" transform="translate(202 200) rotate(-8) scale(1.32)"/>
  <use href="#rsRose" transform="translate(246 215) rotate(22) scale(1.15)"/>
  <use href="#rsRose" transform="translate(292 226) rotate(-8) scale(.9)"/>
  <use href="#rsRose" transform="translate(146 253) rotate(18) scale(1)"/>
  <use href="#rsRose" transform="translate(192 248) rotate(-12) scale(1.22)"/>
  <use href="#rsRose" transform="translate(239 255) rotate(8) scale(1)"/>
  <use href="#rsRose" transform="translate(172 281) rotate(-10) scale(.86)"/>
  <use href="#rsRose" transform="translate(220 284) rotate(14) scale(.88)"/>

  <!-- 酒红色丝带和蝴蝶结 -->
  <path d="M146 316 Q200 331 254 316 L250 340 Q200 355 150 340 Z" fill="#8e233e"/>
  <path d="M150 321 Q200 335 250 321" fill="none" stroke="#d16b80" stroke-width="2" opacity=".55" stroke-linecap="round"/>
  <path d="M197 332 C172 307 158 331 174 346 C182 353 194 341 200 335 Z" fill="#a72c4a"/>
  <path d="M203 332 C228 307 242 331 226 346 C218 353 206 341 200 335 Z" fill="#a72c4a"/>
  <path d="M190 333 Q178 327 172 337 M210 333 Q222 327 228 337" fill="none" stroke="#d9798b" stroke-width="1.6" opacity=".55" stroke-linecap="round"/>
  <path d="M195 339 L178 372 L195 364 L200 343 Z" fill="#842039"/>
  <path d="M205 339 L222 372 L205 364 L200 343 Z" fill="#9a2744"/>
  <circle cx="200" cy="334" r="7.5" fill="#bc415c"/>
  <circle cx="198.5" cy="332" r="2" fill="#f3a3ad" opacity=".55"/>

  <!-- 一张小小的手写吊牌 -->
  <g transform="rotate(-10 238 352)">
    <path d="M222 350 Q210 346 202 337" fill="none" stroke="#f0d9b2" stroke-width="1.3" opacity=".65"/>
    <rect x="222" y="339" width="42" height="26" rx="3" fill="#fbf0dd"/>
    <circle cx="227" cy="343" r="1.6" fill="#7d3e37"/>
    <text x="244" y="356.5" text-anchor="middle" font-family="'KaiTi','STKaiti','SimSun',serif" font-size="12" fill="#7d3e37">给你</text>
  </g>

  <!-- 飘落的花瓣与星芒 -->
  <g fill="#e76b80">
    <path d="M83 92 Q98 76 112 90 Q100 107 83 92 Z" opacity=".85"/>
    <path d="M324 128 Q335 115 347 128 Q335 139 324 128 Z" opacity=".7"/>
    <path d="M96 276 Q105 267 117 277 Q107 289 96 276 Z" opacity=".65"/>
    <path d="M310 286 Q322 275 332 288 Q322 299 310 286 Z" opacity=".5"/>
  </g>
  <g fill="#ffe4b4">
    <path d="M117 62 l2.4 7 7 2.4 -7 2.4 -2.4 7 -2.4 -7 -7 -2.4 7 -2.4z" opacity=".7"/>
    <path d="M345 200 l1.7 5 5 1.8 -5 1.8 -1.7 5 -1.7 -5 -5 -1.8 5 -1.8z" opacity=".55"/>
    <circle cx="63" cy="252" r="1.6" opacity=".5"/>
    <circle cx="364" cy="310" r="1.3" opacity=".46"/>
    <circle cx="300" cy="82" r="1.4" opacity=".52"/>
  </g>
</svg>`,

    /* ---------- 07 两地的晚霞：两座小镇之间 ---------- */

    sunset: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="橘粉色的晚霞下，两座小镇之间飞着一只纸飞机">
  <defs>
    <linearGradient id="ssSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#28284d"/><stop offset=".28" stop-color="#57446d"/><stop offset=".55" stop-color="#b9677d"/><stop offset=".78" stop-color="#f19773"/><stop offset="1" stop-color="#ffd392"/>
    </linearGradient>
    <radialGradient id="ssSun" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#fff7ca" stop-opacity=".98"/><stop offset=".36" stop-color="#ffd889" stop-opacity=".68"/><stop offset="1" stop-color="#ffd889" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ssFar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#875d80"/><stop offset="1" stop-color="#5b4269"/>
    </linearGradient>
    <linearGradient id="ssNear" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3e345e"/><stop offset="1" stop-color="#1c1a35"/>
    </linearGradient>
    <filter id="ssBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="11"/></filter>
    <filter id="ssSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
  </defs>
  <rect width="400" height="400" fill="url(#ssSky)"/>
  <g fill="#fff0cf">
    <circle cx="41" cy="38" r="1.4" opacity=".65"/><circle cx="92" cy="62" r="1" opacity=".5"/>
    <circle cx="178" cy="32" r="1.6" opacity=".62"/><circle cx="236" cy="54" r="1.1" opacity=".45"/>
    <circle cx="345" cy="34" r="1.4" opacity=".58"/><circle cx="372" cy="92" r="1" opacity=".4"/>
    <circle cx="126" cy="96" r="1.1" opacity=".42"/>
  </g>
  <circle cx="274" cy="250" r="120" fill="url(#ssSun)"/>
  <circle cx="274" cy="250" r="33" fill="#ffedb6"/>

  <!-- 晚霞里的云 -->
  <g fill="#e48e96" opacity=".48" filter="url(#ssSoft)">
    <ellipse cx="92" cy="180" rx="68" ry="10"/><ellipse cx="122" cy="168" rx="37" ry="8"/><ellipse cx="66" cy="170" rx="26" ry="6"/>
    <ellipse cx="320" cy="150" rx="62" ry="9"/><ellipse cx="343" cy="140" rx="33" ry="6"/>
    <ellipse cx="294" cy="202" rx="48" ry="5" opacity=".8"/>
  </g>
  <g fill="#ffd59f" opacity=".5" filter="url(#ssSoft)">
    <ellipse cx="252" cy="238" rx="86" ry="4"/><ellipse cx="160" cy="226" rx="44" ry="3"/>
    <ellipse cx="302" cy="228" rx="56" ry="4"/>
  </g>
  <g fill="#6a5177" opacity=".48" filter="url(#ssSoft)">
    <ellipse cx="310" cy="182" rx="46" ry="6"/><ellipse cx="70" cy="206" rx="36" ry="4"/>
  </g>

  <!-- 飞鸟 -->
  <g fill="none" stroke="#4a3b5e" stroke-width="1.5" stroke-linecap="round" opacity=".65">
    <path d="M108 133 q5 -4 10 0 q5 -4 10 0"/>
    <path d="M135 113 q4 -3 8 0 q4 -3 8 0"/>
    <path d="M308 110 q4 -3 8 0 q4 -3 8 0" opacity=".6"/>
  </g>

  <!-- 纸飞机与它飞过的路 -->
  <path d="M81 232 C98 170 130 121 173 119 C238 116 280 157 318 194" fill="none" stroke="#ffe4bf" stroke-width="1.7" stroke-dasharray="2 7" stroke-linecap="round" opacity=".62"/>
  <g transform="rotate(11 157 123)">
    <path d="M130 137 L172 118 L154 145 L148 131 Z" fill="#fff8e7"/>
    <path d="M148 131 L172 118 L154 145 Z" fill="#f4bea0" opacity=".9"/>
    <path d="M130 137 L172 118 L154 145" fill="none" stroke="#fff8e7" stroke-width="1.1" stroke-linejoin="round"/>
  </g>
  <path d="M218 142 C212 133 216 126 223 130 C230 126 235 133 228 142 L223 147 Z" fill="#ffd2b5" opacity=".8"/>

  <!-- 远山和近坡 -->
  <path d="M0 273 Q70 250 142 268 Q214 250 286 271 Q340 252 400 270 L400 400 L0 400 Z" fill="url(#ssFar)"/>
  <path d="M0 292 Q96 264 180 284 Q270 266 340 286 Q374 274 400 284 L400 400 L0 400 Z" fill="url(#ssNear)"/>

  <!-- 左边的小镇 -->
  <g fill="#17152e">
    <rect x="8" y="330" width="28" height="70"/><rect x="36" y="310" width="24" height="90"/>
    <rect x="60" y="340" width="34" height="60"/><rect x="92" y="322" width="22" height="78"/>
    <path d="M4 330 L23 315 L42 330 Z"/><path d="M32 310 L48 294 L65 310 Z"/>
    <path d="M56 340 L77 322 L98 340 Z"/><path d="M89 322 L103 309 L117 322 Z"/>
  </g>
  <g fill="#ffd28b">
    <rect x="15" y="340" width="5" height="7" opacity=".72"/><rect x="28" y="356" width="4" height="6" opacity=".48"/>
    <rect x="45" y="324" width="5" height="7" opacity=".8"/><rect x="45" y="342" width="4" height="5" opacity=".38"/>
    <rect x="67" y="350" width="5" height="6" opacity=".58"/><rect x="95" y="336" width="4" height="6" opacity=".62"/>
    <rect x="100" y="357" width="4" height="5" opacity=".36"/>
  </g>

  <!-- 右边的小镇 -->
  <g fill="#17152e">
    <rect x="284" y="326" width="25" height="74"/><rect x="310" y="305" width="28" height="95"/>
    <rect x="338" y="335" width="30" height="65"/><rect x="368" y="318" width="26" height="82"/>
    <path d="M280 326 L297 311 L313 326 Z"/><path d="M306 305 L324 288 L342 305 Z"/>
    <path d="M334 335 L352 318 L372 335 Z"/><path d="M365 318 L381 305 L398 318 Z"/>
  </g>
  <g fill="#ffd28b">
    <rect x="292" y="337" width="5" height="7" opacity=".58"/><rect x="318" y="320" width="5" height="8" opacity=".8"/>
    <rect x="326" y="344" width="5" height="7" opacity=".55"/><rect x="318" y="349" width="4" height="6" opacity=".38"/>
    <rect x="346" y="346" width="5" height="6" opacity=".65"/><rect x="373" y="330" width="5" height="7" opacity=".62"/>
    <rect x="381" y="353" width="4" height="6" opacity=".42"/>
  </g>

  <g fill="#ffd49c">
    <circle cx="120" cy="372" r="20" opacity=".08" filter="url(#ssBlur)"/>
    <circle cx="302" cy="368" r="22" opacity=".08" filter="url(#ssBlur)"/>
    <circle cx="186" cy="112" r="1.2" opacity=".5"/><circle cx="266" cy="134" r="1.5" opacity=".45"/>
  </g>
</svg>`,

    /* ---------- 08 分你一半：热面与蓝粉钥匙扣 ---------- */

    nightmarket: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="夜晚的小摊前，一碗热腾腾的面，和一对蓝色、粉色的娃娃钥匙扣">
  <defs>
    <linearGradient id="nmBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#211329"/><stop offset=".55" stop-color="#4a213c"/><stop offset="1" stop-color="#281427"/>
    </linearGradient>
    <radialGradient id="nmWarm" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffb979" stop-opacity=".42"/><stop offset="1" stop-color="#ffb979" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="nmSoup" cx="50%" cy="45%" r="60%">
      <stop offset="0" stop-color="#f6cb8b"/><stop offset="1" stop-color="#cc864f"/>
    </radialGradient>
    <linearGradient id="nmBowl" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff8e8"/><stop offset="1" stop-color="#e3c7a0"/>
    </linearGradient>
    <linearGradient id="nmTable" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a2c3c"/><stop offset="1" stop-color="#271322"/>
    </linearGradient>
    <linearGradient id="nmBlue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#9bc9e8"/><stop offset="1" stop-color="#5e93c4"/>
    </linearGradient>
    <linearGradient id="nmPink" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffd2dd"/><stop offset="1" stop-color="#e790ad"/>
    </linearGradient>
    <filter id="nmBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
    <filter id="nmSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
    <clipPath id="nmInner"><ellipse cx="156" cy="296" rx="82" ry="23"/></clipPath>
  </defs>
  <rect width="400" height="400" fill="url(#nmBg)"/>
  <circle cx="86" cy="112" r="120" fill="url(#nmWarm)" opacity=".75"/>
  <circle cx="320" cy="232" r="110" fill="url(#nmWarm)" opacity=".45"/>
  <g fill="#ffd09a">
    <circle cx="42" cy="72" r="28" opacity=".12" filter="url(#nmBlur)"/>
    <circle cx="352" cy="248" r="28" opacity=".12" filter="url(#nmBlur)"/>
    <circle cx="52" cy="136" r="7" opacity=".28"/><circle cx="92" cy="70" r="4" opacity=".34"/>
    <circle cx="26" cy="206" r="9" opacity=".2"/><circle cx="252" cy="80" r="3.5" opacity=".4"/>
    <circle cx="368" cy="70" r="5" opacity=".28"/><circle cx="310" cy="42" r="2.3" opacity=".4"/>
    <circle cx="194" cy="100" r="2" opacity=".3"/><circle cx="380" cy="152" r="3" opacity=".28"/>
  </g>
  <g opacity=".45">
    <rect x="18" y="168" width="64" height="102" rx="4" fill="#ffb37a" opacity=".11"/>
    <rect x="322" y="106" width="60" height="103" rx="4" fill="#ff7f8b" opacity=".1"/>
    <path d="M0 168 Q200 154 400 172" fill="none" stroke="#ffbd8d" stroke-width="1.6" opacity=".25"/>
  </g>
  <path d="M0 300 Q200 272 400 300 L400 400 L0 400 Z" fill="url(#nmTable)"/>
  <path d="M0 300 Q200 272 400 300" fill="none" stroke="#f4c59a" stroke-width="2" opacity=".22"/>

  <!-- 面碗后的热气 -->
  <g fill="none" stroke="#ffe5c5" stroke-linecap="round" filter="url(#nmSoft)">
    <path d="M124 268 C112 244 134 228 124 204 C118 188 130 176 128 160" stroke-width="6" opacity=".2"/>
    <path d="M172 264 C160 240 184 222 174 198 C168 180 180 166 178 148" stroke-width="7" opacity=".17"/>
    <path d="M202 274 C194 254 210 242 204 226" stroke-width="4" opacity=".12"/>
  </g>

  <!-- 蓝色娃娃钥匙扣（松松的） -->
  <path d="M304 0 V70" fill="none" stroke="#d8a97b" stroke-width="1.2" opacity=".3"/>
  <g transform="translate(304 132) rotate(-3)">
    <circle cx="0" cy="-55" r="6.5" fill="none" stroke="#e4bd88" stroke-width="2.6"/>
    <rect x="-2.5" y="-50" width="5" height="14" rx="2.5" fill="#e4bd88"/>
    <circle cx="-15" cy="-31" r="8" fill="#7fb3d9"/>
    <circle cx="15" cy="-31" r="8" fill="#7fb3d9"/>
    <rect x="-19" y="-35" width="38" height="40" rx="17" fill="url(#nmBlue)"/>
    <ellipse cx="-20" cy="0" rx="7" ry="12" fill="#86bae0" transform="rotate(24 -20 0)"/>
    <ellipse cx="20" cy="0" rx="7" ry="12" fill="#86bae0" transform="rotate(-24 20 0)"/>
    <ellipse cx="-11" cy="20" rx="8" ry="5" fill="#79aed5"/>
    <ellipse cx="11" cy="20" rx="8" ry="5" fill="#79aed5"/>
    <circle cx="0" cy="2" r="12" fill="#f8e6d2" opacity=".82"/>
    <circle cx="-7" cy="-13" r="2.3" fill="#27364e"/>
    <circle cx="7" cy="-13" r="2.3" fill="#27364e"/>
    <path d="M-3 -7 Q0 -4 3 -7" fill="none" stroke="#27364e" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="-12" cy="-8" r="3.2" fill="#ef9da9" opacity=".55"/>
    <circle cx="12" cy="-8" r="3.2" fill="#ef9da9" opacity=".55"/>
    <path d="M-9 -31 Q0 -36 9 -31" fill="none" stroke="#e7f4ff" stroke-width="1.5" stroke-linecap="round" opacity=".5"/>
  </g>

  <!-- 粉色娃娃钥匙扣（欣欣的） -->
  <path d="M352 0 V103" fill="none" stroke="#d8a97b" stroke-width="1.2" opacity=".3"/>
  <g transform="translate(352 158) rotate(4) scale(.9)">
    <circle cx="0" cy="-55" r="6.5" fill="none" stroke="#e4bd88" stroke-width="2.6"/>
    <rect x="-2.5" y="-50" width="5" height="14" rx="2.5" fill="#e4bd88"/>
    <circle cx="-15" cy="-31" r="8" fill="#f3a9c0"/>
    <circle cx="15" cy="-31" r="8" fill="#f3a9c0"/>
    <rect x="-19" y="-35" width="38" height="40" rx="17" fill="url(#nmPink)"/>
    <ellipse cx="-20" cy="0" rx="7" ry="12" fill="#f2a6bd" transform="rotate(24 -20 0)"/>
    <ellipse cx="20" cy="0" rx="7" ry="12" fill="#f2a6bd" transform="rotate(-24 20 0)"/>
    <ellipse cx="-11" cy="20" rx="8" ry="5" fill="#e891ab"/>
    <ellipse cx="11" cy="20" rx="8" ry="5" fill="#e891ab"/>
    <circle cx="0" cy="2" r="12" fill="#fff1ea" opacity=".85"/>
    <circle cx="-7" cy="-13" r="2.3" fill="#3a283c"/>
    <circle cx="7" cy="-13" r="2.3" fill="#3a283c"/>
    <path d="M-3 -7 Q0 -4 3 -7" fill="none" stroke="#3a283c" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="-12" cy="-8" r="3.2" fill="#f58b9f" opacity=".6"/>
    <circle cx="12" cy="-8" r="3.2" fill="#f58b9f" opacity=".6"/>
    <path d="M-9 -31 Q0 -36 9 -31" fill="none" stroke="#fff4f1" stroke-width="1.5" stroke-linecap="round" opacity=".6"/>
  </g>
  <path d="M330 76 C326 70 317 72 319 81 C320 87 328 92 330 95 C332 92 340 87 341 81 C343 72 334 70 330 76 Z" fill="#ffcad5" opacity=".75"/>

  <!-- 一碗热面 -->
  <ellipse cx="156" cy="366" rx="102" ry="16" fill="#1b0b15" opacity=".4" filter="url(#nmSoft)"/>
  <path d="M60 296 Q74 358 156 365 Q238 358 252 296 Z" fill="url(#nmBowl)"/>
  <path d="M111 343 Q156 350 201 343" fill="none" stroke="#d5b383" stroke-width="1.6" opacity=".5"/>
  <ellipse cx="156" cy="296" rx="96" ry="31" fill="#fff8e9"/>
  <ellipse cx="156" cy="297" rx="82" ry="23" fill="url(#nmSoup)"/>
  <g clip-path="url(#nmInner)" fill="none" stroke-linecap="round">
    <path d="M80 297 C101 278 120 312 145 296 C164 283 186 315 208 296 C218 286 232 293 240 300" stroke="#f7e1a4" stroke-width="4.2"/>
    <path d="M86 307 C103 290 126 323 152 306 C174 291 193 322 220 303" stroke="#efd08a" stroke-width="4"/>
    <path d="M99 315 C121 299 137 322 160 308 C184 292 200 314 224 302" stroke="#f9e7b3" stroke-width="3.4"/>
    <path d="M104 286 Q129 273 152 285 Q180 276 207 287" stroke="#ffe9b2" stroke-width="3.2"/>
  </g>
  <g fill="#8faa72">
    <ellipse cx="128" cy="303" rx="5" ry="2" transform="rotate(-22 128 303)"/>
    <ellipse cx="167" cy="310" rx="6" ry="2.2" transform="rotate(14 167 310)"/>
    <ellipse cx="194" cy="295" rx="4.5" ry="1.8" transform="rotate(-18 194 295)"/>
    <ellipse cx="143" cy="287" rx="4" ry="1.6" transform="rotate(10 143 287)"/>
  </g>
  <g fill="#fff5d7" opacity=".55">
    <ellipse cx="112" cy="293" rx="12" ry="2.4" transform="rotate(-10 112 293)"/>
    <ellipse cx="190" cy="304" rx="10" ry="2" transform="rotate(10 190 304)"/>
  </g>
  <ellipse cx="156" cy="296" rx="96" ry="31" fill="none" stroke="#f8ecd5" stroke-width="3" opacity=".9"/>
  <ellipse cx="156" cy="296" rx="86" ry="25" fill="none" stroke="#8a5a41" stroke-width="1.3" opacity=".3"/>
  <path d="M225 187 L135 285" fill="none" stroke="#d8b287" stroke-width="4" stroke-linecap="round"/>
  <path d="M239 195 L149 293" fill="none" stroke="#c59c70" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M160 278 C150 265 164 254 172 266 C181 279 163 292 170 305" fill="none" stroke="#f7e1a4" stroke-width="4.2" stroke-linecap="round"/>
  <g fill="#ffe2ac">
    <circle cx="94" cy="194" r="1.6" opacity=".4"/><circle cx="236" cy="242" r="1.2" opacity=".45"/>
    <circle cx="278" cy="196" r="1.4" opacity=".32"/><circle cx="42" cy="248" r="1.5" opacity=".28"/>
  </g>
</svg>`,

    /* ---------- 09 风都是甜的：夜晚的电动车后座 ---------- */

    scooter: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="夜色里的街道上，两个人骑着奶油色电动车，暖黄路灯光从身边掠过">
  <defs>
    <linearGradient id="swSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a1327"/><stop offset=".45" stop-color="#202d4a"/><stop offset=".7" stop-color="#424968"/><stop offset="1" stop-color="#1a2036"/>
    </linearGradient>
    <linearGradient id="swRoad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#282f47"/><stop offset="1" stop-color="#0a0f1d"/>
    </linearGradient>
    <radialGradient id="swGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffd48f" stop-opacity=".78"/><stop offset="1" stop-color="#ffd48f" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="swBeam" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffe4a8" stop-opacity=".4"/><stop offset="1" stop-color="#ffe4a8" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="swCoat" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f3c2ad"/><stop offset="1" stop-color="#cc8790"/>
    </linearGradient>
    <filter id="swBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
    <filter id="swSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>
  </defs>
  <rect width="400" height="400" fill="url(#swSky)"/>
  <g fill="#f7e8d0">
    <circle cx="48" cy="42" r="1.3" opacity=".55"/><circle cx="118" cy="34" r="1" opacity=".42"/>
    <circle cx="188" cy="56" r="1.4" opacity=".36"/><circle cx="282" cy="42" r="1.1" opacity=".42"/>
    <circle cx="356" cy="58" r="1.5" opacity=".46"/><circle cx="372" cy="106" r="1" opacity=".3"/>
  </g>
  <circle cx="326" cy="210" r="100" fill="url(#swGlow)"/>
  <g fill="#ffd39a">
    <circle cx="64" cy="112" r="18" opacity=".16" filter="url(#swBlur)"/>
    <circle cx="342" cy="120" r="20" opacity=".18" filter="url(#swBlur)"/>
    <circle cx="302" cy="80" r="5" opacity=".46"/><circle cx="250" cy="110" r="3" opacity=".36"/>
    <circle cx="52" cy="170" r="4" opacity=".3"/><circle cx="198" cy="88" r="2.2" opacity=".36"/>
    <circle cx="372" cy="166" r="3.5" opacity=".32"/>
  </g>

  <!-- 街边的楼影 -->
  <g fill="#101b2f">
    <rect x="-4" y="238" width="38" height="60"/><rect x="30" y="218" width="30" height="80"/>
    <rect x="58" y="244" width="30" height="54"/><rect x="86" y="224" width="36" height="74"/>
    <rect x="122" y="248" width="42" height="50"/><rect x="250" y="240" width="34" height="58"/>
    <rect x="280" y="222" width="30" height="76"/><rect x="308" y="236" width="40" height="62"/>
    <rect x="346" y="214" width="28" height="84"/><rect x="374" y="232" width="30" height="66"/>
  </g>
  <g fill="#ffd489">
    <rect x="10" y="250" width="4" height="5" opacity=".5"/><rect x="20" y="262" width="4" height="5" opacity=".35"/>
    <rect x="36" y="228" width="4" height="5" opacity=".55"/><rect x="48" y="244" width="4" height="5" opacity=".4"/>
    <rect x="68" y="256" width="4" height="5" opacity=".42"/><rect x="96" y="236" width="4" height="5" opacity=".55"/>
    <rect x="108" y="252" width="4" height="5" opacity=".32"/><rect x="262" y="252" width="4" height="5" opacity=".5"/>
    <rect x="288" y="236" width="4" height="5" opacity=".45"/><rect x="320" y="250" width="4" height="5" opacity=".62"/>
    <rect x="330" y="266" width="4" height="5" opacity=".35"/><rect x="354" y="226" width="4" height="5" opacity=".6"/>
    <rect x="382" y="246" width="4" height="5" opacity=".42"/>
  </g>

  <!-- 路面 -->
  <path d="M0 284 L400 284 L400 400 L0 400 Z" fill="url(#swRoad)"/>
  <path d="M0 284 H400" fill="none" stroke="#ffc98b" stroke-width="1.6" opacity=".25"/>
  <ellipse cx="222" cy="365" rx="132" ry="15" fill="#050912" opacity=".58" filter="url(#swBlur)"/>

  <!-- 车头灯的光束与风线 -->
  <path d="M296 249 L400 226 L400 301 L298 260 Z" fill="url(#swBeam)" opacity=".8" filter="url(#swSoft)"/>
  <g fill="none" stroke="#cdd9ec" stroke-linecap="round" opacity=".22">
    <path d="M18 236 H86" stroke-width="2"/><path d="M44 256 H106" stroke-width="1.5"/>
    <path d="M10 300 H62" stroke-width="1.8"/><path d="M30 322 H84" stroke-width="1.4"/>
    <path d="M40 282 H92" stroke-width="1.2"/>
  </g>
  <g fill="none" stroke="#ffe3ad" stroke-width="1.2" opacity=".25">
    <path d="M342 296 H390"/><path d="M356 318 H396"/>
  </g>

  <!-- 车轮 -->
  <g>
    <circle cx="148" cy="333" r="30" fill="#070d1a"/>
    <circle cx="148" cy="333" r="29.3" fill="none" stroke="#69748a" stroke-width="2.2" opacity=".8"/>
    <circle cx="148" cy="333" r="17" fill="none" stroke="#9aa3b7" stroke-width="2.2" opacity=".72"/>
    <circle cx="148" cy="333" r="4.5" fill="#d7dce7"/>
    <path d="M134 333 H162 M148 319 V347" fill="none" stroke="#7d879d" stroke-width="1.2" opacity=".45"/>
    <circle cx="290" cy="334" r="30" fill="#070d1a"/>
    <circle cx="290" cy="334" r="29.3" fill="none" stroke="#69748a" stroke-width="2.2" opacity=".8"/>
    <circle cx="290" cy="334" r="17" fill="none" stroke="#9aa3b7" stroke-width="2.2" opacity=".72"/>
    <circle cx="290" cy="334" r="4.5" fill="#d7dce7"/>
    <path d="M276 334 H304 M290 320 V348" fill="none" stroke="#7d879d" stroke-width="1.2" opacity=".45"/>
  </g>

  <!-- 车架、坐垫和车头 -->
  <path d="M291 251 Q284 290 290 333" fill="none" stroke="#8f8480" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M258 329 Q287 297 320 322" fill="none" stroke="#e5c798" stroke-width="8" stroke-linecap="round"/>
  <path d="M110 331 Q106 302 132 285 L206 274 Q235 278 243 303 L238 329 Q202 318 164 325 Q136 320 110 331 Z" fill="#ecd0a3"/>
  <path d="M118 318 Q132 292 160 285" fill="none" stroke="#fff4dc" stroke-width="3" opacity=".55" stroke-linecap="round"/>
  <path d="M142 276 Q176 265 224 273 Q237 276 232 285 Q198 291 144 285 Z" fill="#3d2b3a"/>
  <path d="M152 276 Q183 269 218 276" fill="none" stroke="#8c6e7b" stroke-width="1.6" opacity=".55" stroke-linecap="round"/>
  <path d="M224 305 L253 315 L252 327 L217 320 Z" fill="#c9a578"/>
  <path d="M250 324 Q252 283 276 247 L292 249 Q285 291 280 325 Z" fill="#ebcea0"/>
  <path d="M267 280 Q274 262 281 252" fill="none" stroke="#fff4dc" stroke-width="2.2" stroke-linecap="round" opacity=".45"/>
  <path d="M273 249 L257 235 L267 229 L293 248" fill="none" stroke="#2c3042" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M272 231 L268 216" fill="none" stroke="#2c3042" stroke-width="2"/>
  <ellipse cx="266" cy="213" rx="8" ry="5" fill="#2b3348" stroke="#7f8ca3" stroke-width="1.2"/>
  <circle cx="290" cy="249" r="19" fill="#ffd991" opacity=".22" filter="url(#swBlur)"/>
  <circle cx="290" cy="249" r="8.5" fill="#ffe6a8"/>
  <rect x="102" y="300" width="7" height="16" rx="3.5" fill="#f0635d"/>
  <circle cx="104" cy="308" r="9" fill="#f0635d" opacity=".25" filter="url(#swSoft)"/>

  <!-- 骑车的小王 -->
  <g>
    <path d="M181 283 Q184 250 206 229 Q220 219 232 228 Q241 247 235 274 Q211 290 181 283 Z" fill="#182238"/>
    <path d="M194 281 Q202 300 215 306 L218 320" fill="none" stroke="#182238" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="221" cy="322" rx="10" ry="5" fill="#111727"/>
    <path d="M228 234 Q247 239 264 236" fill="none" stroke="#182238" stroke-width="10" stroke-linecap="round"/>
    <circle cx="225" cy="204" r="15.5" fill="#efc29c"/>
    <path d="M209 205 Q207 187 225 186 Q241 186 244 199 Q236 193 227 195 Q219 196 217 208 Q214 213 209 205 Z" fill="#151522"/>
    <path d="M238 201 Q242 208 238 216" fill="none" stroke="#ffcf9e" stroke-width="1.3" stroke-linecap="round" opacity=".55"/>
    <path d="M217 222 Q227 227 237 223" fill="none" stroke="#405371" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>
  </g>

  <!-- 后座上的雨欣 -->
  <g>
    <path d="M155 192 Q143 191 130 202 Q118 212 106 209 Q116 197 131 186 Q148 174 173 178 Q184 183 182 197 Z" fill="#171421"/>
    <path d="M152 191 Q137 205 123 215" fill="none" stroke="#64516c" stroke-width="2" stroke-linecap="round" opacity=".5"/>
    <circle cx="172" cy="190" r="14" fill="#efc29c"/>
    <path d="M157 193 Q157 175 174 175 Q189 176 188 192 Q184 183 175 184 Q165 186 164 199 Q163 211 154 219 Q151 204 157 193 Z" fill="#181321"/>
    <path d="M150 221 Q157 203 172 200 Q188 201 194 221 Q201 247 192 277 Q173 290 153 279 Q139 251 150 221 Z" fill="url(#swCoat)"/>
    <path d="M183 223 Q200 240 218 252" fill="none" stroke="#e3a4a4" stroke-width="9" stroke-linecap="round"/>
    <circle cx="220" cy="253" r="4.5" fill="#efc29c"/>
    <path d="M160 212 Q149 220 135 224 Q126 227 119 234" fill="none" stroke="#f5dfc3" stroke-width="5" stroke-linecap="round" opacity=".78"/>
    <path d="M174 277 Q184 288 183 303 Q180 314 170 318" fill="none" stroke="#2b2438" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="166" cy="321" rx="10" ry="5" fill="#161727"/>
    <path d="M186 212 Q192 235 189 260" fill="none" stroke="#ffe9c9" stroke-width="1.6" stroke-linecap="round" opacity=".4"/>
    <path d="M169 179 Q180 179 186 190" fill="none" stroke="#ffcd93" stroke-width="1.5" stroke-linecap="round" opacity=".5"/>
  </g>

  <g fill="#ffe3ad">
    <circle cx="72" cy="196" r="1.6" opacity=".42"/><circle cx="354" cy="198" r="1.4" opacity=".4"/>
    <circle cx="330" cy="144" r="1.2" opacity=".4"/><circle cx="134" cy="124" r="1.2" opacity=".28"/>
  </g>
</svg>`,

    /* ---------- 10 七杯奶茶：晨光里的柜台 ---------- */

    milktea: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="晨光里的柜台上，摆着七杯珍珠奶茶">
  <defs>
    <linearGradient id="mtBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b6d9cd"/><stop offset=".62" stop-color="#dfe8d5"/><stop offset="1" stop-color="#f1e4c8"/>
    </linearGradient>
    <radialGradient id="mtGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#fff4c8" stop-opacity=".9"/><stop offset="1" stop-color="#fff4c8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="mtTable" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#bd876d"/><stop offset=".45" stop-color="#a16c59"/><stop offset="1" stop-color="#74463e"/>
    </linearGradient>
    <linearGradient id="mtTea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e4b682"/><stop offset="1" stop-color="#b57c53"/>
    </linearGradient>
    <linearGradient id="mtCupBody" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fffaf0"/><stop offset=".55" stop-color="#f3e7d4"/><stop offset="1" stop-color="#dfcfb7"/>
    </linearGradient>
    <filter id="mtBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>
    <filter id="mtSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4"/></filter>
    <g id="mtCup">
      <path d="M4 -72 L12 -101" fill="none" stroke="#4e9b94" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M-15 -69 L-11 -5 Q0 0 11 -5 L15 -69 Z" fill="url(#mtCupBody)"/>
      <path d="M-13.3 -52 L-10 -7 Q0 -3 10 -7 L13.3 -52 Z" fill="url(#mtTea)"/>
      <path d="M-13 -52 Q0 -48 13 -52" fill="none" stroke="#fff0d0" stroke-width="1.2" opacity=".65"/>
      <g fill="#35201c" opacity=".8">
        <circle cx="-5" cy="-9" r="2.6"/><circle cx="2" cy="-7" r="2.8"/><circle cx="8" cy="-12" r="2.2"/>
        <circle cx="-8" cy="-15" r="2"/><circle cx="1" cy="-14" r="2.4"/><circle cx="7" cy="-18" r="1.8"/>
      </g>
      <circle cx="0" cy="-29" r="9.5" fill="#fff7e7"/>
      <path d="M0 -25 C-1.8 -28 -5.5 -27 -5 -24 C-4.6 -21.5 -1.3 -20.5 0 -18.8 C1.3 -20.5 4.6 -21.5 5 -24 C5.5 -27 1.8 -28 0 -25 Z" fill="#d16c66"/>
      <path d="M-10 -62 Q-13 -40 -9 -18" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".45"/>
      <rect x="-19" y="-72" width="38" height="8" rx="4" fill="#fff8e9"/>
      <rect x="-14" y="-75" width="28" height="5" rx="2.5" fill="#f6ead6"/>
    </g>
  </defs>
  <rect width="400" height="400" fill="url(#mtBg)"/>
  <circle cx="312" cy="76" r="120" fill="url(#mtGlow)"/>
  <g fill="#fff8dc">
    <circle cx="54" cy="64" r="22" opacity=".2" filter="url(#mtBlur)"/>
    <circle cx="250" cy="52" r="34" opacity=".24" filter="url(#mtBlur)"/>
    <circle cx="60" cy="160" r="3" opacity=".55"/><circle cx="112" cy="122" r="2" opacity=".5"/>
    <circle cx="356" cy="164" r="3.2" opacity=".42"/><circle cx="280" cy="186" r="1.8" opacity=".45"/>
    <circle cx="150" cy="162" r="1.7" opacity=".36"/><circle cx="74" cy="200" r="1.5" opacity=".36"/>
  </g>

  <!-- 斜投进店里的晨光 -->
  <g fill="#fff7d7" opacity=".17">
    <path d="M64 0 L122 0 L34 400 L0 400 Z"/>
    <path d="M180 0 L206 0 L124 400 L96 400 Z"/>
    <path d="M318 0 L354 0 L276 400 L240 400 Z"/>
  </g>

  <!-- 柜台 -->
  <path d="M0 286 Q200 267 400 282 L400 400 L0 400 Z" fill="url(#mtTable)"/>
  <path d="M0 286 Q200 267 400 282" fill="none" stroke="#ffe7c2" stroke-width="2" opacity=".36"/>
  <path d="M0 300 Q200 281 400 297" fill="none" stroke="#5b3430" stroke-width="1.4" opacity=".22"/>

  <!-- 后排 3 杯 -->
  <ellipse cx="110" cy="302" rx="25" ry="5.5" fill="#35211f" opacity=".28" filter="url(#mtSoft)"/>
  <ellipse cx="200" cy="301" rx="25" ry="5.5" fill="#35211f" opacity=".28" filter="url(#mtSoft)"/>
  <ellipse cx="290" cy="302" rx="25" ry="5.5" fill="#35211f" opacity=".28" filter="url(#mtSoft)"/>
  <use href="#mtCup" transform="translate(110 300) scale(.84)"/>
  <use href="#mtCup" transform="translate(200 299) scale(.84)"/>
  <use href="#mtCup" transform="translate(290 300) scale(.84)"/>

  <!-- 前排 4 杯 -->
  <ellipse cx="84" cy="356" rx="31" ry="7" fill="#35211f" opacity=".3" filter="url(#mtSoft)"/>
  <ellipse cx="164" cy="355" rx="31" ry="7" fill="#35211f" opacity=".3" filter="url(#mtSoft)"/>
  <ellipse cx="244" cy="356" rx="31" ry="7" fill="#35211f" opacity=".3" filter="url(#mtSoft)"/>
  <ellipse cx="324" cy="356" rx="31" ry="7" fill="#35211f" opacity=".3" filter="url(#mtSoft)"/>
  <use href="#mtCup" transform="translate(84 354)"/>
  <use href="#mtCup" transform="translate(164 353)"/>
  <use href="#mtCup" transform="translate(244 354)"/>
  <use href="#mtCup" transform="translate(324 354)"/>

  <g fill="#fff6dd">
    <path d="M54 232 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z" opacity=".6"/>
    <path d="M360 304 l1.8 5 5 1.8 -5 1.8 -1.8 5 -1.8 -5 -5 -1.8 5 -1.8z" opacity=".48"/>
    <circle cx="42" cy="344" r="1.6" opacity=".55"/><circle cx="374" cy="332" r="1.4" opacity=".5"/>
  </g>
</svg>`,

    /* ---------- 11 扬州炒饭：夜晚餐桌灯下 ---------- */

    friedrice: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="夜晚餐桌的暖灯下，一碗金黄的扬州炒饭、一杯热牛奶，还有一张餐垫">
  <defs>
    <radialGradient id="frBg" cx="48%" cy="38%" r="82%">
      <stop offset="0" stop-color="#855035"/><stop offset=".55" stop-color="#4a2b25"/><stop offset="1" stop-color="#1e1316"/>
    </radialGradient>
    <radialGradient id="frLight" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffd494" stop-opacity=".55"/><stop offset="1" stop-color="#ffd494" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="frMat" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d3a16c"/><stop offset="1" stop-color="#976843"/>
    </linearGradient>
    <linearGradient id="frBowl" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f7f2e4"/><stop offset=".55" stop-color="#c6d8ca"/><stop offset="1" stop-color="#719789"/>
    </linearGradient>
    <linearGradient id="frRice" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f9dc86"/><stop offset="1" stop-color="#e2ae4b"/>
    </linearGradient>
    <linearGradient id="frMilk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fffdf4"/><stop offset="1" stop-color="#f0ddbd"/>
    </linearGradient>
    <linearGradient id="frGlass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".58"/><stop offset=".45" stop-color="#ffffff" stop-opacity=".12"/><stop offset="1" stop-color="#ffffff" stop-opacity=".42"/>
    </linearGradient>
    <filter id="frBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
    <filter id="frSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>
  </defs>
  <rect width="400" height="400" fill="url(#frBg)"/>
  <circle cx="196" cy="154" r="176" fill="url(#frLight)"/>

  <!-- 夜色里的小窗 -->
  <rect x="28" y="26" width="86" height="96" rx="6" fill="#15233b"/>
  <g fill="#ffedc0">
    <circle cx="46" cy="46" r="1.3" opacity=".7"/><circle cx="62" cy="62" r="1" opacity=".5"/>
    <circle cx="100" cy="42" r="1.1" opacity=".5"/><circle cx="54" cy="98" r="1" opacity=".4"/>
  </g>
  <path d="M92 54 a14 14 0 1 0 9 22 a12 12 0 1 1 -9 -22Z" fill="#ffe9b7" opacity=".86"/>
  <path d="M28 74 H114 M71 26 V122" fill="none" stroke="#6b4a39" stroke-width="4" opacity=".7"/>
  <rect x="28" y="26" width="86" height="96" rx="6" fill="none" stroke="#6c4c3a" stroke-width="5"/>

  <!-- 吊灯 -->
  <path d="M314 0 V34" fill="none" stroke="#332630" stroke-width="2.4"/>
  <path d="M297 46 Q314 25 331 46 Z" fill="#3a2830"/>
  <ellipse cx="314" cy="46" rx="18" ry="4" fill="#ffe5a8" opacity=".88"/>
  <circle cx="314" cy="56" r="38" fill="#ffd89e" opacity=".18" filter="url(#frBlur)"/>

  <!-- 餐垫 -->
  <ellipse cx="188" cy="272" rx="174" ry="104" fill="url(#frMat)" opacity=".94"/>
  <ellipse cx="188" cy="272" rx="159" ry="91" fill="none" stroke="#f4d9ab" stroke-width="2" opacity=".28"/>
  <ellipse cx="188" cy="272" rx="146" ry="81" fill="none" stroke="#6e4a32" stroke-width="1.4" opacity=".24"/>

  <!-- 炒饭碗 -->
  <ellipse cx="170" cy="319" rx="128" ry="26" fill="#190d10" opacity=".44" filter="url(#frSoft)"/>
  <ellipse cx="170" cy="238" rx="130" ry="88" fill="url(#frBowl)"/>
  <path d="M71 195 Q105 152 170 150" fill="none" stroke="#fff9e9" stroke-width="4" stroke-linecap="round" opacity=".45"/>
  <ellipse cx="170" cy="238" rx="118" ry="76" fill="#35534d"/>

  <!-- 金黄的炒饭 -->
  <path d="M77 244 Q94 190 164 181 Q236 178 265 221 Q278 246 249 268 Q200 286 144 279 Q96 272 77 252 Z" fill="url(#frRice)"/>
  <path d="M90 254 Q145 285 249 269 Q197 292 140 282 Q104 273 90 258 Z" fill="#c9923f" opacity=".42"/>
  <g fill="#fff0b7">
    <ellipse cx="112" cy="232" rx="6" ry="2.2" transform="rotate(-24 112 232)"/>
    <ellipse cx="126" cy="213" rx="5" ry="2" transform="rotate(-36 126 213)"/>
    <ellipse cx="143" cy="247" rx="6" ry="2.2" transform="rotate(-12 143 247)"/>
    <ellipse cx="157" cy="206" rx="5" ry="2" transform="rotate(-38 157 206)"/>
    <ellipse cx="169" cy="226" rx="5" ry="2" transform="rotate(8 169 226)"/>
    <ellipse cx="184" cy="194" rx="5" ry="2" transform="rotate(-22 184 194)"/>
    <ellipse cx="197" cy="245" rx="6" ry="2" transform="rotate(16 197 245)"/>
    <ellipse cx="208" cy="213" rx="5" ry="2" transform="rotate(-30 208 213)"/>
    <ellipse cx="223" cy="187" rx="5" ry="2" transform="rotate(-10 223 187)"/>
    <ellipse cx="231" cy="235" rx="5" ry="2" transform="rotate(-25 231 235)"/>
    <ellipse cx="247" cy="207" rx="5" ry="2" transform="rotate(-15 247 207)"/>
    <ellipse cx="253" cy="228" rx="5" ry="2" transform="rotate(20 253 228)"/>
    <ellipse cx="116" cy="257" rx="5" ry="2" transform="rotate(12 116 257)"/>
    <ellipse cx="172" cy="263" rx="5" ry="2" transform="rotate(12 172 263)"/>
    <ellipse cx="241" cy="257" rx="5" ry="2" transform="rotate(20 241 257)"/>
    <ellipse cx="201" cy="188" rx="4" ry="1.8" transform="rotate(-12 201 188)"/>
    <ellipse cx="142" cy="228" rx="4" ry="1.8" transform="rotate(-35 142 228)"/>
    <ellipse cx="213" cy="256" rx="4" ry="1.8" transform="rotate(12 213 256)"/>
    <ellipse cx="158" cy="241" rx="4" ry="1.8" transform="rotate(-20 158 241)"/>
    <ellipse cx="235" cy="223" rx="4" ry="1.8" transform="rotate(-30 235 223)"/>
    <ellipse cx="185" cy="220" rx="4" ry="1.6" transform="rotate(35 185 220)"/>
  </g>
  <g fill="#c58b35" opacity=".52">
    <ellipse cx="137" cy="219" rx="4.5" ry="1.7" transform="rotate(-20 137 219)"/>
    <ellipse cx="178" cy="207" rx="4.2" ry="1.6" transform="rotate(30 178 207)"/>
    <ellipse cx="221" cy="203" rx="4.5" ry="1.7" transform="rotate(-10 221 203)"/>
    <ellipse cx="193" cy="236" rx="4.2" ry="1.6" transform="rotate(15 193 236)"/>
    <ellipse cx="151" cy="257" rx="4.5" ry="1.7" transform="rotate(8 151 257)"/>
    <ellipse cx="242" cy="247" rx="4.2" ry="1.6" transform="rotate(-22 242 247)"/>
    <ellipse cx="207" cy="230" rx="4.2" ry="1.6" transform="rotate(40 207 230)"/>
    <ellipse cx="124" cy="248" rx="4" ry="1.5" transform="rotate(28 124 248)"/>
    <ellipse cx="162" cy="215" rx="4" ry="1.5" transform="rotate(-25 162 215)"/>
    <ellipse cx="230" cy="250" rx="4.2" ry="1.6" transform="rotate(20 230 250)"/>
    <ellipse cx="177" cy="248" rx="4" ry="1.5" transform="rotate(-15 177 248)"/>
    <ellipse cx="211" cy="197" rx="4" ry="1.5" transform="rotate(20 211 197)"/>
  </g>

  <!-- 午餐肉、蛋和葱花 -->
  <g fill="#e88a78">
    <rect x="144.5" y="219.5" width="11" height="9" rx="2" transform="rotate(-18 150 224)"/>
    <rect x="205.5" y="235.5" width="11" height="9" rx="2" transform="rotate(14 211 240)"/>
    <rect x="232.5" y="200.5" width="11" height="9" rx="2" transform="rotate(-22 238 205)"/>
    <rect x="116.5" y="241.5" width="11" height="9" rx="2" transform="rotate(18 122 246)"/>
    <rect x="182.5" y="257.5" width="11" height="9" rx="2" transform="rotate(-8 188 262)"/>
    <rect x="243.5" y="239.5" width="11" height="9" rx="2" transform="rotate(24 249 244)"/>
    <rect x="160.5" y="192.5" width="11" height="9" rx="2" transform="rotate(10 166 197)"/>
    <rect x="220.5" y="191.5" width="11" height="9" rx="2" transform="rotate(-18 226 196)"/>
  </g>
  <g fill="#ffeaa3">
    <ellipse cx="140" cy="235" rx="8" ry="4" transform="rotate(-18 140 235)"/>
    <ellipse cx="201" cy="221" rx="7" ry="3.5" transform="rotate(22 201 221)"/>
    <ellipse cx="218" cy="261" rx="6" ry="3" transform="rotate(-10 218 261)"/>
    <ellipse cx="163" cy="272" rx="6" ry="3" transform="rotate(15 163 272)"/>
    <ellipse cx="258" cy="214" rx="5" ry="3" transform="rotate(-25 258 214)"/>
    <ellipse cx="180" cy="219" rx="5" ry="2.8" transform="rotate(12 180 219)"/>
  </g>
  <g fill="#7da85f">
    <ellipse cx="135" cy="253" rx="3.5" ry="1.8" transform="rotate(-22 135 253)"/>
    <ellipse cx="175" cy="221" rx="3.5" ry="1.8" transform="rotate(25 175 221)"/>
    <ellipse cx="202" cy="252" rx="3.5" ry="1.8" transform="rotate(-18 202 252)"/>
    <ellipse cx="246" cy="217" rx="3.5" ry="1.8" transform="rotate(14 246 217)"/>
    <ellipse cx="148" cy="199" rx="3.5" ry="1.8" transform="rotate(20 148 199)"/>
    <ellipse cx="224" cy="232" rx="3.5" ry="1.8" transform="rotate(-24 224 232)"/>
    <ellipse cx="189" cy="201" rx="3.2" ry="1.6" transform="rotate(8 189 201)"/>
    <ellipse cx="119" cy="225" rx="3.5" ry="1.8" transform="rotate(-14 119 225)"/>
    <ellipse cx="241" cy="264" rx="3.3" ry="1.6" transform="rotate(22 241 264)"/>
    <ellipse cx="212" cy="181" rx="3.2" ry="1.6" transform="rotate(12 212 181)"/>
  </g>
  <g fill="#92bb68">
    <circle cx="155" cy="232" r="3.5"/><circle cx="222" cy="256" r="3.3"/><circle cx="204" cy="205" r="3"/>
  </g>
  <g fill="#d0e2a0" opacity=".65">
    <circle cx="154" cy="231" r="1.1"/><circle cx="221" cy="255" r="1"/><circle cx="203" cy="204" r=".9"/>
  </g>

  <!-- 热气 -->
  <g fill="none" stroke="#fff1d8" stroke-linecap="round" filter="url(#frSoft)">
    <path d="M131 176 C120 156 138 142 129 121 C124 108 132 96 131 84" stroke-width="5" opacity=".3"/>
    <path d="M172 168 C160 146 182 130 172 108 C166 92 176 80 174 66" stroke-width="7" opacity=".23"/>
    <path d="M215 180 C204 162 220 148 213 128" stroke-width="4" opacity=".2"/>
  </g>

  <!-- 热牛奶 -->
  <ellipse cx="334" cy="307" rx="33" ry="7" fill="#1a0d10" opacity=".42" filter="url(#frSoft)"/>
  <path d="M354 236 Q381 237 378 259 Q375 281 352 278" fill="none" stroke="#ffe5c2" stroke-width="6" stroke-linecap="round" opacity=".7"/>
  <path d="M310 218 L313 293 Q334 304 355 293 L358 218 Z" fill="url(#frGlass)" stroke="#fff0d7" stroke-width="2.2"/>
  <path d="M312 221 L315 291 Q334 301 353 291 L356 221 Z" fill="url(#frMilk)"/>
  <ellipse cx="334" cy="218" rx="25" ry="8" fill="#fffaf0"/>
  <ellipse cx="334" cy="219" rx="20" ry="5.5" fill="#f8edda"/>
  <path d="M334 222 C332 219 327 220 328 224 C329 227 333 228 334 231 C335 228 339 227 340 224 C341 220 336 219 334 222 Z" fill="#e7bd9d" opacity=".7"/>
  <path d="M318 232 L320 281" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".45"/>
  <g fill="none" stroke="#fff6e4" stroke-linecap="round" filter="url(#frSoft)" opacity=".33">
    <path d="M326 205 C318 190 330 178 326 164" stroke-width="4"/>
    <path d="M343 203 C337 190 346 180 343 169" stroke-width="3.4"/>
  </g>

  <!-- 桌面上的细小光点 -->
  <g fill="#ffe4b1">
    <circle cx="302" cy="350" r="1.5" opacity=".45"/><circle cx="369" cy="329" r="1.1" opacity=".4"/>
    <circle cx="44" cy="220" r="1.4" opacity=".3"/><circle cx="378" cy="208" r="1.5" opacity=".34"/>
    <circle cx="120" cy="312" r="1.2" opacity=".36"/>
  </g>
</svg>`,

    /* ---------- 终章：2027 的金色日出 ---------- */

    future: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="金色的日出里，两个人牵着手走向远方">
  <defs>
    <linearGradient id="ftSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1c2747"/><stop offset=".28" stop-color="#473c67"/><stop offset=".55" stop-color="#aa6079"/><stop offset=".76" stop-color="#ed9a6e"/><stop offset="1" stop-color="#ffd890"/>
    </linearGradient>
    <radialGradient id="ftSun" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#fff8cc" stop-opacity=".98"/><stop offset=".35" stop-color="#ffe09a" stop-opacity=".7"/><stop offset="1" stop-color="#ffe09a" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ftFar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7d5786"/><stop offset="1" stop-color="#4a3c69"/>
    </linearGradient>
    <linearGradient id="ftNear" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#36294e"/><stop offset="1" stop-color="#151225"/>
    </linearGradient>
    <linearGradient id="ftPath" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffd494"/><stop offset="1" stop-color="#bd7a65"/>
    </linearGradient>
    <filter id="ftBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>
    <filter id="ftSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4"/></filter>
  </defs>
  <rect width="400" height="400" fill="url(#ftSky)"/>
  <g fill="#fff0d0">
    <circle cx="42" cy="42" r="1.4" opacity=".6"/><circle cx="112" cy="66" r="1" opacity=".44"/>
    <circle cx="178" cy="36" r="1.6" opacity=".54"/><circle cx="276" cy="48" r="1" opacity=".4"/>
    <circle cx="344" cy="68" r="1.4" opacity=".46"/><circle cx="72" cy="110" r="1.1" opacity=".38"/>
  </g>
  <circle cx="252" cy="252" r="145" fill="url(#ftSun)"/>
  <circle cx="252" cy="252" r="44" fill="#ffe8a8"/>

  <g fill="#ee9a99" opacity=".4" filter="url(#ftSoft)">
    <ellipse cx="86" cy="150" rx="66" ry="9"/><ellipse cx="112" cy="140" rx="36" ry="7"/>
    <ellipse cx="330" cy="168" rx="58" ry="8"/>
  </g>
  <g fill="#ffd59a" opacity=".5" filter="url(#ftSoft)">
    <ellipse cx="236" cy="240" rx="88" ry="4"/><ellipse cx="140" cy="228" rx="42" ry="3"/>
  </g>
  <g fill="none" stroke="#4d365a" stroke-width="1.4" stroke-linecap="round" opacity=".55">
    <path d="M98 110 q5 -4 10 0 q5 -4 10 0"/>
    <path d="M123 94 q4 -3 8 0 q4 -3 8 0"/>
    <path d="M314 118 q4 -3 8 0 q4 -3 8 0" opacity=".6"/>
  </g>

  <!-- 日出、远山与小径 -->
  <path d="M0 273 Q78 251 150 268 Q226 251 300 270 Q348 258 400 267 L400 400 L0 400 Z" fill="url(#ftFar)"/>
  <path d="M0 273 Q78 251 150 268 Q226 251 300 270 Q348 258 400 267" fill="none" stroke="#ffc38a" stroke-width="1.5" opacity=".35"/>
  <path d="M0 299 Q88 274 172 293 Q242 279 306 293 Q354 283 400 292 L400 400 L0 400 Z" fill="url(#ftNear)"/>
  <path d="M150 400 Q180 350 201 319 Q219 301 238 287 L251 287 Q243 302 228 324 Q212 355 238 400 Z" fill="url(#ftPath)" opacity=".72"/>
  <path d="M238 287 Q243 302 228 324 Q212 355 238 400" fill="none" stroke="#ffe0a2" stroke-width="1.4" opacity=".36"/>

  <!-- 两个人的背影 -->
  <ellipse cx="184" cy="365" rx="20" ry="5" fill="#100d20" opacity=".42"/>
  <ellipse cx="223" cy="367" rx="18" ry="4.6" fill="#100d20" opacity=".42"/>
  <g transform="translate(184 364) scale(1.05)">
    <path d="M-9 -36 L-8 -2 L-2 -2 L0 -25 L3 -25 L5 -2 L11 -2 L10 -36 Z" fill="#1a1532"/>
    <path d="M-14 -68 Q-19 -52 -12 -34 L12 -34 Q18 -52 12 -68 Q4 -75 -3 -73 Q-10 -73 -14 -68 Z" fill="#241c3f"/>
    <circle cx="0" cy="-81" r="12.5" fill="#1a1532"/>
    <path d="M11 -60 Q18 -50 22 -44" fill="none" stroke="#241c3f" stroke-width="6" stroke-linecap="round"/>
    <path d="M9 -88 Q16 -80 11 -68" fill="none" stroke="#ffc78b" stroke-width="1.8" stroke-linecap="round" opacity=".65"/>
    <path d="M13 -67 Q16 -52 13 -38" fill="none" stroke="#ffc78b" stroke-width="1.4" stroke-linecap="round" opacity=".3"/>
  </g>
  <g transform="translate(223 366)">
    <path d="M-10 -79 Q-17 -68 -13 -55 L-7 -52 L14 -55 Q16 -69 9 -78 Z" fill="#18132d"/>
    <path d="M-7 -24 L-8 -2 L-2 -2 L0 -15 L3 -2 L9 -2 L8 -24 Z" fill="#1a1532"/>
    <path d="M-9 -66 Q-13 -53 -19 -24 Q-22 -17 -10 -15 L14 -16 Q21 -20 14 -30 Q11 -51 8 -66 Q0 -70 -9 -66 Z" fill="#2a2045"/>
    <circle cx="0" cy="-79" r="11.5" fill="#1a1532"/>
    <path d="M-8 -58 Q-14 -50 -16 -45" fill="none" stroke="#2a2045" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M8 -86 Q14 -78 10 -66" fill="none" stroke="#ffc78b" stroke-width="1.8" stroke-linecap="round" opacity=".62"/>
    <path d="M11 -80 Q24 -76 30 -67" fill="none" stroke="#f2b267" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>
    <path d="M12 -66 Q15 -51 12 -35" fill="none" stroke="#ffc78b" stroke-width="1.4" stroke-linecap="round" opacity=".28"/>
  </g>
  <circle cx="207" cy="320" r="3.4" fill="#241c3f"/>

  <!-- 金色的光点与星芒 -->
  <g fill="#ffe8b2">
    <path d="M92 82 l2.3 7 7 2.3 -7 2.3 -2.3 7 -2.3 -7 -7 -2.3 7 -2.3z" opacity=".6"/>
    <path d="M356 112 l1.8 5.5 5.5 1.8 -5.5 1.8 -1.8 5.5 -1.8 -5.5 -5.5 -1.8 5.5 -1.8z" opacity=".5"/>
    <circle cx="330" cy="54" r="1.8" opacity=".55"/><circle cx="66" cy="270" r="1.6" opacity=".45"/>
    <circle cx="368" cy="336" r="1.4" opacity=".4"/><circle cx="332" cy="348" r="1.2" opacity=".36"/>
  </g>
</svg>`
  };

  /* ---------- 故事：第一章至第四章 ---------- */

  const CHAPTERS = [
    {
      id: 'ch1',
      label: '第一章',
      number: '01',
      title: '从“好好”开始',
      displayTitle: '从“好好”<br>开始',
      epigraph: '先是一句小心翼翼的“下次再约”，<br>后来变成“下次见”。',
      desc: '那是我们最开始的三次见面。每一次，都比上一次，更靠近一点。',
      endCopy: '从“你好”，到“下次见”。<br>三张照片，记下我们最开始的三次见面。',
      endNote: '下一章 · 花与答案。<br>有些心动，正慢慢变得清晰。',
      theme: { accent: '#f4b786', glowA: 'rgba(244,168,110,.21)', glowB: 'rgba(135,65,53,.25)' },
      photos: [
        {
          no: '01',
          kicker: '第一次见面',
          title: '黑糖珍珠味',
          polaroidTitle: '黑糖珍珠味',
          tilt: -1.6,
          quoteFrom: '你捧着杯子，小声说',
          quote: '“……这个我还蛮喜欢。”',
          body: [
            '第一次见面，我们把必胜客的菜单翻了两遍，谁都没找到特别想吃的，却几乎同时开口：“要不，换个地方？”',
            '后来转身去了 KFC。我把黑糖珍珠圣代递给你，手都不知道该往哪放；你捧着杯子说：“……这个我还蛮喜欢。”',
            '商场慢慢走，暖黄的路灯下，我问：“下次再约？” 你点点头：“……好好。”'
          ],
          back: '黑糖珍珠味，是我第一个记住的、关于你的口味。',
          art: ART.icecream,
          theme: { accent: '#f4b887', glowA: 'rgba(244,167,104,.22)', glowB: 'rgba(148,64,51,.23)' }
        },
        {
          no: '02',
          kicker: '第二次见面',
          title: '晚间漫步',
          polaroidTitle: '晚间漫步',
          tilt: 1.2,
          quoteFrom: '路灯下，你笑着说',
          quote: '“嗯……下次见。”',
          body: [
            '约好去吃厂乐自助火锅，到了才发现卷帘门上贴着“今日休息”。我们在门口大眼瞪小眼，最后改去了味三野。',
            '热腾腾的锅底端上来，你笑得眯起眼睛。饭后，我带你去母校楚水实验学校，站在校门口讲起以前那些傻事，你笑得停不下来。',
            '路灯下，我问：“下次还能约你出来吗？” 你说：“嗯……我也是。下次见。”'
          ],
          back: '后来我才知道，约会最重要的不是去哪家店，而是对面坐着谁。',
          art: ART.school,
          theme: { accent: '#efc28f', glowA: 'rgba(233,173,111,.17)', glowB: 'rgba(46,82,108,.3)' }
        },
        {
          no: '03',
          kicker: '第三次见面',
          title: '新的体验',
          polaroidTitle: '新的体验',
          tilt: -1.05,
          quoteFrom: '进场前，你笑着问',
          quote: '“哈哈，心有灵犀？”',
          body: [
            '本来约好去吃火锅。你看着美食视频想了又想，忽然发来消息：“我变了！要不我们还是吃烧烤吧？” 我当然说好。',
            '寻味徐州烧烤很香。结账时你抢着付款，却支付失败，脸一下红透，我憋着笑说：“可能是网络不好。”',
            '吃饱了舍不得散，我们临时买了二十分钟后开场的《心迷宫三重罪》。进场前，又几乎同时指向洗手间的方向。',
            '电影一直在反转，我们凑在一起猜剧情。那天我发现，和你在一起，计划赶不上变化也没关系。'
          ],
          back: '那天的烧烤很好吃，电影也好看。但最让我开心的，是你连出糗都那么可爱。',
          art: ART.tickets,
          theme: { accent: '#f1a58d', glowA: 'rgba(238,111,104,.2)', glowB: 'rgba(94,37,77,.3)' }
        }
      ]
    },
    {
      id: 'ch2',
      label: '第二章',
      number: '02',
      title: '花与答案',
      displayTitle: '花与答案',
      epigraph: '那天，我把藏了很久的喜欢，<br>说给你听。',
      desc: '从火锅店门口的那声“这里这里”，到野餐日晚上的一束玫瑰。原来喜欢一个人，是连失眠都带着笑的。',
      endCopy: '从“这里这里”，到“嗯……我也喜欢你”。<br>那些没说出口的喜欢，终于有了答案。',
      endNote: '下一章 · 一对。<br>从夜市到厨房，喜欢还在继续。',
      theme: { accent: '#f0a391', glowA: 'rgba(237,122,113,.21)', glowB: 'rgba(101,41,73,.28)' },
      photos: [
        {
          no: '04',
          kicker: '第四次见面',
          title: '失眠的理由',
          polaroidTitle: '失眠的理由',
          tilt: -1.25,
          quoteFrom: '那天，我在心里想',
          quote: '“好……好可爱！心脏怎么跳得这么快……”',
          body: [
            '知道又要见你，我洗完澡站在镜子前看了又看，试了好几件衣服，最后还是选了那件黑色羽绒服。',
            '你穿着棕色大衣，走到我后面：“这里这里～” 锅里的热气还没升起来，我的心跳先乱了。',
            '我们靠在一起看抖音里的搞笑视频。我偷偷侧头看你笑，那天回家，翻来覆去睡不着，满脑子都是你。'
          ],
          back: '精致的妆容并不重要。让我心动的，只是一句“这里这里”。',
          art: ART.hotpot,
          theme: { accent: '#f0a07c', glowA: 'rgba(234,112,78,.23)', glowB: 'rgba(125,30,44,.3)' }
        },
        {
          no: '05',
          kicker: '野餐日',
          title: '最开心的一天',
          polaroidTitle: '最开心的一天',
          tilt: 1.15,
          quoteFrom: '出发时，你笑着说',
          quote: '“今天一定要玩个尽兴！”',
          body: [
            '那天我起得特别早，把行程写了一遍又一遍：先接你，再去取 KFC，然后开去菜园滚滚。你坐在副驾驶，手舞足蹈地讲着唱歌的趣事，我一边开车，一边笑得停不下来。',
            '草地上的野餐摆得满满当当。我负责翻烤，你笑着夸我“深藏不露”；转头打羽毛球，你的扣杀却让我一个也接不住。',
            '傍晚我们又去了游戏城，打弹珠机、抓娃娃，你还拿着麦克风唱了好几首歌。最后看《生化危机爆发夜》，你吓得捂住眼睛又忍不住偷看，我在旁边偷笑。',
            '那天好像把开心的事都做了一遍。可最开心的是，每一个瞬间，身边都是你。'
          ],
          back: '所谓最开心的一天，不是因为去了多少地方，而是因为身边的人是你。',
          art: ART.picnic,
          theme: { accent: '#f3cb8a', glowA: 'rgba(246,200,124,.22)', glowB: 'rgba(70,120,92,.28)' }
        },
        {
          no: '06',
          kicker: '野餐日的晚上',
          title: '花与答案',
          polaroidTitle: '花与答案',
          tilt: -1.3,
          quoteFrom: '你红着眼眶，扑进我怀里',
          quote: '“嗯……我也喜欢你。”',
          body: [
            '送你到家门口，我原本准备了一肚子的道别，却在最后没忍住，轻轻拉住你，把你拥进怀里。',
            '后来我跑下楼，从花店捧回一早订好的那束玫瑰，站到你面前。这一次，我终于没有再把喜欢藏起来：“我喜欢你！从第一次见面到现在，每一天都在想你！”',
            '你红着眼眶跑下来，扑进我怀里，说：“嗯……我也喜欢你。” 那晚的月色很温柔，花束被我们挤在中间。',
            '从那天起，我的“下次见”，变成了“我们”。'
          ],
          back: '那束花，我挑了很久。其实想说的话，比花还多。',
          art: ART.roses,
          theme: { accent: '#f3a69e', glowA: 'rgba(245,146,141,.24)', glowB: 'rgba(111,39,70,.3)' }
        }
      ]
    },
    {
      id: 'ch3',
      label: '第三章',
      number: '03',
      title: '一对',
      displayTitle: '一对',
      epigraph: '后来，连日常都有了只属于我们的暗号。',
      desc: '一张晚霞、一对钥匙扣、一句“到家啦”。喜欢从约会里走出来，住进了每一个平常的日子。',
      endCopy: '从“我家这边的晚霞”，到“蓝色的是你的，粉色的是我的”。<br>喜欢你，慢慢变成了一件很日常的事。',
      endNote: '下一章 · 到家跟我说一声。<br>把喜欢，放进一餐一饭里。',
      theme: { accent: '#f3bd8e', glowA: 'rgba(244,172,112,.21)', glowB: 'rgba(98,55,93,.28)' },
      photos: [
        {
          no: '07',
          kicker: '分开的周末',
          title: '两地的晚霞',
          polaroidTitle: '两地的晚霞',
          tilt: 1.1,
          quoteFrom: '你发来家附近的晚霞',
          quote: '“你看，我家这边的晚霞超好看的！”',
          body: [
            '周末你回了家，刚到家就发来消息：“松松松松，到家啦！” 我回你一个微笑，仿佛能看见你拎着大包小包和兴化大闸蟹，笑得眼睛弯弯的样子。',
            '傍晚，你发来家附近的晚霞。天是橘粉色的，路灯刚刚亮。我看了好久，心里却只有一句：“好美……可是好想你啊。”',
            '我也对着手机录了一条语音，学你平时撒娇的口气：“唔……想你了啦，亲一个！” 你在那边笑，我在这边，已经开始盼下一次见面。'
          ],
          back: '你发的晚霞，我偷偷看了好多遍。后来才明白，我想看的不是晚霞，是发来晚霞的你。',
          art: ART.sunset,
          theme: { accent: '#f4b390', glowA: 'rgba(244,160,120,.22)', glowB: 'rgba(85,67,124,.27)' }
        },
        {
          no: '08',
          kicker: '假期后的夜市',
          title: '分你一半',
          polaroidTitle: '分你一半',
          tilt: -1.15,
          quoteFrom: '分别前，你把娃娃钥匙扣递给我',
          quote: '“蓝色的是你的，粉色的是我的，是一对哦～”',
          body: [
            '放完假，我在麦当劳门口等你。远远看见你朝我挥手，我忍不住喊：“雨欣！这里这里！” 你笑着小跑过来：“好久不见！”',
            '夜市里你什么都想尝。臭豆腐咬下去，咸得你立刻皱起眉、吐着舌头，我笑得停不下来，赶紧带你去买蜜雪冰城。',
            '兰州拉面，你中午在家吃得太饱，我们只点了一碗。我找老板要了个小碗，把面分给你一半：“这样刚刚好。”',
            '分别前，你从包里掏出一对娃娃钥匙扣。蓝色的是我的，粉色的是你的。你说：“是一对哦～” 原来“一对”这个词，听起来这么甜。'
          ],
          back: '蓝色那只娃娃，后来一直跟着我。就像你，一直在我心里。',
          art: ART.nightmarket,
          theme: { accent: '#f4bc88', glowA: 'rgba(243,167,100,.22)', glowB: 'rgba(110,45,80,.28)' }
        },
        {
          no: '09',
          kicker: '电影与电动车后座',
          title: '风都是甜的',
          polaroidTitle: '风都是甜的',
          tilt: 1.2,
          quoteFrom: '很多个夜晚以后，我还是会想起那一天',
          quote: '“坐在后座，风都是甜的。”',
          body: [
            '那天你在微信上问我：“今天下班一起去看《泥面人》吧？” 我嘴上故作镇定，心里已经高兴得不行。',
            '你穿着白色绒毛背心朝我走来，像在发光。进场前，你从包里掏出德芙和脆脆鲨：“路过便利店顺手买的，先垫垫肚子吧～”',
            '电影里吓人的镜头一来，你一头扎进我怀里。后来，在放映厅昏暗的灯光下，我们偷偷交换了一个吻。',
            '散场后，我骑电动车送你回家。你坐在后座，轻轻扶着我的腰，路灯一盏盏从身边掠过。电梯里我们偷看对方又同时别开脸，到了家门口，还是谁也没舍得先松手。'
          ],
          back: '后来我忘了电影里的大部分情节，却一直记得那晚的风，是甜的。',
          art: ART.scooter,
          theme: { accent: '#f2b693', glowA: 'rgba(240,166,118,.2)', glowB: 'rgba(36,57,100,.32)' }
        },
        {
          no: '10',
          kicker: '周六的见面',
          title: '七杯奶茶',
          polaroidTitle: '七杯奶茶',
          tilt: -1.05,
          quoteFrom: '同事们围着你起哄',
          quote: '“哟～神秘王先生送来的奶茶！”',
          body: [
            '周六一大早，我拎着两大袋刚做好的奶茶，数了数——七杯，正好你一杯、同事们一人一杯。',
            '你穿着白大褂从医院静配中心出来：“来了来了，你居然找错了！”',
            '送完奶茶，我顺便去做体检，排了好长的队。中午你下班，换了便装出来，手里还留着一杯：“刚好还有一杯没有喝完的。”',
            '我骑着电动车带你去吃自助烤肉。后来我们又去了 KTV，你拿着麦克风，我牵着你的手陪你唱。那天同事们都说，奶茶超好喝，听说还起哄了很久。'
          ],
          back: '奶茶不重要。其实我最想看的，只是你从门口走出来的你。',
          art: ART.milktea,
          theme: { accent: '#f2c999', glowA: 'rgba(243,188,133,.25)', glowB: 'rgba(97,70,63,.28)' }
        }
      ]
    },
    {
      id: 'ch4',
      label: '第四章',
      number: '04',
      title: '到家跟我说一声',
      displayTitle: '到家<br>跟我说一声',
      epigraph: '原来最动人的情话，<br>藏在一餐一饭里。',
      desc: '一句“好想你啊”，一碗特制的扬州炒饭，一杯热牛奶。喜欢到最后，是愿意陪你把普通的一天，好好过完。',
      endCopy: '从一句“好想你啊”，到一碗热腾腾的扬州炒饭。<br>最浪漫的事，是把“我在”，放进每一件小事里。',
      endNote: '把故事收进一颗心。<br>再往后，就是我们的 2027。',
      theme: { accent: '#f4c28b', glowA: 'rgba(245,181,109,.23)', glowB: 'rgba(115,63,47,.28)' },
      photos: [
        {
          no: '11',
          kicker: '普通的一天',
          title: '扬州炒饭',
          polaroidTitle: '扬州炒饭',
          tilt: 1.15,
          quoteFrom: '你系上围裙，笑着对我说',
          quote: '“好哦，好哦，我给你做我特制的扬州炒饭。”',
          body: [
            '上班的时候想你，我发消息：“在忙吗？好想你啊。” 你笑着回：“那怎么办呢？” 我微笑着：“就等你这句话了。”',
            '你说要给我做特制的扬州炒饭。下班后我钻进厨房给你打下手：切午餐肉、打蛋、洗碗，你掌勺的样子，我偷偷看了好几眼。',
            '炒饭端上来，我吃得停不下来。你把一杯热牛奶推到我面前：“慢点吃～” 饭后我主动把碗洗了，然后我们窝在沙发上看电影。',
            '你靠着我：“不想动……就这样再待一会儿。” 我也舍不得走。我穿好外套，回头叮嘱你：“欣欣把门锁好啊。” 你点点头：“嗯，到家跟我说一声。”'
          ],
          back: '原来爱不只是在花和电影里。也在简单的日常生活中，和那句“到家跟我说一声”里。',
          art: ART.friedrice,
          theme: { accent: '#f4c28b', glowA: 'rgba(245,181,109,.23)', glowB: 'rgba(115,63,47,.28)' }
        }
      ]
    }
  ];

  const COVER_THEME = { accent: '#f3b786', glowA: 'rgba(244,168,110,.22)', glowB: 'rgba(127,61,53,.24)' };
  const FINAL_THEME = { accent: '#f5d1a0', glowA: 'rgba(247,196,124,.25)', glowB: 'rgba(125,65,72,.26)' };
  const WALL_THEME = { accent: '#f3b39e', glowA: 'rgba(242,160,135,.24)', glowB: 'rgba(112,49,77,.27)' };

  /* ---------- DOM 与状态 ---------- */

  const stage = document.getElementById('stage');
  const progressEl = document.getElementById('progress');
  const topMeta = document.getElementById('topMeta');
  const live = document.getElementById('live');
  const flash = document.getElementById('flash');
  const brandBtn = document.getElementById('brandBtn');
  const bgm = document.getElementById('bgm');
  const bgmBtn = document.getElementById('bgmBtn');
  const reduceMotion = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  let state = loadState();
  let view = 'cover';
  let chapterIndex = 0;
  let photoIndex = -1;
  let developing = false;
  let developTimer = 0;
  let countdownTimer = 0;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && parsed.progress && typeof parsed.progress === 'object') {
          return {
            version: 1,
            progress: parsed.progress,
            wish: typeof parsed.wish === 'string' ? parsed.wish : '',
            music: parsed.music !== false
          };
        }
      }
    } catch (error) {
      /* 本地文件、隐私模式或禁用存储时，安静地退回内存状态。 */
    }
    return { version: 1, progress: {}, wish: '', music: true };
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      /* 无法持久化时不影响本轮游玩。 */
    }
  }

  function currentChapter() {
    return CHAPTERS[chapterIndex];
  }

  function getUnlocked(chapter) {
    const value = Number(state.progress[chapter.id]);
    if (!Number.isFinite(value)) return 0;
    return Math.max(0, Math.min(chapter.photos.length, value));
  }

  function pad2(value) {
    return String(value).padStart(2, '0');
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getWish() {
    const saved = typeof state.wish === 'string' ? state.wish.trim() : '';
    const preset = typeof PRESET_WISH === 'string' ? PRESET_WISH.trim() : '';
    return (saved || preset).slice(0, MAX_WISH_LENGTH);
  }

  function updateMusicButton() {
    if (!bgmBtn) return;
    const on = state.music !== false;
    bgmBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    bgmBtn.classList.toggle('is-off', !on);
    const label = document.getElementById('bgmLabel');
    if (label) label.textContent = on ? '音乐 开' : '音乐 关';
  }

  function attemptPlayMusic() {
    if (!bgm || state.music === false || !bgm.paused) return;
    if (typeof bgm.play !== 'function') return;
    try {
      const result = bgm.play();
      if (result && typeof result.catch === 'function') result.catch(() => {});
    } catch (error) {
      /* 浏览器可能拦截自动播放，首次操作后会再次尝试。 */
    }
  }

  function resumeMusicOnGesture() {
    if (state.music !== false) attemptPlayMusic();
  }

  function toggleMusic() {
    const currentlyOn = state.music !== false;
    state.music = !currentlyOn;
    persist();
    updateMusicButton();
    if (state.music) {
      attemptPlayMusic();
    } else if (bgm && typeof bgm.pause === 'function') {
      bgm.pause();
    }
  }

  function setupMusic() {
    if (!bgm) return;
    bgm.volume = BGM_VOLUME;
    bgm.loop = true;
    updateMusicButton();
    if (bgmBtn) bgmBtn.addEventListener('click', toggleMusic);
    document.addEventListener('pointerdown', resumeMusicOnGesture, { passive: true });
    document.addEventListener('touchstart', resumeMusicOnGesture, { passive: true });
    document.addEventListener('keydown', resumeMusicOnGesture);
    attemptPlayMusic();
  }

  function applyTheme(theme) {
    const root = document.documentElement.style;
    root.setProperty('--accent', theme.accent);
    root.setProperty('--glow-a', theme.glowA);
    root.setProperty('--glow-b', theme.glowB);
  }

  function getCoverAction() {
    for (let index = 0; index < CHAPTERS.length; index += 1) {
      const chapter = CHAPTERS[index];
      const unlocked = getUnlocked(chapter);
      if (unlocked < chapter.photos.length) {
        if (unlocked === 0) {
          return {
            kind: 'intro',
            chapter: index,
            index: 0,
            label: index === 0 ? '打开这卷胶片' : `翻开${chapter.label} · ${chapter.title}`,
            note: '建议在安静的晚上，一章一章翻。'
          };
        }
        return {
          kind: 'photo',
          chapter: index,
          index: unlocked,
          label: `继续显影 · 第 ${pad2(chapter.photos[unlocked].no)} 张`,
          note: '照片会慢慢显影，别着急。'
        };
      }
    }
    return {
      kind: 'wall',
      chapter: CHAPTERS.length - 1,
      index: 0,
      label: '翻到照片墙 · 一颗心',
      note: '四章都已显影完成 · 下一站，我们的照片墙。'
    };
  }

  /* ---------- 模板 ---------- */

  function coverTemplate() {
    const resume = getCoverAction();
    const hasProgress = CHAPTERS.some((chapter) => getUnlocked(chapter) > 0);
    const allDone = CHAPTERS.every((chapter) => getUnlocked(chapter) >= chapter.photos.length);
    const directoryItems = CHAPTERS.map((chapter, index) => {
      const unlocked = getUnlocked(chapter);
      const total = chapter.photos.length;
      const done = unlocked >= total;
      const status = done
        ? `${total} 张 · 已读完`
        : unlocked > 0
          ? `已显影 ${unlocked} / ${total}`
          : `${total} 张 · 未翻开`;
      return `<button class="chapter-jump${done ? ' is-done' : ''}" type="button" data-action="jump-chapter" data-chapter="${index}" aria-label="翻开${chapter.label}《${chapter.title}》，${status}">
            <span class="chapter-jump-no">${chapter.number}</span>
            <span class="chapter-jump-body">
              <span class="chapter-jump-title">${chapter.title}</span>
              <span class="chapter-jump-meta">${status}</span>
            </span>
            <span class="chapter-jump-arrow" aria-hidden="true">↗</span>
          </button>`;
    }).join('');
    const wallCount = WALL_IMAGES.length;
    const wallJump = wallCount > 0
      ? `<button class="chapter-jump chapter-jump-wall" type="button" data-action="wall" aria-label="翻到我们的照片墙，${wallCount} 张照片组成一颗心">
            <span class="chapter-jump-no" aria-hidden="true">♡</span>
            <span class="chapter-jump-body">
              <span class="chapter-jump-title">我们的故事</span>
              <span class="chapter-jump-meta"></span>
            </span>
            <span class="chapter-jump-arrow" aria-hidden="true">↗</span>
          </button>`
      : '';
    const finalJump = `<button class="chapter-jump chapter-jump-final" type="button" data-action="final" aria-label="翻到最后一页：下一张，2027${allDone ? '，四章已读完' : ''}">
            <span class="chapter-jump-no" aria-hidden="true">✦</span>
            <span class="chapter-jump-body">
              <span class="chapter-jump-title">最后一页 · 2027</span>
              <span class="chapter-jump-meta">${allDone ? '四章已读完 · 下一张，是 2027' : '下一张，是 2027'}</span>
            </span>
            <span class="chapter-jump-arrow" aria-hidden="true">↗</span>
          </button>`;

    return `
      <section class="view cover-view" aria-labelledby="coverTitle">
        <div class="cover-copy">
          <p class="eyebrow"><span class="eyebrow-line"></span>给雨欣的一卷照片</p>
          <h1 class="cover-title" id="coverTitle" aria-label="显影"><span>显</span><span>影</span></h1>
          <p class="cover-sub">把和你的每一天，<br>慢慢显影成<em>我们的 2027</em>。</p>
          <p class="cover-desc">和你在一起的日子，一卷还没拍完的拍立得。按下快门，我们把它们一张一张，重新想起。</p>
          <div class="cover-actions">
            <button class="btn btn-primary" type="button" data-action="open">${resume.label}<span class="btn-icon" aria-hidden="true">→</span></button>
            ${hasProgress ? '<button class="text-link" type="button" data-action="reset">清空记录</button>' : ''}
          </div>
          <p class="cover-note">${resume.note}</p>
          <nav class="chapter-directory" aria-label="章节目录">
            <div class="chapter-directory-head">
              <span class="chapter-directory-title">章节目录</span>
              <span class="chapter-directory-sub">也可以直接翻开你想看的那一页</span>
            </div>
            <div class="chapter-jump-grid">${directoryItems}${wallJump}${finalJump}</div>
          </nav>
        </div>
        <div class="cover-art" aria-hidden="true">
          <div class="cover-glow"></div>
          <div class="cover-polaroid">
            <div class="cover-photo">${ART.cover}</div>
            <div class="cover-caption"><span class="cover-caption-text">我们的故事，未完待续</span><span class="cover-caption-year">2027</span></div>
          </div>
          <div class="cover-seal"><span>2027</span><small>TO BE CONTINUED</small></div>
        </div>
      </section>`;
  }

  function chapterIntroTemplate(chapter) {
    const unlocked = getUnlocked(chapter);
    const films = chapter.photos
      .map(
        (photo) => `
          <li>
            <span class="film-no">${photo.no}</span>
            <span class="film-title">${photo.title}</span>
            <span class="film-tag">${photo.kicker}</span>
          </li>`
      )
      .join('');

    return `
      <section class="view chapter-intro-view" aria-labelledby="chapterTitle">
        <div class="intro-copy">
          <p class="eyebrow"><span class="eyebrow-line"></span>${chapter.label} · CHAPTER ${chapter.number}</p>
          <h1 class="chapter-heading" id="chapterTitle">${chapter.displayTitle}</h1>
          <p class="chapter-epigraph">${chapter.epigraph}</p>
          <p class="chapter-desc">${chapter.desc}</p>
          <div class="intro-actions">
            <button class="btn btn-primary" type="button" data-action="enter-chapter">${unlocked > 0 ? '重新翻开第一张' : '翻开第一张'}<span class="btn-icon" aria-hidden="true">◉</span></button>
          </div>
        </div>
        <aside class="intro-card" aria-label="本章照片">
          <p class="intro-card-label">CHAPTER ${chapter.number} — ${chapter.photos.length} 张照片</p>
          <ol class="film-list">${films}</ol>
          <p class="intro-card-foot">按下快门，让每一张慢慢显影。</p>
        </aside>
      </section>`;
  }

  function photoTemplate(chapter, photo, index, revealed) {
    const isLast = index === chapter.photos.length - 1;
    const paragraphs = photo.body.map((text) => `<p>${text}</p>`).join('');
    const actionLabel = revealed ? (isLast ? '翻到这一章的结尾' : '翻到下一张') : '按下快门';
    const actionIcon = revealed ? '→' : '◉';
    const hintText = revealed ? '轻点照片，翻到背面' : ' ';
    const prevLabel = index === 0 ? '← 回到章节扉页' : '← 上一张';

    return `
      <section class="view photo-view${revealed ? ' is-revealed' : ''}" data-photo="${index}" aria-labelledby="photoHeading">
        <div class="photo-col">
          <div class="photo-scene">
            <div class="photo-tilt" style="--tilt: ${photo.tilt}deg">
              <button type="button" class="photo-trigger" data-action="photo" aria-pressed="false" aria-label="${revealed ? '轻点照片，翻到背面' : '按下快门，让这张照片显影'}">
                <span class="polaroid front">
                  <span class="photo-frame">
                    <span class="art-layer" aria-hidden="true">${photo.art}</span>
                    <span class="photo-vignette" aria-hidden="true"></span>
                    <span class="photo-grain" aria-hidden="true"></span>
                    <span class="photo-blank" aria-hidden="true">
                      <span class="aperture"></span>
                      <span class="blank-title">等待显影</span>
                      <span class="blank-sub">按下快门，让回忆慢慢浮现</span>
                    </span>
                    <span class="develop-sheen" aria-hidden="true"></span>
                  </span>
                  <span class="polaroid-caption">
                    <span class="hand-title">${photo.polaroidTitle}</span>
                    <span class="caption-no">No. ${photo.no}</span>
                  </span>
                </span>
                <span class="polaroid back" aria-hidden="true">
                  <span class="back-top"><span>照片背面</span><span>No. ${photo.no}</span></span>
                  <span class="back-note">${photo.back}</span>
                  <span class="back-foot"><span class="back-sign">—— 松松</span><span class="back-stamp">♡</span></span>
                </span>
              </button>
            </div>
          </div>
          <p class="flip-hint" id="flipHint">${hintText}</p>
        </div>
        <div class="photo-copy">
          <p class="eyebrow"><span class="eyebrow-line"></span>第 ${photo.no} 张 · ${photo.kicker}</p>
          <h1 class="photo-heading" id="photoHeading">${photo.title}</h1>
          <div class="before-reveal">
            <p class="waiting">这一张，还没有显影。</p>
            <p class="waiting-sub">按下快门，回到那一天。</p>
          </div>
          <div class="after-reveal">
            <p class="quote-from">${photo.quoteFrom}</p>
            <blockquote class="quote">${photo.quote}</blockquote>
            <div class="body-text">${paragraphs}</div>
          </div>
          <div class="photo-actions">
            <button class="btn btn-primary" type="button" id="photoAction" data-action="${revealed ? 'next' : 'develop'}">${actionLabel}<span class="btn-icon" aria-hidden="true">${actionIcon}</span></button>
            <button class="text-link" type="button" data-action="prev">${prevLabel}</button>
          </div>
        </div>
      </section>`;
  }

  function chapterEndTemplate(chapter) {
    const pills = chapter.photos
      .map((photo) => `<span class="end-pill"><small>${photo.no}</small>${photo.title}</span>`)
      .join('');
    const nextChapter = CHAPTERS[CHAPTERS.indexOf(chapter) + 1];
    const actions = nextChapter
      ? `<button class="btn btn-primary" type="button" data-action="next-chapter">翻到${nextChapter.label} · ${nextChapter.title}<span class="btn-icon" aria-hidden="true">→</span></button>
          <button class="text-link" type="button" data-action="replay-chapter">再看一遍这一章</button>
          <button class="text-link" type="button" data-action="cover">回到封面</button>`
      : `<button class="btn btn-primary" type="button" data-action="wall">翻到我们的照片墙<span class="btn-icon" aria-hidden="true">→</span></button>
          <button class="text-link" type="button" data-action="replay-chapter">再看一遍这一章</button>
          <button class="text-link" type="button" data-action="cover">回到封面</button>`;

    return `
      <section class="view chapter-end-view" aria-labelledby="endTitle">
        <p class="eyebrow"><span class="eyebrow-line"></span>${chapter.label} · 显影完毕</p>
        <h1 class="end-heading" id="endTitle">${chapter.label}，<br>显影完毕。</h1>
        <p class="end-copy">${chapter.endCopy}</p>
        <div class="end-strip" aria-label="本章照片">${pills}</div>
        <p class="end-note">${chapter.endNote}</p>
        <div class="end-actions">${actions}</div>
      </section>`;
  }

  function photoWallTemplate() {
    const tiles = [];
    let photoNumber = 0;
    HEART_ROWS.forEach((row, rowIndex) => {
      Array.from(row).forEach((cell, colIndex) => {
        if (cell !== '#') return;
        const src = WALL_IMAGES[photoNumber];
        if (src) {
          const href = escapeHtml(src);
          tiles.push(`<a class="wall-tile" href="${href}" target="_blank" rel="noopener" style="grid-column: ${colIndex + 1}; grid-row: ${rowIndex + 1};" title="点开看大图" aria-label="查看第 ${photoNumber + 1} 张回忆照片，共 ${WALL_IMAGES.length} 张"><img src="${href}" alt="我们的回忆照片 ${photoNumber + 1}" loading="lazy" decoding="async"></a>`);
        }
        photoNumber += 1;
      });
    });
    const total = WALL_IMAGES.length;

    return `
      <section class="view photo-wall-view" aria-labelledby="wallTitle">
        <header class="wall-head">
          <p class="eyebrow wall-eyebrow"><span class="eyebrow-line"></span>第四章之后 · 我们的照片墙</p>
          <h1 class="wall-title" id="wallTitle">我们的故事</h1>
          <p class="wall-lead">从第一张到最后一张，都是我们一起走过的日子。</p>
        </header>

        <div class="wall-stage">
          <div class="wall-glow" aria-hidden="true"></div>
          <div class="wall-heart" role="group" aria-label="由 ${total} 张照片组成的心形照片墙">
            ${tiles.join('')}
          </div>
        </div>

        <div class="wall-foot">
          <p class="wall-note">轻轻点开任意一张，可以看完整的原图。</p>
          <button class="btn btn-primary" type="button" data-action="final">翻到最后一页 · 2027<span class="btn-icon" aria-hidden="true">→</span></button>
          <button class="text-link" type="button" data-action="cover">回到封面</button>
        </div>
      </section>`;
  }

  function finalTemplate() {
    const wish = getWish();
    const hasWish = wish.length > 0;
    const wishText = hasWish ? escapeHtml(wish) : '写下一件想和我一起做的事…';
    const hintText = hasWish
      ? '已经收进相纸。想改的话，重新写一句就好。'
      : '愿望只保存在这台设备里。下次打开，它还在。';

    return `
      <section class="view final-view" aria-labelledby="finalTitle">
        <header class="final-head">
          <p class="eyebrow final-eyebrow"><span class="eyebrow-line"></span>尾声 · 下一张留给 2027</p>
          <h1 class="final-title" id="finalTitle">下一张，<em>2027</em></h1>
          <p class="final-lead">这一卷，先显影到这里。<br>接下来的空白，我想和你一起填。</p>
        </header>

        <div class="countdown-wrap">
          <p class="countdown-label" id="countdownLabel">距离 2027，还有</p>
          <div class="countdown" id="countdown" role="timer" aria-label="2027 新年倒计时"></div>
        </div>

        <div class="final-grid">
          <div class="wish-col">
            <div class="wish-scene">
              <div class="wish-polaroid">
                <div class="wish-photo" aria-hidden="true">${ART.future}</div>
                <div class="wish-caption">
                  <p class="wish-lead">2027，我还想和你一起</p>
                  <div class="wish-text${hasWish ? '' : ' is-empty'}" id="wishText">${wishText}</div>
                  <p class="wish-sign">松松 &amp; 欣欣 <span>·</span> 2027</p>
                </div>
              </div>
            </div>
          </div>

          <div class="wish-panel">
            <p class="eyebrow"><span class="eyebrow-line"></span>TO OUR 2027</p>
            <h2 class="wish-heading">把下一个愿望，<br>收进这张相纸。</h2>
            <p class="wish-intro">你写下的话，会留在照片下面。</p>
            <form id="wishForm" class="wish-form" novalidate>
              <label class="sr-only" for="wishInput">2027 年想一起做的事</label>
              <p class="wish-prefix">2027，我还想和你一起</p>
              <div class="wish-field">
                <input id="wishInput" name="wish" type="text" maxlength="${MAX_WISH_LENGTH}" autocomplete="off" placeholder="比如：吃很多很多顿饭" value="${hasWish ? escapeHtml(wish) : ''}" required aria-describedby="wishHint">
                <button class="btn btn-primary" type="submit" id="wishSubmit">收进相纸<span class="btn-icon" aria-hidden="true">→</span></button>
              </div>
            </form>
            <div class="wish-ideas" aria-label="愿望灵感">
              <button class="chip" type="button" data-action="wish-idea" data-wish="吃很多很多顿饭">吃很多很多顿饭</button>
              <button class="chip" type="button" data-action="wish-idea" data-wish="去看一次很想看的海">去看一次很想看的海</button>
              <button class="chip" type="button" data-action="wish-idea" data-wish="把平凡的日子，一天一天过好">把平凡的日子，一天一天过好</button>
            </div>
            <p class="wish-hint${hasWish ? ' is-saved' : ''}" id="wishHint">${hintText}</p>
            <div class="final-actions">
              <button class="btn btn-outline" type="button" data-action="download-card" id="downloadBtn">保存这张照片<span class="btn-icon" aria-hidden="true">↓</span></button>
              <button class="text-link" type="button" data-action="replay-film">再看一遍这卷胶片</button>
            </div>
          </div>
        </div>

        <footer class="final-foot">
          <span class="final-rule" aria-hidden="true"></span>
          <p class="final-quote">“来日方长，我们慢慢拍。”</p>
          <p class="final-sign">—— 松松 给 欣欣 · 2027</p>
        </footer>
      </section>`;
  }

  /* ---------- 倒计时与愿望 ---------- */

  function stopCountdown() {
    if (countdownTimer) {
      window.clearInterval(countdownTimer);
      countdownTimer = 0;
    }
  }

  function countdownMarkup(remaining) {
    const totalSeconds = Math.max(0, Math.floor(remaining / 1000));
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `<div class="time-box"><span class="time-num">${days}</span><span class="time-unit">天</span></div>
      <span class="time-colon" aria-hidden="true">:</span>
      <div class="time-box"><span class="time-num">${pad2(hours)}</span><span class="time-unit">时</span></div>
      <span class="time-colon" aria-hidden="true">:</span>
      <div class="time-box"><span class="time-num">${pad2(minutes)}</span><span class="time-unit">分</span></div>
      <span class="time-colon" aria-hidden="true">:</span>
      <div class="time-box"><span class="time-num">${pad2(seconds)}</span><span class="time-unit">秒</span></div>`;
  }

  function newYearMarkup() {
    return `<div class="newyear">
      <span class="newyear-spark" aria-hidden="true" style="--top:3%;--left:9%;--size:18px;--delay:.2s">✦</span>
      <span class="newyear-spark" aria-hidden="true" style="--top:9%;--left:83%;--size:14px;--delay:.9s">✦</span>
      <span class="newyear-spark" aria-hidden="true" style="--top:27%;--left:2%;--size:10px;--delay:.5s">✦</span>
      <span class="newyear-spark" aria-hidden="true" style="--top:19%;--left:93%;--size:12px;--delay:1.3s">✦</span>
      <span class="newyear-spark" aria-hidden="true" style="--top:58%;--left:7%;--size:9px;--delay:.8s">✦</span>
      <span class="newyear-spark" aria-hidden="true" style="--top:47%;--left:89%;--size:10px;--delay:.1s">✦</span>
      <div class="newyear-year">2027</div>
      <p class="newyear-title">新年快乐</p>
      <p class="newyear-sub">我们已经在 2027 了。新的一年，也请多多指教。</p>
    </div>`;
  }

  function startCountdown() {
    stopCountdown();
    const tick = () => {
      const countdown = document.getElementById('countdown');
      const label = document.getElementById('countdownLabel');
      if (view !== 'final' || !countdown || !label) {
        stopCountdown();
        return;
      }
      const remaining = NEW_YEAR_2027 - Date.now();
      if (remaining <= 0) {
        stopCountdown();
        label.textContent = '我们，走到了 2027';
        countdown.classList.add('is-newyear');
        countdown.setAttribute('aria-label', '2027 新年快乐');
        countdown.innerHTML = newYearMarkup();
        live.textContent = '2027 新年快乐。我们已经在 2027 了。';
        return;
      }
      countdown.classList.remove('is-newyear');
      label.textContent = '距离 2027，还有';
      countdown.innerHTML = countdownMarkup(remaining);
    };

    tick();
    if (view === 'final' && Date.now() < NEW_YEAR_2027 && !countdownTimer) {
      countdownTimer = window.setInterval(tick, 1000);
    }
  }

  function setWishHint(text, kind) {
    const hint = document.getElementById('wishHint');
    if (!hint) return;
    hint.textContent = text;
    hint.classList.remove('is-error', 'is-saved');
    if (kind === 'error') hint.classList.add('is-error');
    if (kind === 'saved') hint.classList.add('is-saved');
  }

  function saveWishValue(value) {
    state.wish = value;
    persist();
    const input = document.getElementById('wishInput');
    if (input) input.value = value;
    const wishText = document.getElementById('wishText');
    if (wishText) {
      wishText.textContent = value;
      wishText.classList.remove('is-empty');
    }
    const polaroid = stage.querySelector('.wish-polaroid');
    if (polaroid) {
      polaroid.classList.remove('wish-pop');
      void polaroid.offsetWidth;
      polaroid.classList.add('wish-pop');
    }
    setWishHint('愿望已经收进相纸。保存在这台设备里，下次打开还在。', 'saved');
    live.textContent = '愿望已经收进相纸。';
  }

  function handleWishSubmit(event) {
    if (!event.target || event.target.id !== 'wishForm') return;
    event.preventDefault();
    if (view !== 'final') return;
    const input = document.getElementById('wishInput');
    if (!input) return;
    const value = input.value.replace(/\s+/g, ' ').trim().slice(0, MAX_WISH_LENGTH);
    if (!value) {
      setWishHint('先写下一件想和我一起做的事，再把它收进相纸吧。', 'error');
      input.focus();
      return;
    }
    saveWishValue(value);
  }

  function roundRectPath(ctx, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + width - r, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + r);
    ctx.lineTo(x + width, y + height - r);
    ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    ctx.lineTo(x + r, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function wrapCanvasLines(ctx, text, maxWidth) {
    const glyphs = Array.from(text);
    const lines = [];
    let current = '';
    for (const glyph of glyphs) {
      if (current && ctx.measureText(current + glyph).width > maxWidth) {
        lines.push(current);
        current = glyph;
      } else {
        current += glyph;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function downloadWishCard() {
    if (view !== 'final') return;
    const input = document.getElementById('wishInput');
    if (input) {
      const typed = input.value.replace(/\s+/g, ' ').trim().slice(0, MAX_WISH_LENGTH);
      if (typed && typed !== getWish()) saveWishValue(typed);
    }
    const wish = getWish();
    if (!wish) {
      setWishHint('先写下一件想和我一起做的事，再保存这张照片吧。', 'error');
      if (input) input.focus();
      return;
    }

    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1350;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('no canvas context');

      const bg = ctx.createRadialGradient(860, 100, 40, 540, 520, 1250);
      bg.addColorStop(0, '#6b3b36');
      bg.addColorStop(0.45, '#2a1b1d');
      bg.addColorStop(1, '#0d0a09');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1080, 1350);

      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,.55)';
      ctx.shadowBlur = 44;
      ctx.shadowOffsetY = 20;
      roundRectPath(ctx, 94, 76, 892, 1200, 10);
      ctx.fillStyle = '#fbf3e4';
      ctx.fill();
      ctx.restore();

      // 相片区域：与终章插画同一幅日出的简化版
      const px = 132;
      const py = 114;
      const pw = 816;
      const ph = 816;
      ctx.save();
      roundRectPath(ctx, px, py, pw, ph, 3);
      ctx.clip();
      ctx.translate(px, py);
      ctx.scale(pw / 400, ph / 400);

      const sky = ctx.createLinearGradient(0, 0, 0, 400);
      sky.addColorStop(0, '#1c2747');
      sky.addColorStop(0.28, '#473c67');
      sky.addColorStop(0.55, '#aa6079');
      sky.addColorStop(0.76, '#ed9a6e');
      sky.addColorStop(1, '#ffd890');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, 400, 400);

      const sun = ctx.createRadialGradient(252, 252, 4, 252, 252, 145);
      sun.addColorStop(0, 'rgba(255,248,204,.98)');
      sun.addColorStop(0.35, 'rgba(255,224,154,.7)');
      sun.addColorStop(1, 'rgba(255,224,154,0)');
      ctx.fillStyle = sun;
      ctx.fillRect(0, 0, 400, 400);
      ctx.beginPath();
      ctx.arc(252, 252, 44, 0, Math.PI * 2);
      ctx.fillStyle = '#ffe8a8';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(0, 273);
      ctx.quadraticCurveTo(78, 251, 150, 268);
      ctx.quadraticCurveTo(226, 251, 300, 270);
      ctx.quadraticCurveTo(348, 258, 400, 267);
      ctx.lineTo(400, 400);
      ctx.lineTo(0, 400);
      ctx.closePath();
      ctx.fillStyle = '#5d4678';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(0, 299);
      ctx.quadraticCurveTo(88, 274, 172, 293);
      ctx.quadraticCurveTo(242, 279, 306, 293);
      ctx.quadraticCurveTo(354, 283, 400, 292);
      ctx.lineTo(400, 400);
      ctx.lineTo(0, 400);
      ctx.closePath();
      ctx.fillStyle = '#211a34';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(150, 400);
      ctx.quadraticCurveTo(180, 350, 201, 319);
      ctx.quadraticCurveTo(219, 301, 238, 287);
      ctx.lineTo(251, 287);
      ctx.quadraticCurveTo(243, 302, 228, 324);
      ctx.quadraticCurveTo(212, 355, 238, 400);
      ctx.closePath();
      ctx.fillStyle = 'rgba(255,212,148,.62)';
      ctx.fill();

      // 两个人的背影
      ctx.save();
      ctx.translate(184, 364);
      ctx.scale(1.05, 1.05);
      ctx.fillStyle = '#1a1532';
      ctx.beginPath();
      ctx.ellipse(-5, -18, 4.6, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(7, -18, 4.6, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#241c3f';
      ctx.beginPath();
      ctx.ellipse(0, -54, 14, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1a1532';
      ctx.beginPath();
      ctx.arc(0, -81, 12.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#241c3f';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(11, -60);
      ctx.lineTo(22, -44);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(223, 366);
      ctx.fillStyle = '#1a1532';
      ctx.beginPath();
      ctx.ellipse(-5, -12, 4, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(5, -12, 4, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2a2045';
      ctx.beginPath();
      ctx.moveTo(-9, -66);
      ctx.quadraticCurveTo(-13, -53, -19, -24);
      ctx.quadraticCurveTo(-22, -17, -10, -15);
      ctx.lineTo(14, -16);
      ctx.quadraticCurveTo(21, -20, 14, -30);
      ctx.quadraticCurveTo(11, -51, 8, -66);
      ctx.quadraticCurveTo(0, -70, -9, -66);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#1a1532';
      ctx.beginPath();
      ctx.arc(0, -79, 11.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(-5, -70, 10, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#2a2045';
      ctx.lineWidth = 5.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-8, -58);
      ctx.lineTo(-16, -45);
      ctx.stroke();
      ctx.restore();
      ctx.restore();

      // 相纸白边上的字
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#92755d';
      ctx.font = '600 27px "Microsoft YaHei","PingFang SC",sans-serif';
      ctx.fillText('2027，我还想和你一起', 540, 994);

      const size = wish.length <= 12 ? 76 : wish.length <= 18 ? 64 : 54;
      ctx.font = `600 ${size}px "KaiTi","STKaiti","Kaiti SC","Noto Serif SC","SimSun",serif`;
      ctx.fillStyle = '#35241c';
      const lines = wrapCanvasLines(ctx, wish, 744);
      const lineHeight = size * 1.35;
      const startY = 1102 - ((lines.length - 1) * lineHeight) / 2;
      lines.forEach((line, index) => ctx.fillText(line, 540, startY + index * lineHeight));

      ctx.fillStyle = '#92755d';
      ctx.font = '500 27px "Noto Serif SC","Songti SC","SimSun",serif';
      ctx.fillText('小王 & 雨欣 · 2027', 540, 1224);

      setWishHint('正在保存这张照片…', '');
      canvas.toBlob((blob) => {
        if (!blob) {
          setWishHint('这张照片没保存成功，可以截图留存。', 'error');
          return;
        }
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = '显影-我们的2027.png';
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1500);
        setWishHint('已保存为「显影-我们的2027.png」。', 'saved');
        live.textContent = '照片已保存。';
      }, 'image/png');
    } catch (error) {
      setWishHint('这张照片没保存成功，可以截图留存。', 'error');
    }
  }

  /* ---------- 渲染 ---------- */

  function mount(html, nextView, title) {
    stopCountdown();
    window.clearTimeout(developTimer);
    developing = false;
    view = nextView;
    stage.innerHTML = html;
    stage.dataset.view = nextView;
    stage.classList.remove('view-enter');
    void stage.offsetWidth;
    stage.classList.add('view-enter');
    if (title) document.title = title;
    updateChrome();
    window.scrollTo(0, 0);
    stage.focus({ preventScroll: true });
  }

  function renderCover() {
    chapterIndex = 0;
    photoIndex = -1;
    applyTheme(COVER_THEME);
    mount(coverTemplate(), 'cover', '显影 · 给雨欣的一卷照片');
  }

  function renderChapterIntro(index = chapterIndex) {
    chapterIndex = index;
    photoIndex = -1;
    const chapter = currentChapter();
    applyTheme(chapter.theme);
    mount(chapterIntroTemplate(chapter), 'intro', `${chapter.label} ${chapter.title} · 显影`);
  }

  function renderPhoto(index) {
    const chapter = currentChapter();
    if (!Number.isInteger(index) || index < 0 || index >= chapter.photos.length) return;
    photoIndex = index;
    const photo = chapter.photos[index];
    const revealed = index < getUnlocked(chapter);
    applyTheme(photo.theme || chapter.theme);
    mount(photoTemplate(chapter, photo, index, revealed), 'photo', `第 ${photo.no} 张 · ${photo.title} · 显影`);
  }

  function renderChapterEnd(index = chapterIndex) {
    chapterIndex = index;
    photoIndex = -1;
    const chapter = currentChapter();
    applyTheme(chapter.theme);
    mount(chapterEndTemplate(chapter), 'end', `${chapter.label} · 显影完毕 · 显影`);
  }

  function renderPhotoWall() {
    chapterIndex = CHAPTERS.length - 1;
    photoIndex = -1;
    applyTheme(WALL_THEME);
    mount(photoWallTemplate(), 'wall', '我们的照片墙 · 显影');
  }

  function renderFinal() {
    chapterIndex = CHAPTERS.length - 1;
    photoIndex = -1;
    applyTheme(FINAL_THEME);
    mount(finalTemplate(), 'final', '下一张，2027 · 显影');
    startCountdown();
  }

  function updateChrome() {
    if (view === 'cover') {
      progressEl.innerHTML = '<span class="progress-title">OUR LITTLE FILM · 2027</span>';
      progressEl.setAttribute('aria-label', '');
      topMeta.textContent = 'FOR 欣欣 · 2027';
      return;
    }
    if (view === 'final') {
      progressEl.innerHTML = '<span class="progress-title">NEXT FRAME · 2027</span>';
      progressEl.setAttribute('aria-label', '');
      topMeta.textContent = '2027';
      return;
    }
    if (view === 'wall') {
      progressEl.innerHTML = `<span class="progress-title">OUR PHOTO WALL · ${WALL_IMAGES.length}</span>`;
      progressEl.setAttribute('aria-label', '');
      topMeta.textContent = 'OUR HEART';
      return;
    }

    const chapter = currentChapter();
    const unlocked = getUnlocked(chapter);
    const frontier = Math.min(unlocked, chapter.photos.length - 1);
    const dots = chapter.photos
      .map((photo, index) => {
        const done = index < unlocked;
        const current = view === 'photo' && index === photoIndex;
        const enabled = index <= frontier;
        const stateText = done ? '已显影' : index === unlocked ? '待显影' : '尚未解锁';
        return `<button class="dot${done ? ' done' : ''}${current ? ' current' : ''}" type="button" data-index="${index}" aria-label="第 ${photo.no} 张《${photo.title}》，${stateText}"${enabled ? '' : ' disabled'}${current ? ' aria-current="page"' : ''}></button>`;
      })
      .join('');

    progressEl.innerHTML = dots;
    progressEl.setAttribute('aria-label', `本章进度：已显影 ${unlocked} / ${chapter.photos.length} 张`);
    if (view === 'photo') {
      topMeta.textContent = `${pad2(photoIndex + 1)} / ${pad2(chapter.photos.length)}`;
    } else if (view === 'end') {
      topMeta.textContent = `${chapter.label} · 完`;
    } else {
      topMeta.textContent = `CHAPTER ${chapter.number}`;
    }
  }

  /* ---------- 交互 ---------- */

  function handleOpen() {
    const resume = getCoverAction();
    if (resume.kind === 'intro') {
      renderChapterIntro(resume.chapter);
    } else if (resume.kind === 'wall') {
      renderPhotoWall();
    } else if (resume.kind === 'final') {
      chapterIndex = CHAPTERS.length - 1;
      renderFinal();
    } else {
      chapterIndex = resume.chapter;
      renderPhoto(resume.index);
    }
  }

  function goNext() {
    if (view !== 'photo' || developing) return;
    const chapter = currentChapter();
    if (photoIndex < chapter.photos.length - 1) {
      renderPhoto(photoIndex + 1);
    } else {
      renderChapterEnd();
    }
  }

  function goPrev() {
    if (view !== 'photo' || developing) return;
    if (photoIndex > 0) {
      renderPhoto(photoIndex - 1);
    } else {
      renderChapterIntro();
    }
  }

  function fireFlash() {
    flash.classList.remove('go');
    void flash.offsetWidth;
    flash.classList.add('go');
  }

  function startDevelop() {
    if (view !== 'photo' || developing) return;
    const root = stage.querySelector('.photo-view');
    if (!root || root.classList.contains('is-revealed')) return;

    const chapter = currentChapter();
    const photo = chapter.photos[photoIndex];
    const index = photoIndex;
    const isLast = index === chapter.photos.length - 1;

    developing = true;
    root.classList.add('developing');

    const actionButton = stage.querySelector('#photoAction');
    if (actionButton) {
      actionButton.dataset.action = 'wait';
      actionButton.setAttribute('aria-disabled', 'true');
      actionButton.classList.add('is-busy');
      actionButton.innerHTML = '正在显影<span class="btn-icon" aria-hidden="true">◌</span>';
    }
    const trigger = stage.querySelector('.photo-trigger');
    if (trigger) trigger.setAttribute('aria-label', '照片正在显影');

    fireFlash();
    const wait = reduceMotion.matches ? 420 : 2800;
    window.clearTimeout(developTimer);
    developTimer = window.setTimeout(() => {
      if (view !== 'photo' || photoIndex !== index || !root.isConnected) return;
      developing = false;
      state.progress[chapter.id] = Math.max(getUnlocked(chapter), index + 1);
      persist();

      root.classList.add('is-revealed');
      root.classList.remove('developing');
      updateChrome();

      if (actionButton) {
        actionButton.dataset.action = 'next';
        actionButton.removeAttribute('aria-disabled');
        actionButton.classList.remove('is-busy');
        actionButton.innerHTML = `${isLast ? '翻到这一章的结尾' : '翻到下一张'}<span class="btn-icon" aria-hidden="true">→</span>`;
      }
      if (trigger) trigger.setAttribute('aria-label', '轻点照片，翻到背面');
      const hint = stage.querySelector('.flip-hint');
      if (hint) hint.textContent = '轻点照片，翻到背面';
      live.textContent = `第 ${photo.no} 张《${photo.title}》已经显影。`;
    }, wait);
  }

  function toggleFlip() {
    if (view !== 'photo' || developing) return;
    const root = stage.querySelector('.photo-view');
    const trigger = stage.querySelector('.photo-trigger');
    if (!root || !trigger || !root.classList.contains('is-revealed')) return;
    const flipped = trigger.classList.toggle('flipped');
    trigger.setAttribute('aria-pressed', flipped ? 'true' : 'false');
    trigger.setAttribute('aria-label', flipped ? '轻点照片，翻回正面' : '轻点照片，翻到背面');
    const hint = stage.querySelector('.flip-hint');
    if (hint) hint.textContent = flipped ? '轻点照片，翻回正面' : '轻点照片，翻到背面';
    live.textContent = flipped ? '已翻到照片背面。' : '已翻回照片正面。';
  }

  function handlePhotoPress() {
    if (view !== 'photo' || developing) return;
    const root = stage.querySelector('.photo-view');
    if (!root) return;
    if (!root.classList.contains('is-revealed')) {
      startDevelop();
    } else {
      toggleFlip();
    }
  }

  function handleStageClick(event) {
    const target = event.target.closest('[data-action]');
    if (!target || !stage.contains(target)) return;
    switch (target.dataset.action) {
      case 'open':
        handleOpen();
        break;
      case 'jump-chapter': {
        const index = Number(target.dataset.chapter);
        if (Number.isInteger(index) && index >= 0 && index < CHAPTERS.length) {
          renderChapterIntro(index);
        }
        break;
      }
      case 'enter-chapter':
        renderPhoto(0);
        break;
      case 'develop':
        startDevelop();
        break;
      case 'next':
        goNext();
        break;
      case 'prev':
        goPrev();
        break;
      case 'photo':
        handlePhotoPress();
        break;
      case 'replay-chapter':
        renderChapterIntro();
        break;
      case 'next-chapter':
        if (chapterIndex + 1 < CHAPTERS.length) {
          renderChapterIntro(chapterIndex + 1);
        }
        break;
      case 'wall':
        renderPhotoWall();
        break;
      case 'final':
        renderFinal();
        break;
      case 'wish-idea': {
        const idea = target.dataset.wish || '';
        const input = document.getElementById('wishInput');
        if (input) {
          input.value = idea;
          input.focus();
          input.setSelectionRange(input.value.length, input.value.length);
        }
        setWishHint('写下心里想的那一句，再收进相纸。', '');
        break;
      }
      case 'download-card':
        downloadWishCard();
        break;
      case 'replay-film':
        renderChapterIntro(0);
        break;
      case 'cover':
        renderCover();
        break;
      case 'reset':
        if (window.confirm('要清空所有已显影的阅读记录和已经写下的愿望，从第一章重新开始吗？')) {
          state = { version: 1, progress: {}, wish: '', music: state.music !== false };
          persist();
          renderCover();
        }
        break;
      case 'wait':
      default:
        break;
    }
  }

  function handleProgressClick(event) {
    const dot = event.target.closest('.dot');
    if (!dot || dot.disabled) return;
    const index = Number(dot.dataset.index);
    if (!Number.isInteger(index)) return;
    if (view === 'cover') {
      renderChapterIntro(0);
    }
    renderPhoto(index);
  }

  function handleKeydown(event) {
    if (view !== 'photo' || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea') return;
    const revealed = Boolean(stage.querySelector('.photo-view.is-revealed'));
    if (event.key === 'ArrowRight') {
      if (revealed && !developing) {
        event.preventDefault();
        goNext();
      }
    } else if (event.key === 'ArrowLeft') {
      if (!developing) {
        event.preventDefault();
        goPrev();
      }
    } else if (event.key === 'f' || event.key === 'F') {
      if (revealed && !developing) {
        event.preventDefault();
        toggleFlip();
      }
    }
  }

  brandBtn.addEventListener('click', renderCover);
  progressEl.addEventListener('click', handleProgressClick);
  stage.addEventListener('click', handleStageClick);
  stage.addEventListener('submit', handleWishSubmit);
  document.addEventListener('keydown', handleKeydown);

  setupMusic();
  renderCover();
})();
