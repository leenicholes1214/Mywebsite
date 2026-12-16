/* ==========================================================================
   NICHOLES LEE — ANALOG FILM VIEWFINDER, LAB & CREATOR
   Real Canvas 2D Camera × Film Emulation Engine, Halation, A/B Compare,
   Film Field Guide, Create-Your-Own-Analog Studio & 2.2x Optical Loupe
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. FOUR ICONIC CAMERAS (OPTICS, FORMAT & PERSONALITY)
     ------------------------------------------------------------------------ */
  const CAMERAS = {
    h35n: {
      id: 'h35n',
      name: 'Kodak Ektar H35N',
      short: 'Kodak H35N',
      format: 'half',
      formatLabel: { en: 'HALF-FRAME · 72 EXP', zh: '半格相機 · 72 張' },
      lens: '22MM f/8 COATED GLASS · STAR FILTER',
      aperture: 'f/8',
      shutter: '1/100',
      focusMode: '● ZONE',
      signature: {
        en: 'Half-frame diptych + 4-pt star glints & organic vignette',
        zh: '半格雙聯構圖＋四角暗角＋星芒高光'
      },
      desc: {
        en: 'Splits each 35mm frame into two vertical 3:4 images joined by a black septum. Its 22mm f/8 glass element adds playful edge vignette and subtle 4-point star flares on bright night lights.',
        zh: '把每一格 35mm 底片一分為二，拍出帶中縫黑線的直幅雙聯畫面；22mm f/8 鍍膜鏡片帶來迷人暗角與細膩四角星芒高光。'
      },
      optics: { vignette: 0.4, contrastMul: 1.02, bloom: 0.08, starFilter: true, flashPop: 0.0 }
    },
    mju2: {
      id: 'mju2',
      name: 'Olympus mju II',
      short: 'Olympus mju II',
      format: 'full',
      formatLabel: { en: '35MM FULL-FRAME', zh: '35MM 全格隨身機' },
      lens: '35MM f/2.8 PRIME · AUTOFOCUS',
      aperture: 'f/2.8',
      shutter: '1/125',
      focusMode: '● AF',
      signature: {
        en: 'Razor-sharp 35mm f/2.8 prime + punchy center pop',
        zh: '銳利 35mm f/2.8 定焦＋通透微反差'
      },
      desc: {
        en: 'The cult-classic weatherproof pocket compact. Its 4-element 35mm f/2.8 lens delivers crisp micro-contrast, clean edge sharpness, and a lively, punchy pop ideal for candid street moments.',
        zh: '備受推崇的口袋級經典傻瓜機。四片式 35mm f/2.8 鏡頭銳利通透、反差鮮明，極適合抓拍直覺式的街頭瞬間。'
      },
      optics: { vignette: 0.22, contrastMul: 1.07, bloom: 0.03, starFilter: false, flashPop: 0.08 }
    },
    bigmini: {
      id: 'bigmini',
      name: 'Konica Big Mini / T Scope',
      short: 'Big Mini / T Scope',
      format: 'full',
      formatLabel: { en: '35MM STREET COMPACT', zh: '35MM 復古隨身機' },
      lens: '35MM f/3.5 TESSAR · RETRO BLOOM',
      aperture: 'f/3.5',
      shutter: '1/90',
      focusMode: '● AF',
      signature: {
        en: 'Tender highlight bloom + gentle vintage softness',
        zh: '溫柔高光柔暈＋懷舊日系微暖質感'
      },
      desc: {
        en: 'Beloved by Japanese diary photographers for its understated, poetic rendering—gently blooming afternoon highlights, soft shadow transitions, and an unhurried nostalgic feel.',
        zh: '深受日系私寫真攝影師喜愛的口袋街拍機，高光帶一絲柔潤光暈、暗部過渡自然柔和，特別適合記錄慢節奏日常。'
      },
      optics: { vignette: 0.28, contrastMul: 0.96, bloom: 0.16, starFilter: false, flashPop: 0.02 }
    },
    m6: {
      id: 'm6',
      name: 'Leica M6 / Nikon FM2',
      short: 'Leica M6 / FM2',
      format: 'full',
      formatLabel: { en: '35MM MECHANICAL', zh: '35MM 機械手動機' },
      lens: '50MM f/1.4 PRIME · MANUAL FOCUS',
      aperture: 'f/2.0',
      shutter: '1/250',
      focusMode: '● MF',
      signature: {
        en: 'Pure optical clarity + classical shadow roll-off',
        zh: '純淨光學解像＋經典柔順暗部過渡'
      },
      desc: {
        en: 'All-mechanical precision paired with fast 50mm multi-coated glass. Delivers balanced optical clarity, refined highlight roll-off, and faithful rendering that lets the film chemistry take center stage.',
        zh: '全機械結構配搭 50mm 大光圈多層鍍膜鏡頭，影像純淨立體、高光層次細膩，完整展現每款菲林原本的化學魅力。'
      },
      optics: { vignette: 0.17, contrastMul: 1.04, bloom: 0.02, starFilter: false, flashPop: 0.0 }
    }
  };

  const CAMERA_ORDER = ['h35n', 'mju2', 'bigmini', 'm6'];

  /* ------------------------------------------------------------------------
     2. SIX SIGNATURE FILM STOCKS (+ RAW) & SPECIAL FEATURES
     ------------------------------------------------------------------------ */
  const STOCKS = {
    original: {
      id: 'original',
      code: { en: 'RAW', zh: '原片' },
      name: { en: 'Original Scan (RAW)', zh: '沖印室原片（基準）' },
      iso: 'AUTO',
      dx: 'RAW',
      process: 'FRONTIER SCAN',
      rebate: 'LAB SCAN  ·  NEUTRAL PROFILE  ·  35MM',
      band: 'linear-gradient(90deg, #9f988c, #5e584e)',
      swatchClass: 'swatch-original',
      palette: ['#22201e', '#6f6960', '#c7c0b4', '#efe9de'],
      meters: { grain: 20, contrast: 50, latitude: 70 },
      specialTitle: { en: 'Unaltered Baseline Reference', zh: '無套用濾鏡的原始參考' },
      specialDesc: {
        en: 'Clean neutral lab scan used as the reference baseline to judge how each film emulsion shifts color, halation, and grain.',
        zh: '未疊加任何菲林模擬的原片基準，方便在 A/B 對照中直接觀察每款菲林的色偏、紅暈與顆粒變化。'
      },
      bestLight: { en: 'Reference Baseline', zh: '基準對照' },
      bestCamera: { en: 'Any Body', zh: '任何機身' },
      chemistry: {
        rMul: 1, gMul: 1, bMul: 1,
        rOff: 0, gOff: 0, bOff: 0,
        shR: 0, shG: 0, shB: 0,
        hiR: 0, hiG: 0, hiB: 0,
        contrast: 1.0, sat: 1.0, blackLift: 0,
        grain: 0, bw: false, halation: 0
      }
    },
    gold200: {
      id: 'gold200',
      code: { en: 'GOLD 200', zh: 'GOLD 200' },
      name: { en: 'Kodak Gold 200', zh: 'Kodak Gold 200' },
      iso: 'ISO 200',
      dx: 'DX 200',
      process: 'C-41 COLOR NEGATIVE',
      rebate: 'KODAK GOLD 200  ·  5063  ·  SAFETY FILM',
      band: 'linear-gradient(90deg, #e5a832, #c46a1c)',
      swatchClass: 'swatch-gold200',
      palette: ['#3a2819', '#9b6b33', '#e6b85c', '#fbf0cc'],
      meters: { grain: 52, contrast: 64, latitude: 76 },
      specialTitle: { en: 'Golden-Hour Amber Nostalgia', zh: '招牌暖金琥珀與懷舊日光感' },
      specialDesc: {
        en: 'Pushes warm yellows, honeyed reds, and sunlit highlights into an unmistakable nostalgic glow—turning ordinary afternoons and seaside walks into instant memories.',
        zh: '偏重暖黃、蜂蜜橘紅與溫潤日照高光，把平凡的午後街道、茶餐廳與海邊散步瞬間鍍上一層懷舊電影記憶色。'
      },
      bestLight: { en: 'Bright Daylight & Golden Hour', zh: '晴朗日光・黃昏魔幻時刻' },
      bestCamera: { en: 'Kodak H35N · Big Mini', zh: 'Kodak H35N・Big Mini' },
      chemistry: {
        rMul: 1.08, gMul: 1.02, bMul: 0.90,
        rOff: 10, gOff: 4, bOff: -10,
        shR: 9, shG: 4, shB: -5,
        hiR: 12, hiG: 6, hiB: -12,
        contrast: 1.06, sat: 1.16, blackLift: 7,
        grain: 14, bw: false, halation: 0.08
      }
    },
    portra400: {
      id: 'portra400',
      code: { en: 'PORTRA 400', zh: 'PORTRA 400' },
      name: { en: 'Kodak Portra 400', zh: 'Kodak Portra 400' },
      iso: 'ISO 400',
      dx: 'DX 400',
      process: 'C-41 PROFESSIONAL',
      rebate: 'KODAK PORTRA 400  ·  6031  ·  FINE GRAIN',
      band: 'linear-gradient(90deg, #e6bfa3, #b58468)',
      swatchClass: 'swatch-portra400',
      palette: ['#3d3430', '#a78674', '#e8cbb6', '#faf4ec'],
      meters: { grain: 38, contrast: 44, latitude: 96 },
      specialTitle: { en: 'Legendary +3 EV Overexposure Latitude', zh: '傳奇級 +3 EV 寬容度與柔和粉調' },
      specialDesc: {
        en: 'Engineered with ultra-smooth highlight roll-off and true-to-life skin tones. Overexposing by 1–2 stops unlocks airy pastel skies, creamy shadows, and zero harsh clipping.',
        zh: '極致柔順的高光滾落與自然膚色還原；即使過曝 1 至 2 級也不易死白，反而會呈現輕盈粉嫩的天色與奶油般柔和暗部。'
      },
      bestLight: { en: 'Soft Overcast, Portraits & Dusk Roads', zh: '柔光陰天・人像・暮色公路' },
      bestCamera: { en: 'Leica M6 · Olympus mju II', zh: 'Leica M6・Olympus mju II' },
      chemistry: {
        rMul: 1.04, gMul: 1.01, bMul: 0.97,
        rOff: 8, gOff: 5, bOff: 2,
        shR: 6, shG: 5, shB: 3,
        hiR: 9, hiG: 6, hiB: 0,
        contrast: 0.94, sat: 0.95, blackLift: 12,
        grain: 11, bw: false, halation: 0.05
      }
    },
    cinestill800t: {
      id: 'cinestill800t',
      code: { en: '800T', zh: '800T' },
      name: { en: 'CineStill 800T', zh: 'CineStill 800T' },
      iso: 'ISO 800',
      dx: 'DX 800',
      process: 'C-41 TUNGSTEN CINEMA',
      rebate: 'CINESTILL 800T  ·  TUNGSTEN  ·  ECN-2 / C-41',
      band: 'linear-gradient(90deg, #2d7fa3, #d9432b)',
      swatchClass: 'swatch-cinestill800t',
      palette: ['#132735', '#2c6882', '#d94d34', '#f7c58c'],
      meters: { grain: 74, contrast: 76, latitude: 72 },
      specialTitle: { en: 'Remjet Removal & Crimson Red Halation', zh: '去碳層工藝獨有的霓虹紅暈（Halation）' },
      specialDesc: {
        en: 'Spool-converted from Kodak Vision3 500T motion-picture film with its black anti-halation remjet layer stripped away—causing bright streetlights and neon signs to bloom with a signature fiery red halo against cool cyan night shadows.',
        zh: '由 Kodak Vision3 500T 電影底片去除防光暈碳層改製而成；強光穿透底片反彈形成標誌性的熾熱紅暈，配搭冷調青藍夜色，是香港夜景絕配。'
      },
      bestLight: { en: 'Neon Nights, Blue Hour & Tungsten Lamps', zh: '霓虹夜景・藍調時分・鎢絲燈光' },
      bestCamera: { en: 'Olympus mju II · Leica M6', zh: 'Olympus mju II・Leica M6' },
      chemistry: {
        rMul: 0.96, gMul: 1.01, bMul: 1.12,
        rOff: -6, gOff: 0, bOff: 12,
        shR: -14, shG: 3, shB: 22,
        hiR: 16, hiG: 2, hiB: -8,
        contrast: 1.10, sat: 1.12, blackLift: 4,
        grain: 18, bw: false, halation: 0.85
      }
    },
    superia400: {
      id: 'superia400',
      code: { en: 'SUPERIA 400', zh: 'SUPERIA 400' },
      name: { en: 'Fujifilm Superia 400', zh: 'Fujifilm Superia 400' },
      iso: 'ISO 400',
      dx: 'DX 400',
      process: 'C-41 4TH COLOR LAYER',
      rebate: 'FUJI SUPERIA X-TRA 400  ·  CN-16 / C-41',
      band: 'linear-gradient(90deg, #2d8a63, #8f4787)',
      swatchClass: 'swatch-superia400',
      palette: ['#183129', '#3b7c63', '#a66292', '#e4ede6'],
      meters: { grain: 64, contrast: 72, latitude: 74 },
      specialTitle: { en: '4th Color Layer Emerald-Green Shadows', zh: '第四層感光乳劑：冷冽翡翠綠暗部' },
      specialDesc: {
        en: 'Fujifilm’s famous extra cyan-sensitive emulsion layer tames harsh fluorescent indoor lighting while infusing shadows with unmistakable cool emerald-green and subtle magenta-pink highlights.',
        zh: '富士獨創第四層青色感光層能平衡日光燈偏色，同時替暗部注入極具辨識度的冷冽翡翠綠，與微帶紫紅的高光交織出濃烈日系街頭味。'
      },
      bestLight: { en: 'Rainy Streets, Convenience Stores & Mixed Light', zh: '雨後街景・便利店日光燈・陰天街拍' },
      bestCamera: { en: 'Konica Big Mini · Kodak H35N', zh: 'Konica Big Mini・Kodak H35N' },
      chemistry: {
        rMul: 0.96, gMul: 1.06, bMul: 1.03,
        rOff: -4, gOff: 6, bOff: 2,
        shR: -12, shG: 16, shB: 6,
        hiR: 9, hiG: -2, hiB: 8,
        contrast: 1.08, sat: 1.08, blackLift: 6,
        grain: 16, bw: false, halation: 0.06
      }
    },
    hp5: {
      id: 'hp5',
      code: { en: 'HP5 B&W', zh: 'HP5 黑白' },
      name: { en: 'Ilford HP5 Plus 400', zh: 'Ilford HP5 Plus 400 黑白' },
      iso: 'ISO 400',
      dx: 'DX 400',
      process: 'BLACK & WHITE SILVER',
      rebate: 'ILFORD HP5 PLUS 400  ·  PAN  ·  B&W',
      band: 'linear-gradient(90deg, #d8d4cc, #2a2826)',
      swatchClass: 'swatch-hp5',
      palette: ['#121212', '#4c4a47', '#9c9891', '#ece8df'],
      meters: { grain: 82, contrast: 80, latitude: 92 },
      specialTitle: { en: 'Classic Silver Grain & Push-Processing Legend', zh: '經典銀鹽粗顆粒與超強迫沖實力' },
      specialDesc: {
        en: 'A beloved British documentary monochrome stock. Strips away color distraction into tactile silver-halide grain, luminous grays, and effortless push-processing up to ISO 1600 or 3200.',
        zh: '紀實與街頭攝影師最信賴的英倫黑白底片。抽離色彩干擾，留下富有觸感的銀鹽顆粒與飽滿灰階，可輕鬆迫沖至 ISO 1600 甚至 3200。'
      },
      bestLight: { en: 'Harsh Sun Shadows, Rain & Street Geometry', zh: '強烈光影・雨天・建築幾何線條' },
      bestCamera: { en: 'Leica M6 · Olympus mju II', zh: 'Leica M6・Olympus mju II' },
      chemistry: {
        rMul: 1, gMul: 1, bMul: 1,
        rOff: 0, gOff: 0, bOff: 0,
        shR: 0, shG: 0, shB: 0,
        hiR: 0, hiG: 0, hiB: 0,
        contrast: 1.24, sat: 0, blackLift: 6,
        grain: 23, bw: true, halation: 0
      }
    },
    ektar100: {
      id: 'ektar100',
      code: { en: 'EKTAR 100', zh: 'EKTAR 100' },
      name: { en: 'Kodak Ektar 100', zh: 'Kodak Ektar 100' },
      iso: 'ISO 100',
      dx: 'DX 100',
      process: 'C-41 ULTRA-FINE',
      rebate: 'KODAK EKTAR 100  ·  ULTRA FINE GRAIN',
      band: 'linear-gradient(90deg, #d63529, #1f6cb0)',
      swatchClass: 'swatch-ektar100',
      palette: ['#182d46', '#c83428', '#e59a32', '#dbeeff'],
      meters: { grain: 16, contrast: 86, latitude: 54 },
      specialTitle: { en: 'World’s Finest Grain & Slide-Like Punch', zh: '世界最細膩負片顆粒與正片級濃烈色彩' },
      specialDesc: {
        en: 'Built with Kodak Vision cinema T-Grain technology for razor-clean scans, electric crimson reds, deep azure coastlines, and dramatic contrast—like slide film with negative convenience.',
        zh: '採用電影級微粒技術，帶來幾乎看不見顆粒的極致銳利掃描表現；朱紅與鈷藍飽和度極高，擁有媲美正片（反轉片）的鮮明張力。'
      },
      bestLight: { en: 'Full Sun, Coastlines & Vivid Architecture', zh: '充沛陽光・海岸風光・色彩鮮明建築' },
      bestCamera: { en: 'Leica M6 · Olympus mju II', zh: 'Leica M6・Olympus mju II' },
      chemistry: {
        rMul: 1.10, gMul: 1.00, bMul: 1.06,
        rOff: 4, gOff: -3, bOff: 2,
        shR: -4, shG: -2, shB: 8,
        hiR: 8, hiG: 2, hiB: 4,
        contrast: 1.15, sat: 1.32, blackLift: 0,
        grain: 7, bw: false, halation: 0.04
      }
    }
  };

  const STOCK_ORDER = ['original', 'gold200', 'portra400', 'cinestill800t', 'superia400', 'hp5', 'ektar100'];
  const FILM_GUIDE_ORDER = ['gold200', 'portra400', 'cinestill800t', 'superia400', 'hp5', 'ektar100'];

  /* ------------------------------------------------------------------------
     3. CURATED SAMPLE ROLL (NICHOLES LEE)
     ------------------------------------------------------------------------ */
  const FRAMES = [
    {
      id: 'frame-01',
      expNum: 1,
      code: '01A',
      rebateCode: '▲ 01A',
      format: 'full',
      categories: ['full', 'hk'],
      images: ['assets/photos/hk-tram-dusk.jpg'],
      recommendedCamera: 'mju2',
      recommendedStock: 'cinestill800t',
      nativeStock: 'CineStill 800T',
      ev: 0,
      evLabel: '+0.3 EV',
      date: { en: 'NOV 2025', zh: '2025 年 11 月' },
      location: { en: 'Wan Chai, Hong Kong', zh: '香港灣仔・軒尼詩道' },
      locationShort: { en: 'WAN CHAI, HONG KONG', zh: '香港灣仔' },
      title: { en: 'Hennessy Road Blue Hour', zh: '軒尼詩道的藍調電車' },
      story: {
        en: 'A forest-green double-decker tram gliding between tungsten shopfronts just as cobalt dusk settles over Hong Kong Island. Ideal for testing CineStill 800T red halation vs. Superia 400 emerald street tones.',
        zh: '暮色剛落，墨綠色雙層電車滑過灣仔鎢絲燈影之間。這張場景最適合測試 CineStill 800T 的路燈紅暈與 Superia 400 的翡翠街頭色調。'
      }
    },
    {
      id: 'frame-02',
      expNum: 2,
      code: '02A / 02B',
      rebateCode: '▲ 02A·B',
      format: 'half',
      categories: ['half', 'hk'],
      images: ['assets/photos/hf-morning-tea.jpg', 'assets/photos/hf-ferry-wake.jpg'],
      recommendedCamera: 'h35n',
      recommendedStock: 'gold200',
      nativeStock: 'Kodak Gold 200',
      ev: 0,
      evLabel: '0.0 EV',
      date: { en: 'DEC 2025', zh: '2025 年 12 月' },
      location: { en: 'Sheung Wan → Victoria Harbour', zh: '香港上環 → 維多利亞港' },
      locationShort: { en: 'VICTORIA HARBOUR, HK', zh: '香港維多利亞港' },
      title: { en: 'Morning Milk Tea & Harbour Wake', zh: '晨光奶茶與維港水紋' },
      story: {
        en: 'A classic Kodak Ektar H35N half-frame diptych: Venetian-blind sunlight over buttered toast paired directly with emerald ripples from the Star Ferry twenty minutes later.',
        zh: '經典 Kodak Ektar H35N 半格雙聯：左邊是茶記百葉簾下的暖陽奶茶多士，右邊接上二十分鐘後天星小輪的翡翠水紋。'
      }
    },
    {
      id: 'frame-03',
      expNum: 3,
      code: '03A',
      rebateCode: '▲ 03A',
      format: 'full',
      categories: ['full', 'hk'],
      images: ['assets/photos/tai-o-golden.jpg'],
      recommendedCamera: 'bigmini',
      recommendedStock: 'gold200',
      nativeStock: 'Kodak Gold 200',
      ev: 1,
      evLabel: '+0.7 EV',
      date: { en: 'OCT 2025', zh: '2025 年 10 月' },
      location: { en: 'Tai O, Lantau Island', zh: '香港大嶼山・大澳' },
      locationShort: { en: 'TAI O, HONG KONG', zh: '香港大澳' },
      title: { en: 'Golden Tide Along Stilt Houses', zh: '大澳棚屋的金色潮汐' },
      story: {
        en: 'Late autumn afternoon light turning the tidal channel into hammered brass—a great daylight test for comparing Kodak Gold 200 warmth against Ektar 100 saturation and Portra 400 softness.',
        zh: '秋末斜陽把大澳水道染成溫潤古銅色；最能看出 Kodak Gold 200 的暖金韻味、Ektar 100 的濃烈飽和與 Portra 400 的柔光過渡。'
      }
    },
    {
      id: 'frame-04',
      expNum: 4,
      code: '04A / 04B',
      rebateCode: '▲ 04A·B',
      format: 'half',
      categories: ['half', 'hk'],
      images: ['assets/photos/hf-neon-alley.jpg', 'assets/photos/hf-tong-lau.jpg'],
      recommendedCamera: 'h35n',
      recommendedStock: 'superia400',
      nativeStock: 'Fujifilm Superia 400',
      ev: -1,
      evLabel: '−0.3 EV',
      date: { en: 'JAN 2026', zh: '2026 年 1 月' },
      location: { en: 'Sham Shui Po & Kowloon City', zh: '香港深水埗及九龍城' },
      locationShort: { en: 'KOWLOON, HONG KONG', zh: '香港九龍' },
      title: { en: 'Rain Alley & Sunlit Mint Balcony', zh: '雨夜後巷與薄荷綠唐樓' },
      story: {
        en: 'A half-frame night-and-day contrast study across Kowloon: rain-slicked alley reflections beside afternoon shadows grazing weathered pastel tong lau ironwork.',
        zh: '跨越晝夜的九龍半格對照：深水埗微雨夜巷的反光柏油，並列九龍城午後掠過薄荷綠舊唐樓鐵花的暖陽。'
      }
    },
    {
      id: 'frame-05',
      expNum: 5,
      code: '05A',
      rebateCode: '▲ 05A',
      format: 'full',
      categories: ['full', 'hk', 'travel'],
      images: ['assets/photos/sai-kung-stars.jpg'],
      recommendedCamera: 'm6',
      recommendedStock: 'cinestill800t',
      nativeStock: 'CineStill 800T',
      ev: -1,
      evLabel: '−1.0 EV',
      date: { en: 'DEC 2025', zh: '2025 年 12 月' },
      location: { en: 'High Island East Dam, Sai Kung', zh: '香港西貢・萬宜水庫東壩' },
      locationShort: { en: 'SAI KUNG, HONG KONG', zh: '香港西貢' },
      title: { en: 'Winter Stars Over East Dam', zh: '萬宜東壩的冬夜星塵' },
      story: {
        en: 'Long-exposure hexagonal volcanic rock columns beneath crisp winter starlight—demonstrating deep night shadow separation on CineStill 800T and Ilford HP5 monochrome.',
        zh: '長曝下的六角火山岩柱與冬夜星塵，展示 CineStill 800T 的深藍暗空層次與 Ilford HP5 黑白夜拍質感。'
      }
    },
    {
      id: 'frame-06',
      expNum: 6,
      code: '06A',
      rebateCode: '▲ 06A',
      format: 'full',
      categories: ['full', 'travel'],
      images: ['assets/photos/fuji-highway.jpg'],
      recommendedCamera: 'm6',
      recommendedStock: 'portra400',
      nativeStock: 'Kodak Portra 400',
      ev: 0,
      evLabel: '0.0 EV',
      date: { en: 'DEC 2026', zh: '2026 年 12 月' },
      location: { en: 'Lake Yamanaka Road, Yamanashi', zh: '日本山梨・山中湖畔公路' },
      locationShort: { en: 'YAMANASHI, JAPAN', zh: '日本山梨縣' },
      title: { en: 'Alpenglow Along Lake Yamanaka', zh: '山中湖畔的暮色公路' },
      story: {
        en: 'Pastel winter twilight kissing snow-capped Mount Fuji through dark cedar trees—showcasing Portra 400’s creamy highlight latitude and Ektar 100’s crisp alpine color.',
        zh: '粉紫冬日暮色輕吻富士山雪頂與杉木林——最能體現 Portra 400 的柔和高光寬容度與 Ektar 100 的清冽色彩。'
      }
    }
  ];

  /* ------------------------------------------------------------------------
     4. BILINGUAL UI DICTIONARY
     ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      'brand.sub': 'ANALOG FILM VIEWFINDER & LAB',
      'nav.demo': 'Viewfinder Lab',
      'nav.compare': 'A/B Compare',
      'nav.guide': 'Film Guide',
      'nav.studio': 'Create Analog',
      'nav.contact': 'Sample Roll',
      'controls.sound': 'Shutter Sound',
      'controls.darkroom': 'Darkroom',
      'controls.lighttable': 'Light Table',
      'hero.eyebrow': '4 CAMERAS × 6 FILM STOCKS · INTERACTIVE DEMONSTRATOR',
      'hero.headline': 'Match a Camera to a Roll of Film',
      'hero.subtitle': 'Load four iconic 35mm and half-frame cameras with six classic emulsions to see how optics and chemistry interact—then create and download your own analog print below.',
      'hero.ctaStudio': 'Create Your Own Analog ↓',
      'hero.ctaGuide': 'Explore Film Features',
      'vf.hudOn': 'HUD: ON',
      'vf.hudOff': 'HUD: OFF',
      'vf.shutter': 'Shutter / Next Scene',
      'vf.loupe': '2.2× Loupe',
      'demo.cameraLabel': '01 · LOAD CAMERA BODY',
      'demo.filmLabel': '02 · LOAD FILM ROLL',
      'demo.sampleScene': 'SAMPLE SCENE',
      'demo.useInStudio': 'Use Pairing in Studio →',
      'pairing.optics': 'CAMERA SIGNATURE',
      'pairing.chemistry': 'FILM SPECIALTY',
      'pairing.bestLight': 'IDEAL LIGHT',
      'compare.eyebrow': 'SIDE-BY-SIDE EMULSION TEST',
      'compare.title': 'A/B Film Stock Split Compare',
      'compare.desc': 'Drag the brass rangefinder divider across the exact same scene to compare shadow tint, highlight warmth, crimson halation, and grain structure between any two stocks.',
      'compare.sideA': 'SIDE A (LEFT)',
      'compare.scene': 'TEST SCENE',
      'compare.sideB': 'SIDE B (RIGHT)',
      'guide.eyebrow': 'EMULSION ENCYCLOPEDIA · 06 STOCKS',
      'guide.title': 'Special Features of Each Film',
      'guide.desc': 'Every film stock carries its own chemical personality—from remjet-removed red halation to 4th-layer emerald shadows. Explore each emulsion’s color palette, grain, latitude, and best camera pairing.',
      'cameras.eyebrow': 'OPTICAL CHARACTER · 04 BODIES',
      'cameras.title': 'How Each Camera Shapes the Frame',
      'studio.eyebrow': 'IN-BROWSER DARKROOM · 100% PRIVATE',
      'studio.title': 'Create Your Own Analog',
      'studio.desc': 'Upload your own photo (or two photos to stitch a Kodak Ektar H35N half-frame diptych), choose any camera and film emulsion, and export a high-resolution JPEG. All rendering runs locally on your device.',
      'studio.step1': '1 · CAMERA BODY',
      'studio.step2': '2 · FILM EMULSION',
      'studio.step3': '3 · YOUR PHOTO(S)',
      'studio.step4': '4 · EXPORT PRINT STYLE',
      'studio.loadSample': 'Use Sample Roll',
      'studio.uploadSingle': 'Click or drop a photo (JPEG / PNG / WebP)',
      'studio.privacyNote': 'Processed 100% locally in your browser',
      'studio.uploadLeft': 'Upload Left Half-Frame',
      'studio.uploadRight': 'Upload Right Half-Frame',
      'studio.borderless': 'Borderless Print',
      'studio.filmFrame': '35mm Film Frame',
      'studio.dateStamp': "Quartz Date Stamp ('26 12 16)",
      'studio.download': 'Download High-Res Analog JPEG',
      'contact.eyebrow': 'CURATED SAMPLE ROLL · NICHOLES LEE',
      'contact.title': '35mm & Half-Frame Contact Sheet',
      'contact.desc': 'Browse the curated Hong Kong and road-trip sample roll powering this lab. Click any frame to load it into the Viewfinder, inspect grain under the 2.2× loupe, or mark selects in red grease pencil.',
      'filter.all': 'All Frames',
      'filter.full': '35mm Full-Frame',
      'filter.half': 'Half-Frame (H35N)',
      'filter.hk': 'Hong Kong',
      'filter.travel': 'Night & Road',
      'layout.strip': 'Film Strip',
      'layout.grid': 'Light-Table Grid',
      'footer.note': 'Analog film demonstrator, emulsion field guide & in-browser 35mm / half-frame creator. Crafted in Hong Kong for film lovers.',
      'footer.shortcuts': 'KEYBOARD',
      'keys.shutter': 'Shutter',
      'keys.advance': 'Next Scene',
      'keys.loupe': 'Loupe',
      'keys.theme': 'Light Table',
      'footer.backTop': 'BACK TO VIEWFINDER ↑',
      'loupe.magnifier': '2.2× Loupe',
      'loupe.select': 'Mark Select',
      'loupe.selected': 'Selected ✓',
      'loupe.hint': 'Move cursor over print to inspect grain & halation with 2.2× optical loupe',
      'loupe.loadVf': 'Load into Viewfinder Lab',
      'loupe.loadStudio': 'Open in Analog Studio',
      'btn.viewfinder': 'Viewfinder',
      'btn.inspect': 'Inspect',
      'guide.specialLabel': 'SIGNATURE FEATURE',
      'guide.paletteLabel': 'COLOR-CAST SIGNATURE',
      'guide.grain': 'GRAIN',
      'guide.contrast': 'CONTRAST',
      'guide.latitude': 'LATITUDE',
      'guide.bestLightLabel': 'Best Light:',
      'guide.bestCamLabel': 'Best Match:',
      'guide.tryVf': 'Test in Viewfinder',
      'guide.tryStudio': 'Create Analog →',
      'exif.camera': 'ACTIVE CAMERA',
      'exif.film': 'ACTIVE FILM',
      'exif.exposure': 'EXPOSURE',
      'exif.format': 'FORMAT',
      'exif.location': 'LOCATION',
      'exif.date': 'DATE'
    },
    zh: {
      'brand.sub': '菲林光學觀景窗與模擬暗房',
      'nav.demo': '觀景窗配對',
      'nav.compare': 'A/B 對照',
      'nav.guide': '菲林特性圖鑑',
      'nav.studio': '自製菲林相',
      'nav.contact': '樣片底片牆',
      'controls.sound': '快門音效',
      'controls.darkroom': '暗房模式',
      'controls.lighttable': '燈箱模式',
      'hero.eyebrow': '4 款經典相機 × 6 款菲林乳劑 · 互動示範實驗室',
      'hero.headline': '為不同相機配搭專屬菲林',
      'hero.subtitle': '自由把 4 款 35mm 與半格相機裝上 6 款經典菲林，即時觀察鏡頭特性與乳劑化學如何互動，並於下方上傳自己的相片製作專屬菲林成品。',
      'hero.ctaStudio': '立即自製菲林相 ↓',
      'hero.ctaGuide': '認識每款菲林特色',
      'vf.hudOn': '觀景標線：開',
      'vf.hudOff': '觀景標線：關',
      'vf.shutter': '按下快門・切換場景',
      'vf.loupe': '2.2× 放大鏡',
      'demo.cameraLabel': '01 · 選擇相機機身',
      'demo.filmLabel': '02 · 裝入菲林卷',
      'demo.sampleScene': '示範場景',
      'demo.useInStudio': '用此配搭自製相片 →',
      'pairing.optics': '機身光學特色',
      'pairing.chemistry': '菲林獨特之處',
      'pairing.bestLight': '最佳拍攝光線',
      'compare.eyebrow': '同場景雙菲林並列測試',
      'compare.title': 'A/B 菲林色調滑桿對照',
      'compare.desc': '左右拖動黃銅分隔線，在同一張場景中直接對比兩款菲林的暗部色偏、暖調高光、紅暈光暈與銀鹽顆粒差異。',
      'compare.sideA': '左側菲林（A）',
      'compare.scene': '測試場景',
      'compare.sideB': '右側菲林（B）',
      'guide.eyebrow': '菲林乳劑特性圖鑑 · 06 款',
      'guide.title': '每款菲林的獨特魅力',
      'guide.desc': '每卷菲林都有鮮明的化學個性——從去碳層霓虹紅暈到第四層翡翠暗部。深入了解每款菲林的色調光譜、顆粒、寬容度與最佳相機配搭。',
      'cameras.eyebrow': '機身光學個性 · 04 款經典相機',
      'cameras.title': '不同相機如何塑造畫面',
      'studio.eyebrow': '瀏覽器即時沖印室 · 100% 私密不傳雲端',
      'studio.title': '自製你的專屬菲林相',
      'studio.desc': '上傳自己的相片（選用 Kodak Ektar H35N 可上傳兩張自動拼合成半格雙聯），自由配搭相機與菲林，一鍵下載高解像 JPEG。所有運算均在你的裝置本機完成。',
      'studio.step1': '1 · 選擇相機機身',
      'studio.step2': '2 · 選擇菲林乳劑',
      'studio.step3': '3 · 上傳你的相片',
      'studio.step4': '4 · 匯出成品樣式',
      'studio.loadSample': '載入示範樣片',
      'studio.uploadSingle': '點擊或拖放相片（JPEG / PNG / WebP）',
      'studio.privacyNote': '100% 瀏覽器本機運算，相片絕不上傳伺服器',
      'studio.uploadLeft': '上傳左幅半格相片',
      'studio.uploadRight': '上傳右幅半格相片',
      'studio.borderless': '滿版無邊相片',
      'studio.filmFrame': '35mm 齒孔底片框',
      'studio.dateStamp': "復古石英日期印（'26 12 16）",
      'studio.download': '下載高解像菲林成品 JPEG',
      'contact.eyebrow': '精選示範底片卷 · NICHOLES LEE',
      'contact.title': '35mm 與半格樣片印樣',
      'contact.desc': '瀏覽驅動本實驗室的香港街拍與旅途樣片。點擊任一格載入觀景窗、開啟 2.2× 光學放大鏡檢視顆粒，或以紅筆標記心水選片。',
      'filter.all': '全部樣片',
      'filter.full': '35mm 全格',
      'filter.half': '半格雙聯 (H35N)',
      'filter.hk': '香港光影',
      'filter.travel': '星空與公路',
      'layout.strip': '菲林長條',
      'layout.grid': '燈箱網格',
      'footer.note': '為菲林愛好者打造的相機×菲林互動示範室、乳劑圖鑑與本機自製菲林暗房。香港製作。',
      'footer.shortcuts': '鍵盤快捷鍵',
      'keys.shutter': '快門換景',
      'keys.advance': '前後切換',
      'keys.loupe': '放大鏡',
      'keys.theme': '暗房／燈箱',
      'footer.backTop': '返回觀景窗 ↑',
      'loupe.magnifier': '2.2× 放大鏡',
      'loupe.select': '紅筆標記選片',
      'loupe.selected': '已標記選片 ✓',
      'loupe.hint': '移動游標至相片上方，以 2.2× 光學放大鏡細看銀鹽顆粒與紅暈',
      'loupe.loadVf': '載入至觀景窗配對',
      'loupe.loadStudio': '帶入暗房自製相片',
      'btn.viewfinder': '載入觀景窗',
      'btn.inspect': '放大檢視',
      'guide.specialLabel': '獨門特色',
      'guide.paletteLabel': '招牌色調光譜',
      'guide.grain': '顆粒感',
      'guide.contrast': '反差度',
      'guide.latitude': '寬容度',
      'guide.bestLightLabel': '最佳光線：',
      'guide.bestCamLabel': '推薦機身：',
      'guide.tryVf': '觀景窗試拍',
      'guide.tryStudio': '套用自製 →',
      'exif.camera': '目前機身',
      'exif.film': '目前菲林',
      'exif.exposure': '曝光參數',
      'exif.format': '片幅格式',
      'exif.location': '地點',
      'exif.date': '日期'
    }
  };

  /* ------------------------------------------------------------------------
     5. APPLICATION STATE
     ------------------------------------------------------------------------ */
  const STORAGE_KEY = 'nicholes_analog_lab_v2';

  const saved = (() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  })();

  const state = {
    lang: saved.lang === 'zh' ? 'zh' : 'en',
    theme: saved.theme === 'lighttable' ? 'lighttable' : 'darkroom',
    soundOn: saved.soundOn !== false,
    hudOn: true,

    // Viewfinder Demonstrator state
    camera: CAMERAS[saved.camera] ? saved.camera : 'mju2',
    stock: STOCKS[saved.stock] ? saved.stock : 'cinestill800t',
    activeIndex: 0,
    isFiring: false,

    // A/B Split Compare state
    compareA: 'original',
    compareB: 'cinestill800t',
    compareScene: 0,
    comparePos: 50,

    // Create Your Own Analog Studio state
    studioCamera: CAMERAS[saved.camera] ? saved.camera : 'h35n',
    studioStock: STOCKS[saved.stock] && saved.stock !== 'original' ? saved.stock : 'gold200',
    studioBorder: 'borderless', // 'borderless' | 'filmstrip'
    studioDateStamp: false,
    studioSampleIndex: 1,
    studioUserSingle: null, // HTMLImageElement | null
    studioUserLeft: null,
    studioUserRight: null,

    // Contact Sheet & Loupe state
    filter: 'all',
    layout: saved.layout === 'grid' ? 'grid' : 'strip',
    selects: new Set(Array.isArray(saved.selects) ? saved.selects : ['frame-01', 'frame-02']),
    loupeOpen: false,
    loupeIndex: 0,
    loupeMagnifier: true,
    loupeDataUrl: ''
  };

  function persistState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          lang: state.lang,
          theme: state.theme,
          soundOn: state.soundOn,
          camera: state.camera,
          stock: state.stock,
          layout: state.layout,
          selects: Array.from(state.selects)
        })
      );
    } catch {
      // Ignore storage restrictions
    }
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  /* ------------------------------------------------------------------------
     6. IMAGE PRELOAD CACHE
     ------------------------------------------------------------------------ */
  const imageCache = new Map();

  function loadImage(src) {
    if (imageCache.has(src)) return imageCache.get(src);
    const p = new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => resolve(img);
      img.onerror = (err) => reject(err);
      img.src = src;
    });
    imageCache.set(src, p);
    return p;
  }

  async function resolveSceneImages(frameIndex, cameraId) {
    const frame = FRAMES[frameIndex] || FRAMES[0];
    const cam = CAMERAS[cameraId] || CAMERAS.mju2;
    if (cam.format === 'half') {
      if (frame.images.length >= 2) {
        return Promise.all([loadImage(frame.images[0]), loadImage(frame.images[1])]);
      }
      // Single-image scene viewed through Half-Frame H35N: pair with companion half-frame or dual crops
      const primary = await loadImage(frame.images[0]);
      return [primary, primary];
    }
    const primary = await loadImage(frame.images[0]);
    return [primary];
  }

  /* ------------------------------------------------------------------------
     7. REAL PIXEL-LEVEL CANVAS 2D ANALOG RENDERING ENGINE
        Supports: 4 Camera Optics, 6 Film Emulsions, CineStill 800T Red Halation,
        Kodak H35N Half-Frame Diptych + 4-Pt Star Glints, Grain, 35mm Sprocket
        Film Frame Border & Quartz Date Stamp
     ------------------------------------------------------------------------ */
  function clamp255(v) {
    return v < 0 ? 0 : v > 255 ? 255 : v;
  }

  function drawCoverImage(ctx, img, dx, dy, dw, dh, cropBiasX = 0.5) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    const targetRatio = dw / dh;
    const srcRatio = iw / ih;
    let sx = 0, sy = 0, sw = iw, sh = ih;
    if (srcRatio > targetRatio) {
      sw = ih * targetRatio;
      sx = (iw - sw) * cropBiasX;
    } else {
      sh = iw / targetRatio;
      sy = (ih - sh) * 0.5;
    }
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  }

  function applyFilmChemistryAndCamera(ctx, w, h, cameraId, stockId) {
    const cam = CAMERAS[cameraId] || CAMERAS.mju2;
    const stock = STOCKS[stockId] || STOCKS.original;
    const ch = stock.chemistry;
    const op = cam.optics;

    // Skip heavy pixel pass only when RAW + pure minimal camera
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;

    // Optional bright highlight map for CineStill 800T crimson halation & H35N star glints
    const needHalation = ch.halation > 0.2;
    const needStar = op.starFilter && stockId !== 'original';
    let halCanvas = null;
    let halData = null;
    const starPeaks = [];

    if (needHalation) {
      halCanvas = document.createElement('canvas');
      halCanvas.width = Math.max(1, Math.round(w * 0.35));
      halCanvas.height = Math.max(1, Math.round(h * 0.35));
      const hCtx = halCanvas.getContext('2d');
      hCtx.drawImage(ctx.canvas, 0, 0, halCanvas.width, halCanvas.height);
      halData = hCtx.getImageData(0, 0, halCanvas.width, halCanvas.height);
      const hd = halData.data;
      for (let i = 0; i < hd.length; i += 4) {
        const luma = 0.299 * hd[i] + 0.587 * hd[i + 1] + 0.114 * hd[i + 2];
        if (luma > 196) {
          const strength = Math.min(1, (luma - 196) / 59);
          hd[i] = 255;
          hd[i + 1] = Math.round(48 * strength);
          hd[i + 2] = Math.round(18 * strength);
          hd[i + 3] = Math.round(235 * strength * ch.halation);
        } else {
          hd[i + 3] = 0;
        }
      }
      hCtx.putImageData(halData, 0, 0);
    }

    const totalContrast = ch.contrast * (stockId === 'original' ? 1 : op.contrastMul);
    const grainStrength = ch.grain * (cam.format === 'half' && stockId !== 'original' ? 1.25 : 1.0);

    // Deterministic-ish fast PRNG so frames look crisp & consistent
    let seed = (w * 31 + h * 17 + stockId.length * 997) >>> 0;
    const nextRand = () => {
      seed = (1664525 * seed + 1013904223) >>> 0;
      return (seed / 4294967296) - 0.5;
    };

    const starStep = Math.max(12, Math.floor(w / 55));

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        let r = d[idx];
        let g = d[idx + 1];
        let b = d[idx + 2];

        // Sample brightest specular peaks for H35N 4-point star filter
        if (needStar && y % starStep === 0 && x % starStep === 0 && starPeaks.length < 10) {
          const rawLuma = 0.299 * r + 0.587 * g + 0.114 * b;
          if (rawLuma > 236) {
            starPeaks.push({ x, y, intensity: (rawLuma - 230) / 25 });
          }
        }

        if (stockId !== 'original') {
          const lumaNorm = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          const shadowW = Math.pow(1 - lumaNorm, 1.8);
          const highW = Math.pow(lumaNorm, 1.7);

          // Channel multipliers, offsets & shadow/highlight split-toning
          r = r * ch.rMul + ch.rOff + ch.shR * shadowW + ch.hiR * highW;
          g = g * ch.gMul + ch.gOff + ch.shG * shadowW + ch.hiG * highW;
          b = b * ch.bMul + ch.bOff + ch.shB * shadowW + ch.hiB * highW;

          // Contrast around midpoint 128
          r = (r - 128) * totalContrast + 128;
          g = (g - 128) * totalContrast + 128;
          b = (b - 128) * totalContrast + 128;

          // Black point lift (organic film matte floor)
          if (ch.blackLift > 0) {
            r = r + ch.blackLift * (1 - lumaNorm * 0.7);
            g = g + ch.blackLift * (1 - lumaNorm * 0.7);
            b = b + ch.blackLift * (1 - lumaNorm * 0.7);
          }

          // Saturation or panchromatic B&W
          if (ch.bw) {
            const mono = 0.33 * r + 0.56 * g + 0.11 * b;
            r = mono;
            g = mono;
            b = mono;
          } else if (ch.sat !== 1) {
            const gray = 0.299 * r + 0.587 * g + 0.114 * b;
            r = gray + (r - gray) * ch.sat;
            g = gray + (g - gray) * ch.sat;
            b = gray + (b - gray) * ch.sat;
          }

          // Luminance-aware silver halide film grain (stronger in midtones/shadows)
          if (grainStrength > 0) {
            const gWeight = 0.65 + 0.7 * (1 - Math.abs(lumaNorm - 0.42) * 1.4);
            const n = (nextRand() + nextRand()) * grainStrength * gWeight;
            if (ch.bw) {
              r += n;
              g += n;
              b += n;
            } else {
              r += n * 1.05;
              g += n * 0.96;
              b += n * 1.12;
            }
          }
        }

        d[idx] = clamp255(r);
        d[idx + 1] = clamp255(g);
        d[idx + 2] = clamp255(b);
      }
    }

    ctx.putImageData(imgData, 0, 0);

    // 1. CineStill 800T Real Crimson Halation Bloom Pass
    if (halCanvas) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.filter = `blur(${Math.max(6, Math.round(w * 0.012))}px)`;
      ctx.globalAlpha = 0.72;
      ctx.drawImage(halCanvas, 0, 0, w, h);
      ctx.filter = `blur(${Math.max(2, Math.round(w * 0.004))}px)`;
      ctx.globalAlpha = 0.55;
      ctx.drawImage(halCanvas, 0, 0, w, h);
      ctx.restore();
    }

    // 2. Camera Vintage Highlight Bloom (Konica Big Mini / H35N)
    if (op.bloom > 0.05 && stockId !== 'original') {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = op.bloom * 0.45;
      ctx.filter = `blur(${Math.max(6, Math.round(w * 0.014))}px)`;
      ctx.drawImage(ctx.canvas, 0, 0, w, h);
      ctx.restore();
    }

    // 3. Olympus mju II Subtle Direct-Flash Center Pop
    if (op.flashPop > 0 && stockId !== 'original') {
      ctx.save();
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.46, w * 0.05, w * 0.5, h * 0.5, w * 0.65);
      grad.addColorStop(0, `rgba(255, 250, 240, ${op.flashPop})`);
      grad.addColorStop(1, 'rgba(255, 250, 240, 0)');
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // 4. Kodak Ektar H35N Built-in 4-Point Star Filter Glints
    if (starPeaks.length > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const arm = Math.max(18, Math.round(w * 0.036));
      starPeaks.forEach((pt) => {
        const a = Math.min(0.65, 0.25 + pt.intensity * 0.35);
        const drawSpike = (x1, y1, x2, y2) => {
          const g = ctx.createLinearGradient(x1, y1, x2, y2);
          g.addColorStop(0, 'rgba(255,244,218,0)');
          g.addColorStop(0.5, `rgba(255,244,218,${a})`);
          g.addColorStop(1, 'rgba(255,244,218,0)');
          ctx.strokeStyle = g;
          ctx.lineWidth = Math.max(1.2, w * 0.0018);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        };
        drawSpike(pt.x - arm, pt.y, pt.x + arm, pt.y);
        drawSpike(pt.x, pt.y - arm, pt.x, pt.y + arm);
      });
      ctx.restore();
    }

    // 5. Camera Optical Vignette
    if (op.vignette > 0 && stockId !== 'original') {
      ctx.save();
      const vGrad = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.26, w * 0.5, h * 0.5, w * 0.72);
      vGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vGrad.addColorStop(1, `rgba(0, 0, 0, ${op.vignette})`);
      ctx.fillStyle = vGrad;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }
  }

  function drawDateStamp(ctx, x, y, size) {
    ctx.save();
    ctx.font = `600 ${size}px "IBM Plex Mono", monospace`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.shadowColor = 'rgba(255, 72, 18, 0.85)';
    ctx.shadowBlur = size * 0.45;
    ctx.fillStyle = '#ff6a28';
    ctx.fillText("'26 12 16", x, y);
    ctx.shadowBlur = size * 0.15;
    ctx.fillStyle = '#ffaa6b';
    ctx.fillText("'26 12 16", x, y);
    ctx.restore();
  }

  function renderAnalogToCanvas(canvas, images, {
    cameraId,
    stockId,
    width = 1200,
    border = 'borderless',
    dateStamp = false
  }) {
    const cam = CAMERAS[cameraId] || CAMERAS.mju2;
    const stock = STOCKS[stockId] || STOCKS.gold200;

    const photoW = width;
    const photoH = Math.round(width * (2 / 3)); // Classic 3:2 35mm frame ratio

    const padX = border === 'filmstrip' ? Math.round(photoW * 0.04) : 0;
    const railH = border === 'filmstrip' ? Math.round(photoH * 0.17) : 0;

    canvas.width = photoW + padX * 2;
    canvas.height = photoH + railH * 2;

    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0a0908';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Render photo area onto an isolated offscreen canvas so chemistry & halation stay crisp inside the frame
    const frameCanvas = document.createElement('canvas');
    frameCanvas.width = photoW;
    frameCanvas.height = photoH;
    const fCtx = frameCanvas.getContext('2d');
    fCtx.fillStyle = '#070606';
    fCtx.fillRect(0, 0, photoW, photoH);

    if (cam.format === 'half') {
      const septum = Math.max(8, Math.round(photoW * 0.018));
      const outer = Math.max(6, Math.round(photoW * 0.012));
      const paneW = Math.floor((photoW - outer * 2 - septum) / 2);
      const paneH = photoH - outer * 2;
      const imgL = images[0];
      const imgR = images[1] || images[0];
      const sameSource = imgL === imgR;

      drawCoverImage(fCtx, imgL, outer, outer, paneW, paneH, sameSource ? 0.25 : 0.5);
      drawCoverImage(fCtx, imgR, outer + paneW + septum, outer, paneW, paneH, sameSource ? 0.75 : 0.5);

      applyFilmChemistryAndCamera(fCtx, photoW, photoH, cameraId, stockId);

      // Re-crisp the matte-black half-frame septum & edges over any bloom
      fCtx.fillStyle = '#070606';
      fCtx.fillRect(0, 0, photoW, outer);
      fCtx.fillRect(0, photoH - outer, photoW, outer);
      fCtx.fillRect(0, 0, outer, photoH);
      fCtx.fillRect(photoW - outer, 0, outer, photoH);
      fCtx.fillRect(outer + paneW, 0, septum, photoH);
    } else {
      drawCoverImage(fCtx, images[0], 0, 0, photoW, photoH, 0.5);
      applyFilmChemistryAndCamera(fCtx, photoW, photoH, cameraId, stockId);
    }

    if (dateStamp) {
      drawDateStamp(
        fCtx,
        photoW - Math.round(photoW * 0.045),
        photoH - Math.round(photoH * 0.05),
        Math.max(16, Math.round(photoW * 0.028))
      );
    }

    ctx.drawImage(frameCanvas, padX, railH);

    // Optional authentic 35mm Sprocket Hole & Stock Rebate Film Frame
    if (border === 'filmstrip') {
      const holeW = Math.round(photoW * 0.028);
      const holeH = Math.round(railH * 0.42);
      const holeGap = Math.round(photoW * 0.052);
      const holeRadius = Math.max(3, Math.round(holeW * 0.18));

      const drawRoundedRect = (x, y, rw, rh, r) => {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + rw - r, y);
        ctx.quadraticCurveTo(x + rw, y, x + rw, y + r);
        ctx.lineTo(x + rw, y + rh - r);
        ctx.quadraticCurveTo(x + rw, y + rh, x + rw - r, y + rh);
        ctx.lineTo(x + r, y + rh);
        ctx.quadraticCurveTo(x, y + rh, x, y + rh - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
        ctx.fill();
      };

      // Sprocket holes (top & bottom)
      ctx.fillStyle = '#ece6da';
      const topHoleY = Math.round(railH * 0.44);
      const botHoleY = canvas.height - railH + Math.round(railH * 0.14);
      for (let x = padX; x < canvas.width - padX - holeW; x += holeGap) {
        drawRoundedRect(x, topHoleY, holeW, holeH, holeRadius);
        drawRoundedRect(x, botHoleY, holeW, holeH, holeRadius);
      }

      // Glowing amber film edge rebate text
      const fontSize = Math.max(11, Math.round(railH * 0.2));
      ctx.font = `500 ${fontSize}px "IBM Plex Mono", monospace`;
      ctx.fillStyle = 'rgba(235, 162, 68, 0.88)';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillText(stock.rebate, padX, Math.round(railH * 0.22));

      ctx.textAlign = 'right';
      ctx.fillText(cam.name.toUpperCase(), canvas.width - padX, Math.round(railH * 0.22));

      ctx.textAlign = 'left';
      const botTextY = canvas.height - Math.round(railH * 0.22);
      ctx.fillText(cam.format === 'half' ? '▲ 14A   ·   14B' : '▲ 14A', padX, botTextY);

      ctx.textAlign = 'right';
      ctx.fillText('NICHOLES LEE ANALOG LAB', canvas.width - padX, botTextY);
    }
  }

  /* ------------------------------------------------------------------------
     8. WEB AUDIO MECHANICAL SHUTTER & FILM ADVANCE SYNTH
     ------------------------------------------------------------------------ */
  let audioCtx = null;

  function playMechanicalShutter() {
    if (!state.soundOn) return;
    try {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      if (!audioCtx) audioCtx = new AudioContextCtor();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const clickLen = Math.floor(audioCtx.sampleRate * 0.03);
      const clickBuf = audioCtx.createBuffer(1, clickLen, audioCtx.sampleRate);
      const clickData = clickBuf.getChannelData(0);
      for (let i = 0; i < clickLen; i++) {
        clickData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (clickLen * 0.18));
      }

      const clickSrc = audioCtx.createBufferSource();
      clickSrc.buffer = clickBuf;
      const bp = audioCtx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2400, now);
      const g = audioCtx.createGain();
      g.gain.setValueAtTime(0.22, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
      clickSrc.connect(bp);
      bp.connect(g);
      g.connect(audioCtx.destination);
      clickSrc.start(now);

      const osc = audioCtx.createOscillator();
      const og = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(145, now + 0.01);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.065);
      og.gain.setValueAtTime(0.13, now + 0.01);
      og.gain.exponentialRampToValueAtTime(0.001, now + 0.068);
      osc.connect(og);
      og.connect(audioCtx.destination);
      osc.start(now + 0.01);
      osc.stop(now + 0.072);
    } catch {
      // Ignore audio blocks
    }
  }

  /* ------------------------------------------------------------------------
     9. DYNAMIC CAMERA × FILM PAIRING EXPLANATION GENERATOR
     ------------------------------------------------------------------------ */
  function buildPairingNote(cameraId, stockId) {
    const cam = CAMERAS[cameraId];
    const stock = STOCKS[stockId];
    if (stockId === 'original') {
      return state.lang === 'zh'
        ? `目前以 ${cam.name} 展示未套用菲林模擬的基準掃描畫面。點選任一款菲林卷（如 Kodak Gold 200 或 CineStill 800T），即可立即看到該相機與乳劑化學結合後的真實變化。`
        : `Viewing the unaltered baseline scan through ${cam.name}. Load any film stock above—such as Kodak Gold 200 or CineStill 800T—to see how this camera’s optics interact with real emulsion chemistry.`;
    }
    if (state.lang === 'zh') {
      const camLine = {
        h35n: 'Kodak Ektar H35N 的半格雙聯構圖配搭微暗角與星芒高光，會稍微放大顆粒存在感並營造濃厚故事節奏；',
        mju2: 'Olympus mju II 銳利的 35mm f/2.8 定焦與微閃光感高光，能把菲林的立體反差與色彩純度發揮到極致；',
        bigmini: 'Konica Big Mini / T Scope 的溫柔高光柔暈與日系微軟調，讓整體畫面多了一份從容私密的日記氣息；',
        m6: 'Leica M6 / FM2 純淨的 50mm 光學解像與柔順暗部過渡，能不加修飾地忠實呈現菲林原本的銀鹽層次；'
      }[cameraId];
      return `${camLine}裝入 ${stock.name.zh} 後，${stock.specialDesc.zh}`;
    }
    const camLineEn = {
      h35n: 'The Kodak Ektar H35N’s half-frame diptych framing, organic edge vignette, and subtle 4-point star glints amplify texture and visual storytelling; ',
      mju2: 'The Olympus mju II’s razor-sharp 35mm f/2.8 prime and punchy micro-contrast bring out crisp edge definition and lively street energy; ',
      bigmini: 'The Konica Big Mini / T Scope’s gentle highlight bloom and nostalgic softness wrap the frame in an intimate diary warmth; ',
      m6: 'The Leica M6 / Nikon FM2’s pure 50mm resolving power and smooth shadow roll-off let the film’s native character shine cleanly; '
    }[cameraId];
    return `${camLineEn}paired with ${stock.name.en}, ${stock.specialDesc.en.charAt(0).toLowerCase()}${stock.specialDesc.en.slice(1)}`;
  }

  /* ------------------------------------------------------------------------
     10. DOM REFERENCES
     ------------------------------------------------------------------------ */
  const els = {
    html: document.documentElement,
    soundToggle: document.getElementById('sound-toggle'),
    themeToggle: document.getElementById('theme-toggle'),
    themeLabel: document.getElementById('theme-label'),
    langToggle: document.getElementById('lang-toggle'),
    hudToggle: document.getElementById('hud-toggle'),

    cameraSelector: document.getElementById('camera-selector'),
    stockPills: document.getElementById('stock-pills'),
    scenePills: document.getElementById('scene-pills'),

    vfViewport: document.getElementById('vf-viewport'),
    vfStage: document.getElementById('vf-stage'),
    vfCanvas: document.getElementById('vf-canvas'),
    vfHud: document.getElementById('vf-hud'),
    vfFramelines: document.getElementById('vf-framelines'),
    vfReticle: document.getElementById('vf-reticle'),
    shutterCurtain: document.getElementById('shutter-curtain'),

    vfCameraBadge: document.getElementById('vf-camera-badge'),
    vfFormatBadge: document.getElementById('vf-format-badge'),
    vfLensBadge: document.getElementById('vf-lens-badge'),
    vfFrameCounter: document.getElementById('vf-frame-counter'),
    vfOverlayStock: document.getElementById('vf-overlay-stock'),
    vfOverlayLocation: document.getElementById('vf-overlay-location'),
    vfAperture: document.getElementById('vf-aperture'),
    vfShutter: document.getElementById('vf-shutter'),
    vfIso: document.getElementById('vf-iso'),
    vfMeter: document.getElementById('vf-meter'),
    vfEv: document.getElementById('vf-ev'),
    vfFocusMode: document.getElementById('vf-focus-mode'),
    vfLedCounter: document.getElementById('vf-led-counter'),

    btnPrev: document.getElementById('btn-prev-frame'),
    btnNext: document.getElementById('btn-next-frame'),
    btnShutter: document.getElementById('btn-shutter'),
    btnOpenLoupe: document.getElementById('btn-open-loupe'),
    btnSendToStudio: document.getElementById('btn-send-to-studio'),

    pairingComboTag: document.getElementById('pairing-combo-tag'),
    pairingTraitBadge: document.getElementById('pairing-trait-badge'),
    vfCaptionTitle: document.getElementById('vf-caption-title'),
    pairingExplanation: document.getElementById('pairing-explanation'),
    pairingCameraSig: document.getElementById('pairing-camera-sig'),
    pairingFilmSig: document.getElementById('pairing-film-sig'),
    pairingLightSig: document.getElementById('pairing-light-sig'),

    // A/B Compare
    compareSelectA: document.getElementById('compare-select-a'),
    compareSelectB: document.getElementById('compare-select-b'),
    compareSelectScene: document.getElementById('compare-select-scene'),
    compareViewport: document.getElementById('compare-viewport'),
    compareCanvasA: document.getElementById('compare-canvas-a'),
    compareCanvasB: document.getElementById('compare-canvas-b'),
    compareClipA: document.getElementById('compare-clip-a'),
    compareDivider: document.getElementById('compare-divider'),
    comparePillA: document.getElementById('compare-pill-a'),
    comparePillB: document.getElementById('compare-pill-b'),
    compareHeadA: document.getElementById('compare-head-a'),
    compareHeadB: document.getElementById('compare-head-b'),
    compareDescA: document.getElementById('compare-desc-a'),
    compareDescB: document.getElementById('compare-desc-b'),

    // Film Guide & Cameras Reference
    filmGuideGrid: document.getElementById('film-guide-grid'),
    camerasRefGrid: document.getElementById('cameras-ref-grid'),

    // Create Your Own Analog Studio
    studioCameraGrid: document.getElementById('studio-camera-grid'),
    studioFilmGrid: document.getElementById('studio-film-grid'),
    studioFormatHint: document.getElementById('studio-format-hint'),
    studioStockHint: document.getElementById('studio-stock-hint'),
    studioUseSample: document.getElementById('studio-use-sample'),
    uploadSingleWrap: document.getElementById('upload-single-wrap'),
    uploadDualWrap: document.getElementById('upload-dual-wrap'),
    dropzoneSingle: document.getElementById('dropzone-single'),
    dropzoneLeft: document.getElementById('dropzone-left'),
    dropzoneRight: document.getElementById('dropzone-right'),
    dropzoneSingleTitle: document.getElementById('dropzone-single-title'),
    dropzoneLeftTitle: document.getElementById('dropzone-left-title'),
    dropzoneRightTitle: document.getElementById('dropzone-right-title'),
    fileInputSingle: document.getElementById('file-input-single'),
    fileInputLeft: document.getElementById('file-input-left'),
    fileInputRight: document.getElementById('file-input-right'),
    exportBorderless: document.getElementById('export-borderless'),
    exportFilmstrip: document.getElementById('export-filmstrip'),
    studioDateStamp: document.getElementById('studio-date-stamp'),
    studioDownloadBtn: document.getElementById('studio-download-btn'),
    studioStatus: document.getElementById('studio-status'),
    studioPreviewCombo: document.getElementById('studio-preview-combo'),
    studioPreviewRes: document.getElementById('studio-preview-res'),
    studioCanvas: document.getElementById('studio-canvas'),
    studioRecipeNote: document.getElementById('studio-recipe-note'),

    // Contact Sheet
    filterTabs: document.getElementById('filter-tabs'),
    selectsCountText: document.getElementById('selects-count-text'),
    modeStrip: document.getElementById('mode-strip'),
    modeGrid: document.getElementById('mode-grid'),
    filmTableSurface: document.getElementById('film-table-surface'),
    filmFramesTrack: document.getElementById('film-frames-track'),
    rebateTop: document.getElementById('rebate-top'),
    rebateBottom: document.getElementById('rebate-bottom'),
    sprocketsTop: document.getElementById('sprockets-top'),
    sprocketsBottom: document.getElementById('sprockets-bottom'),

    // Loupe Modal
    loupeModal: document.getElementById('loupe-modal'),
    loupeBackdrop: document.getElementById('loupe-backdrop'),
    loupeClose: document.getElementById('loupe-close'),
    loupePrev: document.getElementById('loupe-prev'),
    loupeNext: document.getElementById('loupe-next'),
    loupeStage: document.getElementById('loupe-stage'),
    loupeCanvas: document.getElementById('loupe-canvas'),
    loupeLens: document.getElementById('loupe-lens'),
    loupeFrameCode: document.getElementById('loupe-frame-code'),
    loupeFormatLabel: document.getElementById('loupe-format-label'),
    loupeActiveStock: document.getElementById('loupe-active-stock'),
    loupeMagnifierToggle: document.getElementById('loupe-magnifier-toggle'),
    loupeSelectToggle: document.getElementById('loupe-select-toggle'),
    loupeLocationEyebrow: document.getElementById('loupe-location-eyebrow'),
    loupeTitle: document.getElementById('loupe-title'),
    loupeStory: document.getElementById('loupe-story'),
    loupeExifGrid: document.getElementById('loupe-exif-grid'),
    loupeLoadVf: document.getElementById('loupe-load-vf'),
    loupeLoadStudio: document.getElementById('loupe-load-studio')
  };

  /* ------------------------------------------------------------------------
     11. UI RENDERERS
     ------------------------------------------------------------------------ */
  function applyThemeAndAttrs() {
    els.html.setAttribute('data-theme', state.theme);
    els.html.setAttribute('data-stock', state.stock);
    els.html.setAttribute('data-camera', state.camera);
    els.html.setAttribute('lang', state.lang === 'zh' ? 'zh-HK' : 'en');

    const isLight = state.theme === 'lighttable';
    els.themeToggle.setAttribute('aria-pressed', String(isLight));
    els.themeLabel.textContent = isLight ? t('controls.lighttable') : t('controls.darkroom');
    els.soundToggle.setAttribute('aria-pressed', String(state.soundOn));

    els.langToggle.querySelectorAll('.lang-opt').forEach((opt) => {
      opt.classList.toggle('active', opt.dataset.lang === state.lang);
    });

    els.hudToggle.setAttribute('aria-pressed', String(state.hudOn));
    els.hudToggle.textContent = state.hudOn ? t('vf.hudOn') : t('vf.hudOff');
    els.vfHud.classList.toggle('hidden-hud', !state.hudOn);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', isLight ? '#f3ede2' : '#11100e');
  }

  function applyStaticI18n() {
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (key && key !== 'controls.darkroom' && key !== 'vf.hudOn') {
        node.textContent = t(key);
      }
    });
    document.title =
      state.lang === 'zh'
        ? 'Nicholes Lee — 菲林觀景窗示範室與自製暗房'
        : 'Nicholes Lee — Analog Film Viewfinder, Lab & Creator';
  }

  function renderLoaderControls() {
    els.cameraSelector.innerHTML = CAMERA_ORDER.map((id) => {
      const c = CAMERAS[id];
      const active = state.camera === id;
      return `
        <button type="button" class="cam-chip ${active ? 'active' : ''}" data-camera="${id}" role="radio" aria-checked="${active}">
          <span class="cam-chip-name">${c.short}</span>
          <span class="cam-chip-sub">${c.formatLabel[state.lang]}</span>
        </button>
      `;
    }).join('');

    els.stockPills.innerHTML = STOCK_ORDER.map((id) => {
      const s = STOCKS[id];
      const active = state.stock === id;
      return `
        <button type="button" class="stock-chip ${active ? 'active' : ''}" data-stock="${id}" role="radio" aria-checked="${active}">
          <span class="stock-swatch ${s.swatchClass}"></span>
          <span class="mono">${s.code[state.lang]}</span>
        </button>
      `;
    }).join('');

    els.scenePills.innerHTML = FRAMES.map((f, idx) => `
      <button type="button" class="scene-num-btn ${idx === state.activeIndex ? 'active' : ''}" data-scene-idx="${idx}" title="${f.title[state.lang]}">
        ${String(f.expNum).padStart(2, '0')}
      </button>
    `).join('');
  }

  let vfRenderToken = 0;
  async function renderViewfinder() {
    const token = ++vfRenderToken;
    const frame = FRAMES[state.activeIndex];
    const cam = CAMERAS[state.camera];
    const stock = STOCKS[state.stock];

    els.vfCameraBadge.textContent = cam.name.toUpperCase();
    els.vfFormatBadge.textContent = cam.formatLabel[state.lang];
    els.vfLensBadge.textContent = cam.lens;
    els.vfFrameCounter.textContent = `${String(frame.expNum).padStart(2, '0')} / ${cam.format === 'half' ? '72' : '36'}`;
    els.vfLedCounter.textContent = String(frame.expNum).padStart(2, '0');

    els.vfFramelines.classList.toggle('is-half-frame', cam.format === 'half');
    els.vfOverlayStock.textContent = `${stock.name.en.toUpperCase()} · ${stock.dx}`;
    els.vfOverlayLocation.textContent = frame.locationShort[state.lang];

    els.vfAperture.textContent = cam.aperture;
    els.vfShutter.textContent = cam.shutter;
    els.vfIso.textContent = stock.iso;
    els.vfEv.textContent = frame.evLabel;
    els.vfFocusMode.textContent = cam.focusMode;

    els.vfMeter.querySelectorAll('.meter-tick').forEach((tick) => {
      tick.classList.toggle('lit', Number(tick.dataset.ev) === frame.ev);
    });

    // Pairing Insight Strip
    els.pairingComboTag.textContent = `${cam.name.toUpperCase()} × ${stock.name.en.toUpperCase()}`;
    els.pairingTraitBadge.textContent = stock.specialTitle[state.lang];
    els.vfCaptionTitle.textContent = frame.title[state.lang];
    els.pairingExplanation.textContent = buildPairingNote(state.camera, state.stock);
    els.pairingCameraSig.textContent = cam.signature[state.lang];
    els.pairingFilmSig.textContent = stock.specialTitle[state.lang];
    els.pairingLightSig.textContent = stock.bestLight[state.lang];

    // Update active state on scene pills & contact sheet cards
    els.scenePills.querySelectorAll('.scene-num-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.sceneIdx) === state.activeIndex);
    });
    document.querySelectorAll('.film-card').forEach((card) => {
      card.classList.toggle('active-in-vf', card.dataset.frameId === frame.id);
    });

    try {
      const imgs = await resolveSceneImages(state.activeIndex, state.camera);
      if (token !== vfRenderToken) return;
      renderAnalogToCanvas(els.vfCanvas, imgs, {
        cameraId: state.camera,
        stockId: state.stock,
        width: 1140,
        border: 'borderless',
        dateStamp: false
      });
    } catch {
      // Ignore transient image load errors
    }
  }

  /* ------------------------------------------------------------------------
     12. A/B SPLIT-COMPARE SLIDER
     ------------------------------------------------------------------------ */
  function populateCompareSelects() {
    const stockOptions = STOCK_ORDER.map(
      (id) => `<option value="${id}">${STOCKS[id].name[state.lang]} (${STOCKS[id].iso})</option>`
    ).join('');
    els.compareSelectA.innerHTML = stockOptions;
    els.compareSelectB.innerHTML = stockOptions;
    els.compareSelectA.value = state.compareA;
    els.compareSelectB.value = state.compareB;

    els.compareSelectScene.innerHTML = FRAMES.map(
      (f, i) => `<option value="${i}">${String(f.expNum).padStart(2, '0')} · ${f.title[state.lang]}</option>`
    ).join('');
    els.compareSelectScene.value = String(state.compareScene);
  }

  function updateCompareDivider(pct) {
    const clamped = Math.max(5, Math.min(95, pct));
    state.comparePos = clamped;
    els.compareClipA.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    els.compareDivider.style.left = `${clamped}%`;
    els.compareDivider.setAttribute('aria-valuenow', String(Math.round(clamped)));
  }

  let cmpToken = 0;
  async function renderCompareLab() {
    const token = ++cmpToken;
    const stockA = STOCKS[state.compareA];
    const stockB = STOCKS[state.compareB];
    // Use 35mm full-frame camera optics in A/B compare so both sides align pixel-for-pixel cleanly
    const cmpCam = state.camera === 'h35n' ? 'mju2' : state.camera;

    els.comparePillA.textContent = stockA.code[state.lang];
    els.comparePillB.textContent = stockB.code[state.lang];
    els.compareHeadA.textContent = `${stockA.name[state.lang]} · ${stockA.iso}`;
    els.compareHeadB.textContent = `${stockB.name[state.lang]} · ${stockB.iso}`;
    els.compareDescA.textContent = stockA.specialDesc[state.lang];
    els.compareDescB.textContent = stockB.specialDesc[state.lang];

    try {
      const imgs = await resolveSceneImages(state.compareScene, cmpCam);
      if (token !== cmpToken) return;
      renderAnalogToCanvas(els.compareCanvasA, imgs, {
        cameraId: cmpCam,
        stockId: state.compareA,
        width: 1080
      });
      renderAnalogToCanvas(els.compareCanvasB, imgs, {
        cameraId: cmpCam,
        stockId: state.compareB,
        width: 1080
      });
    } catch {
      // Ignore transient errors
    }
  }

  /* ------------------------------------------------------------------------
     13. FILM EMULSION FIELD GUIDE & 4-CAMERA OPTICS CARDS
     ------------------------------------------------------------------------ */
  function renderFilmGuide() {
    els.filmGuideGrid.innerHTML = FILM_GUIDE_ORDER.map((id) => {
      const s = STOCKS[id];
      const active = state.stock === id;
      const swatches = s.palette.map((c) => `<span style="background:${c}"></span>`).join('');
      return `
        <article class="film-guide-card ${active ? 'active-card' : ''}">
          <div class="canister-band" style="background:${s.band}"></div>
          <div class="film-card-head">
            <div>
              <h3 class="film-card-name">${s.name[state.lang]}</h3>
              <span class="film-card-process mono">${s.process}</span>
            </div>
            <span class="iso-pill mono">${s.iso}</span>
          </div>
          <div class="film-card-body">
            <div class="special-feature-box">
              <span class="special-feature-label mono">${t('guide.specialLabel')}</span>
              <span class="special-feature-title">${s.specialTitle[state.lang]}</span>
              <p class="special-feature-text">${s.specialDesc[state.lang]}</p>
            </div>

            <div class="palette-strip-wrap">
              <span class="palette-strip-label mono">${t('guide.paletteLabel')}</span>
              <div class="palette-strip">${swatches}</div>
            </div>

            <div class="film-meters mono">
              <div class="meter-row">
                <span>${t('guide.grain')}</span>
                <div class="meter-track"><div class="meter-fill" style="width:${s.meters.grain}%"></div></div>
                <span>${s.meters.grain}</span>
              </div>
              <div class="meter-row">
                <span>${t('guide.contrast')}</span>
                <div class="meter-track"><div class="meter-fill" style="width:${s.meters.contrast}%"></div></div>
                <span>${s.meters.contrast}</span>
              </div>
              <div class="meter-row">
                <span>${t('guide.latitude')}</span>
                <div class="meter-track"><div class="meter-fill" style="width:${s.meters.latitude}%"></div></div>
                <span>${s.meters.latitude}</span>
              </div>
            </div>

            <div class="film-match-meta">
              <span><strong>${t('guide.bestLightLabel')}</strong> ${s.bestLight[state.lang]}</span>
              <span><strong>${t('guide.bestCamLabel')}</strong> ${s.bestCamera[state.lang]}</span>
            </div>

            <div class="film-card-actions">
              <button type="button" class="guide-btn" data-guide-vf="${id}">${t('guide.tryVf')}</button>
              <button type="button" class="guide-btn primary" data-guide-studio="${id}">${t('guide.tryStudio')}</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    els.camerasRefGrid.innerHTML = CAMERA_ORDER.map((id) => {
      const c = CAMERAS[id];
      const active = state.camera === id;
      return `
        <article class="camera-ref-card ${active ? 'active' : ''}" data-ref-camera="${id}" role="button" tabindex="0">
          <div class="camera-ref-top">
            <span class="camera-ref-name">${c.name}</span>
            <span class="camera-ref-lens mono">${c.aperture}</span>
          </div>
          <span class="camera-ref-lens mono">${c.formatLabel[state.lang]}</span>
          <p class="camera-ref-desc">${c.desc[state.lang]}</p>
        </article>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     14. CREATE YOUR OWN ANALOG STUDIO
     ------------------------------------------------------------------------ */
  function renderStudioControls() {
    const cam = CAMERAS[state.studioCamera];
    const stock = STOCKS[state.studioStock];
    const isHalf = cam.format === 'half';

    els.studioFormatHint.textContent = cam.formatLabel[state.lang];
    els.studioStockHint.textContent = stock.iso;

    els.studioCameraGrid.innerHTML = CAMERA_ORDER.map((id) => {
      const c = CAMERAS[id];
      const active = state.studioCamera === id;
      return `
        <button type="button" class="studio-opt-btn ${active ? 'active' : ''}" data-studio-camera="${id}">
          <span>${c.short}</span>
        </button>
      `;
    }).join('');

    els.studioFilmGrid.innerHTML = FILM_GUIDE_ORDER.map((id) => {
      const s = STOCKS[id];
      const active = state.studioStock === id;
      return `
        <button type="button" class="studio-opt-btn ${active ? 'active' : ''}" data-studio-film="${id}">
          <span class="stock-swatch ${s.swatchClass}"></span>
          <span>${s.code[state.lang]}</span>
        </button>
      `;
    }).join('');

    els.uploadSingleWrap.hidden = isHalf;
    els.uploadDualWrap.hidden = !isHalf;

    els.exportBorderless.classList.toggle('active', state.studioBorder === 'borderless');
    els.exportFilmstrip.classList.toggle('active', state.studioBorder === 'filmstrip');
    els.studioDateStamp.checked = state.studioDateStamp;
  }

  let studioToken = 0;
  async function renderStudioCanvas(exportWidth = 1080) {
    const token = ++studioToken;
    const cam = CAMERAS[state.studioCamera];
    const stock = STOCKS[state.studioStock];
    const isHalf = cam.format === 'half';

    els.studioPreviewCombo.textContent = `${cam.name.toUpperCase()} × ${stock.name.en.toUpperCase()}`;
    els.studioRecipeNote.textContent = buildPairingNote(state.studioCamera, state.studioStock);

    let imgs = [];
    try {
      const sampleImgs = await resolveSceneImages(state.studioSampleIndex, state.studioCamera);
      if (isHalf) {
        const leftImg = state.studioUserLeft || state.studioUserSingle || sampleImgs[0];
        const rightImg = state.studioUserRight || sampleImgs[1] || leftImg;
        imgs = [leftImg, rightImg];
      } else {
        const singleImg = state.studioUserSingle || state.studioUserLeft || sampleImgs[0];
        imgs = [singleImg];
      }
      if (token !== studioToken) return;

      renderAnalogToCanvas(els.studioCanvas, imgs, {
        cameraId: state.studioCamera,
        stockId: state.studioStock,
        width: exportWidth,
        border: state.studioBorder,
        dateStamp: state.studioDateStamp
      });

      const outW = 1800 + (state.studioBorder === 'filmstrip' ? Math.round(1800 * 0.08) : 0);
      const outH = 1200 + (state.studioBorder === 'filmstrip' ? Math.round(1200 * 0.34) : 0);
      els.studioPreviewRes.textContent = `${outW} × ${outH} PX JPEG`;
    } catch {
      // Ignore transient errors
    }
  }

  function handleStudioFile(file, slot) {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        if (slot === 'single') {
          state.studioUserSingle = img;
          els.dropzoneSingleTitle.textContent = file.name;
        } else if (slot === 'left') {
          state.studioUserLeft = img;
          els.dropzoneLeftTitle.textContent = file.name;
        } else if (slot === 'right') {
          state.studioUserRight = img;
          els.dropzoneRightTitle.textContent = file.name;
        }
        els.studioStatus.textContent =
          state.lang === 'zh'
            ? `已於本機載入：${file.name}`
            : `Loaded locally: ${file.name}`;
        renderStudioCanvas();
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  async function downloadStudioHighRes() {
    const cam = CAMERAS[state.studioCamera];
    const stock = STOCKS[state.studioStock];
    els.studioStatus.textContent =
      state.lang === 'zh' ? '正在本機暗房輸出高解像成品…' : 'Rendering high-resolution analog JPEG…';

    try {
      const sampleImgs = await resolveSceneImages(state.studioSampleIndex, state.studioCamera);
      const isHalf = cam.format === 'half';
      const imgs = isHalf
        ? [
            state.studioUserLeft || state.studioUserSingle || sampleImgs[0],
            state.studioUserRight || sampleImgs[1] || state.studioUserLeft || sampleImgs[0]
          ]
        : [state.studioUserSingle || state.studioUserLeft || sampleImgs[0]];

      const outCanvas = document.createElement('canvas');
      renderAnalogToCanvas(outCanvas, imgs, {
        cameraId: state.studioCamera,
        stockId: state.studioStock,
        width: 1800,
        border: state.studioBorder,
        dateStamp: state.studioDateStamp
      });

      const dataUrl = outCanvas.toDataURL('image/jpeg', 0.93);
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `analog-${cam.id}-${stock.id}.jpg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      playMechanicalShutter();
      els.studioStatus.textContent =
        state.lang === 'zh'
          ? `已下載 analog-${cam.id}-${stock.id}.jpg（${outCanvas.width}×${outCanvas.height}）`
          : `Downloaded analog-${cam.id}-${stock.id}.jpg (${outCanvas.width}×${outCanvas.height})`;
    } catch {
      els.studioStatus.textContent =
        state.lang === 'zh' ? '輸出時發生錯誤，請重新上傳相片再試。' : 'Export failed—please re-select your photo and try again.';
    }
  }

  /* ------------------------------------------------------------------------
     15. CONTACT SHEET & OPTICAL LOUPE MODAL
     ------------------------------------------------------------------------ */
  function renderContactSheet() {
    const visibleFrames = FRAMES.filter((f) => state.filter === 'all' || f.categories.includes(state.filter));
    els.filmTableSurface.setAttribute('data-layout', state.layout);
    els.modeStrip.classList.toggle('active', state.layout === 'strip');
    els.modeGrid.classList.toggle('active', state.layout === 'grid');

    const selCount = state.selects.size;
    els.selectsCountText.textContent =
      state.lang === 'zh' ? `已標記 ${selCount} 張選片` : `${selCount} Selects`;

    const stockRebate = STOCKS[state.stock].rebate;
    const holeCount = Math.max(24, visibleFrames.length * 9);
    const holesHtml = '<span class="sprocket"></span>'.repeat(holeCount);
    els.sprocketsTop.innerHTML = holesHtml;
    els.sprocketsBottom.innerHTML = holesHtml;

    const topMarks = [];
    const bottomMarks = [];
    for (let i = 0; i < Math.max(4, visibleFrames.length); i++) {
      topMarks.push(`<span>${stockRebate}</span>`);
      const ref = visibleFrames[i % visibleFrames.length];
      bottomMarks.push(`<span>${ref ? ref.rebateCode : '▲ 00'}  ·  NICHOLES LEE SAMPLE ROLL</span>`);
    }
    els.rebateTop.innerHTML = topMarks.join('');
    els.rebateBottom.innerHTML = bottomMarks.join('');

    els.filmFramesTrack.innerHTML = visibleFrames
      .map((frame) => {
        const globalIdx = FRAMES.findIndex((item) => item.id === frame.id);
        const isSelected = state.selects.has(frame.id);
        const isActive = globalIdx === state.activeIndex;
        const isHalf = frame.format === 'half';

        const mediaHtml = isHalf
          ? `<div class="card-diptych">
               <img src="${frame.images[0]}" alt="${frame.title[state.lang]} (A)" loading="lazy" />
               <img src="${frame.images[1]}" alt="${frame.title[state.lang]} (B)" loading="lazy" />
             </div>`
          : `<img src="${frame.images[0]}" alt="${frame.title[state.lang]}" loading="lazy" />`;

        return `
          <article class="film-card ${isSelected ? 'is-selected' : ''} ${isActive ? 'active-in-vf' : ''}" data-frame-id="${frame.id}" data-index="${globalIdx}">
            <div class="film-card-rebate mono">
              <span>${frame.rebateCode}</span>
              <span>${isHalf ? 'H35N HALF' : '35MM FULL'}</span>
            </div>
            <div class="film-card-media" data-action="inspect" data-index="${globalIdx}">
              ${mediaHtml}
              <div class="card-hover-overlay">
                <button type="button" class="card-quick-btn" data-action="load-vf" data-index="${globalIdx}">${t('btn.viewfinder')}</button>
                <button type="button" class="card-quick-btn" data-action="inspect" data-index="${globalIdx}">${t('btn.inspect')} ↗</button>
              </div>
            </div>
            <div class="film-card-footer">
              <div>
                <h3 class="film-card-title">${frame.title[state.lang]}</h3>
                <p class="film-card-loc mono">${frame.location[state.lang]} · ${frame.nativeStock}</p>
              </div>
              <button type="button" class="grease-toggle" data-action="toggle-select" data-frame-id="${frame.id}" aria-pressed="${isSelected}" aria-label="Mark select">✓</button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  let loupeToken = 0;
  async function renderLoupeModal() {
    const token = ++loupeToken;
    const frame = FRAMES[state.loupeIndex];
    const cam = CAMERAS[state.camera];
    const stock = STOCKS[state.stock];
    const isSelected = state.selects.has(frame.id);

    els.loupeFrameCode.textContent =
      state.lang === 'zh' ? `第 ${frame.code} 格` : `FRAME ${frame.code}`;
    els.loupeFormatLabel.textContent = cam.formatLabel[state.lang];
    els.loupeActiveStock.textContent = `${cam.short.toUpperCase()} × ${stock.code[state.lang]}`;

    els.loupeLocationEyebrow.textContent = frame.locationShort[state.lang];
    els.loupeTitle.textContent = frame.title[state.lang];
    els.loupeStory.textContent = frame.story[state.lang];

    els.loupeMagnifierToggle.classList.toggle('active', state.loupeMagnifier);
    els.loupeMagnifierToggle.setAttribute('aria-pressed', String(state.loupeMagnifier));
    els.loupeStage.classList.toggle('loupe-active', state.loupeMagnifier);

    els.loupeSelectToggle.setAttribute('aria-pressed', String(isSelected));
    const selLabel = els.loupeSelectToggle.querySelector('[data-i18n]');
    if (selLabel) selLabel.textContent = isSelected ? t('loupe.selected') : t('loupe.select');

    const exifItems = [
      [t('exif.camera'), cam.name],
      [t('exif.film'), stock.name[state.lang]],
      [t('exif.exposure'), `${cam.aperture} · ${cam.shutter} · ${stock.iso}`],
      [t('exif.format'), cam.format === 'half' ? '18×24mm Half-Frame' : '24×36mm Full-Frame'],
      [t('exif.location'), frame.location[state.lang]],
      [t('exif.date'), frame.date[state.lang]]
    ];

    els.loupeExifGrid.innerHTML = exifItems
      .map(
        ([k, v]) => `
        <div class="exif-cell">
          <span class="exif-k">${k}</span>
          <span class="exif-v">${v}</span>
        </div>
      `
      )
      .join('');

    try {
      const imgs = await resolveSceneImages(state.loupeIndex, state.camera);
      if (token !== loupeToken) return;
      renderAnalogToCanvas(els.loupeCanvas, imgs, {
        cameraId: state.camera,
        stockId: state.stock,
        width: 1200,
        border: 'borderless',
        dateStamp: false
      });
      state.loupeDataUrl = els.loupeCanvas.toDataURL('image/jpeg', 0.92);
    } catch {
      // Ignore
    }
  }

  function openLoupe(index) {
    state.loupeIndex = ((index % FRAMES.length) + FRAMES.length) % FRAMES.length;
    state.loupeOpen = true;
    els.loupeModal.hidden = false;
    document.body.style.overflow = 'hidden';
    renderLoupeModal();
    els.loupeClose.focus();
  }

  function closeLoupe() {
    state.loupeOpen = false;
    els.loupeModal.hidden = true;
    els.loupeLens.classList.remove('visible');
    document.body.style.overflow = '';
  }

  function updateLoupeLens(e) {
    if (!state.loupeOpen || !state.loupeMagnifier || !state.loupeDataUrl) {
      els.loupeLens.classList.remove('visible');
      return;
    }
    const rect = els.loupeStage.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
      els.loupeLens.classList.remove('visible');
      return;
    }

    const lensSize = els.loupeLens.offsetWidth || 158;
    const zoom = 2.2;
    els.loupeLens.style.left = `${x}px`;
    els.loupeLens.style.top = `${y}px`;
    els.loupeLens.style.backgroundImage = `url("${state.loupeDataUrl}")`;
    els.loupeLens.style.backgroundSize = `${rect.width * zoom}px ${rect.height * zoom}px`;
    els.loupeLens.style.backgroundPosition = `${-(x * zoom - lensSize / 2)}px ${-(y * zoom - lensSize / 2)}px`;
    els.loupeLens.classList.add('visible');
  }

  /* ------------------------------------------------------------------------
     16. SHUTTER RELEASE & FULL RENDER ORCHESTRATION
     ------------------------------------------------------------------------ */
  function fireShutterAndGo(targetIndex, { playSound = true } = {}) {
    const normalized = ((targetIndex % FRAMES.length) + FRAMES.length) % FRAMES.length;
    if (state.isFiring) return;
    state.isFiring = true;

    if (playSound) playMechanicalShutter();

    els.btnShutter.classList.add('pressed');
    setTimeout(() => els.btnShutter.classList.remove('pressed'), 130);

    els.shutterCurtain.classList.remove('firing');
    void els.shutterCurtain.offsetWidth;
    els.shutterCurtain.classList.add('firing');
    els.vfStage.classList.add('advancing');

    setTimeout(() => {
      state.activeIndex = normalized;
      renderViewfinder();
      els.vfStage.classList.remove('advancing');
    }, 100);

    setTimeout(() => {
      state.isFiring = false;
    }, 220);
  }

  function renderAll() {
    applyThemeAndAttrs();
    applyStaticI18n();
    renderLoaderControls();
    renderViewfinder();
    populateCompareSelects();
    updateCompareDivider(state.comparePos);
    renderCompareLab();
    renderFilmGuide();
    renderStudioControls();
    renderStudioCanvas();
    renderContactSheet();
    if (state.loupeOpen) renderLoupeModal();
  }

  /* ------------------------------------------------------------------------
     17. EVENT WIRING
     ------------------------------------------------------------------------ */
  els.soundToggle.addEventListener('click', () => {
    state.soundOn = !state.soundOn;
    persistState();
    applyThemeAndAttrs();
    if (state.soundOn) playMechanicalShutter();
  });

  els.themeToggle.addEventListener('click', () => {
    state.theme = state.theme === 'darkroom' ? 'lighttable' : 'darkroom';
    persistState();
    applyThemeAndAttrs();
  });

  els.langToggle.addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'zh' : 'en';
    persistState();
    renderAll();
  });

  els.hudToggle.addEventListener('click', () => {
    state.hudOn = !state.hudOn;
    applyThemeAndAttrs();
  });

  // Viewfinder Camera & Film Pickers
  els.cameraSelector.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-camera]');
    if (!btn) return;
    state.camera = btn.dataset.camera;
    persistState();
    applyThemeAndAttrs();
    renderLoaderControls();
    renderViewfinder();
    renderFilmGuide();
    renderCompareLab();
  });

  els.stockPills.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-stock]');
    if (!btn) return;
    state.stock = btn.dataset.stock;
    persistState();
    applyThemeAndAttrs();
    renderLoaderControls();
    renderViewfinder();
    renderFilmGuide();
    renderContactSheet();
  });

  els.scenePills.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-scene-idx]');
    if (!btn) return;
    fireShutterAndGo(Number(btn.dataset.sceneIdx));
  });

  els.btnShutter.addEventListener('click', () => fireShutterAndGo(state.activeIndex + 1));
  els.btnNext.addEventListener('click', () => fireShutterAndGo(state.activeIndex + 1));
  els.btnPrev.addEventListener('click', () => fireShutterAndGo(state.activeIndex - 1));
  els.btnOpenLoupe.addEventListener('click', () => openLoupe(state.activeIndex));
  els.vfViewport.addEventListener('click', () => openLoupe(state.activeIndex));

  els.btnSendToStudio.addEventListener('click', () => {
    state.studioCamera = state.camera;
    state.studioStock = state.stock === 'original' ? 'gold200' : state.stock;
    state.studioSampleIndex = state.activeIndex;
    renderStudioControls();
    renderStudioCanvas();
    document.getElementById('studio').scrollIntoView({ behavior: 'smooth' });
  });

  // Viewfinder Rangefinder Parallax
  els.vfViewport.addEventListener('mousemove', (e) => {
    const r = els.vfViewport.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    els.vfReticle.style.transform = `translate(calc(-50% + ${nx * 10}px), calc(-50% + ${ny * 8}px))`;
    els.vfReticle.style.setProperty('--prism-shift', `${nx * 5}px`);
  });

  els.vfViewport.addEventListener('mouseleave', () => {
    els.vfReticle.style.transform = 'translate(-50%, -50%)';
    els.vfReticle.style.setProperty('--prism-shift', '0px');
  });

  // A/B Compare Controls & Dragging
  els.compareSelectA.addEventListener('change', () => {
    state.compareA = els.compareSelectA.value;
    renderCompareLab();
  });

  els.compareSelectB.addEventListener('change', () => {
    state.compareB = els.compareSelectB.value;
    renderCompareLab();
  });

  els.compareSelectScene.addEventListener('change', () => {
    state.compareScene = Number(els.compareSelectScene.value);
    renderCompareLab();
  });

  let draggingCompare = false;
  const setCompareFromClientX = (clientX) => {
    const r = els.compareViewport.getBoundingClientRect();
    const pct = ((clientX - r.left) / r.width) * 100;
    updateCompareDivider(pct);
  };

  els.compareViewport.addEventListener('pointerdown', (e) => {
    draggingCompare = true;
    els.compareViewport.setPointerCapture(e.pointerId);
    setCompareFromClientX(e.clientX);
  });

  els.compareViewport.addEventListener('pointermove', (e) => {
    if (!draggingCompare) return;
    setCompareFromClientX(e.clientX);
  });

  els.compareViewport.addEventListener('pointerup', () => {
    draggingCompare = false;
  });

  els.compareDivider.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      updateCompareDivider(state.comparePos - 4);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      updateCompareDivider(state.comparePos + 4);
    }
  });

  // Film Guide & Camera Reference Actions
  els.filmGuideGrid.addEventListener('click', (e) => {
    const vfBtn = e.target.closest('[data-guide-vf]');
    if (vfBtn) {
      state.stock = vfBtn.dataset.guideVf;
      persistState();
      applyThemeAndAttrs();
      renderLoaderControls();
      renderViewfinder();
      renderFilmGuide();
      renderContactSheet();
      document.getElementById('demonstrator').scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const stBtn = e.target.closest('[data-guide-studio]');
    if (stBtn) {
      state.studioStock = stBtn.dataset.guideStudio;
      renderStudioControls();
      renderStudioCanvas();
      document.getElementById('studio').scrollIntoView({ behavior: 'smooth' });
    }
  });

  els.camerasRefGrid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-ref-camera]');
    if (!card) return;
    state.camera = card.dataset.refCamera;
    persistState();
    applyThemeAndAttrs();
    renderLoaderControls();
    renderViewfinder();
    renderFilmGuide();
    document.getElementById('demonstrator').scrollIntoView({ behavior: 'smooth' });
  });

  // Create Your Own Analog Studio Events
  els.studioCameraGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-studio-camera]');
    if (!btn) return;
    state.studioCamera = btn.dataset.studioCamera;
    renderStudioControls();
    renderStudioCanvas();
  });

  els.studioFilmGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-studio-film]');
    if (!btn) return;
    state.studioStock = btn.dataset.studioFilm;
    renderStudioControls();
    renderStudioCanvas();
  });

  els.studioUseSample.addEventListener('click', () => {
    state.studioUserSingle = null;
    state.studioUserLeft = null;
    state.studioUserRight = null;
    state.studioSampleIndex = (state.studioSampleIndex + 1) % FRAMES.length;
    els.dropzoneSingleTitle.textContent = t('studio.uploadSingle');
    els.dropzoneLeftTitle.textContent = t('studio.uploadLeft');
    els.dropzoneRightTitle.textContent = t('studio.uploadRight');
    els.studioStatus.textContent = '';
    renderStudioCanvas();
  });

  els.fileInputSingle.addEventListener('change', (e) => handleStudioFile(e.target.files[0], 'single'));
  els.fileInputLeft.addEventListener('change', (e) => handleStudioFile(e.target.files[0], 'left'));
  els.fileInputRight.addEventListener('change', (e) => handleStudioFile(e.target.files[0], 'right'));

  // Drag-and-drop support on dropzones
  [
    [els.dropzoneSingle, 'single'],
    [els.dropzoneLeft, 'left'],
    [els.dropzoneRight, 'right']
  ].forEach(([zone, slot]) => {
    zone.addEventListener('dragover', (e) => {
      e.preventDefault();
      zone.classList.add('drag-over');
    });
    zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      zone.classList.remove('drag-over');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleStudioFile(e.dataTransfer.files[0], slot);
      }
    });
  });

  [els.exportBorderless, els.exportFilmstrip].forEach((btn) => {
    btn.addEventListener('click', () => {
      state.studioBorder = btn.dataset.border;
      renderStudioControls();
      renderStudioCanvas();
    });
  });

  els.studioDateStamp.addEventListener('change', () => {
    state.studioDateStamp = els.studioDateStamp.checked;
    renderStudioCanvas();
  });

  els.studioDownloadBtn.addEventListener('click', downloadStudioHighRes);

  // Contact Sheet Events
  els.filterTabs.addEventListener('click', (e) => {
    const tab = e.target.closest('.filter-tab');
    if (!tab) return;
    state.filter = tab.dataset.filter;
    els.filterTabs.querySelectorAll('.filter-tab').forEach((btn) => {
      btn.classList.toggle('active', btn === tab);
      btn.setAttribute('aria-selected', String(btn === tab));
    });
    renderContactSheet();
  });

  [els.modeStrip, els.modeGrid].forEach((btn) => {
    btn.addEventListener('click', () => {
      state.layout = btn.dataset.layout;
      persistState();
      renderContactSheet();
    });
  });

  els.filmFramesTrack.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('[data-action="toggle-select"]');
    if (toggleBtn) {
      e.stopPropagation();
      const id = toggleBtn.dataset.frameId;
      if (state.selects.has(id)) state.selects.delete(id);
      else state.selects.add(id);
      persistState();
      renderContactSheet();
      if (state.loupeOpen) renderLoupeModal();
      return;
    }

    const loadVfBtn = e.target.closest('[data-action="load-vf"]');
    if (loadVfBtn) {
      e.stopPropagation();
      const idx = Number(loadVfBtn.dataset.index);
      const fr = FRAMES[idx];
      if (fr && fr.recommendedCamera) state.camera = fr.recommendedCamera;
      if (fr && fr.recommendedStock) state.stock = fr.recommendedStock;
      persistState();
      applyThemeAndAttrs();
      renderLoaderControls();
      fireShutterAndGo(idx);
      renderFilmGuide();
      document.getElementById('demonstrator').scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const inspectEl = e.target.closest('[data-action="inspect"]');
    if (inspectEl) openLoupe(Number(inspectEl.dataset.index));
  });

  // Loupe Modal Events
  els.loupeClose.addEventListener('click', closeLoupe);
  els.loupeBackdrop.addEventListener('click', closeLoupe);
  els.loupePrev.addEventListener('click', () => {
    state.loupeIndex = (state.loupeIndex - 1 + FRAMES.length) % FRAMES.length;
    renderLoupeModal();
  });
  els.loupeNext.addEventListener('click', () => {
    state.loupeIndex = (state.loupeIndex + 1) % FRAMES.length;
    renderLoupeModal();
  });
  els.loupeMagnifierToggle.addEventListener('click', () => {
    state.loupeMagnifier = !state.loupeMagnifier;
    if (!state.loupeMagnifier) els.loupeLens.classList.remove('visible');
    renderLoupeModal();
  });
  els.loupeSelectToggle.addEventListener('click', () => {
    const id = FRAMES[state.loupeIndex].id;
    if (state.selects.has(id)) state.selects.delete(id);
    else state.selects.add(id);
    persistState();
    renderContactSheet();
    renderLoupeModal();
  });
  els.loupeLoadVf.addEventListener('click', () => {
    const idx = state.loupeIndex;
    closeLoupe();
    fireShutterAndGo(idx);
    document.getElementById('demonstrator').scrollIntoView({ behavior: 'smooth' });
  });
  els.loupeLoadStudio.addEventListener('click', () => {
    state.studioCamera = state.camera;
    state.studioStock = state.stock === 'original' ? 'gold200' : state.stock;
    state.studioSampleIndex = state.loupeIndex;
    state.studioUserSingle = null;
    state.studioUserLeft = null;
    state.studioUserRight = null;
    closeLoupe();
    renderStudioControls();
    renderStudioCanvas();
    document.getElementById('studio').scrollIntoView({ behavior: 'smooth' });
  });
  els.loupeStage.addEventListener('mousemove', updateLoupeLens);
  els.loupeStage.addEventListener('mouseleave', () => els.loupeLens.classList.remove('visible'));

  // Keyboard Shortcuts
  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (state.loupeOpen) {
      if (e.key === 'Escape') closeLoupe();
      else if (e.key === 'ArrowRight') {
        state.loupeIndex = (state.loupeIndex + 1) % FRAMES.length;
        renderLoupeModal();
      } else if (e.key === 'ArrowLeft') {
        state.loupeIndex = (state.loupeIndex - 1 + FRAMES.length) % FRAMES.length;
        renderLoupeModal();
      } else if (e.key.toLowerCase() === 'l') {
        state.loupeMagnifier = !state.loupeMagnifier;
        if (!state.loupeMagnifier) els.loupeLens.classList.remove('visible');
        renderLoupeModal();
      }
      return;
    }

    if (e.code === 'Space' && tag !== 'BUTTON' && tag !== 'A') {
      e.preventDefault();
      fireShutterAndGo(state.activeIndex + 1);
    } else if (e.key === 'ArrowRight' && document.activeElement !== els.compareDivider) {
      fireShutterAndGo(state.activeIndex + 1);
    } else if (e.key === 'ArrowLeft' && document.activeElement !== els.compareDivider) {
      fireShutterAndGo(state.activeIndex - 1);
    } else if (e.key.toLowerCase() === 'l') {
      openLoupe(state.activeIndex);
    } else if (e.key.toLowerCase() === 't') {
      state.theme = state.theme === 'darkroom' ? 'lighttable' : 'darkroom';
      persistState();
      applyThemeAndAttrs();
    }
  });

  // Active Navigation Highlight on Scroll
  const sections = ['demonstrator', 'compare', 'film-guide', 'studio', 'contact-sheet']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = Array.from(document.querySelectorAll('.deck-nav .nav-link'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
            });
          }
        });
      },
      { rootMargin: '-32% 0px -58% 0px' }
    );
    sections.forEach((sec) => io.observe(sec));
  }

  // Initial Mount
  renderAll();
})();
