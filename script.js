/* ==========================================================================
   HitungRuang — Script Interaktif Rumus Bangun Ruang 3D
   Mencakup: 7 Bangun Ruang, Viewer 3D Three.js, Animasi Jaring-jaring,
   Kalkulator + Langkah KaTeX, Mode Kuis Cerita, Cheat Sheet, & Tema.
   ========================================================================== */

(function () {
    "use strict";

    /* ----------------------------------------------------------------------
       1. FORMAT ANGKA & DETEKSI PREFERENSI GERAK
       ---------------------------------------------------------------------- */
    const formatAngka = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 });
    const formatPresisi = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 4 });
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    function kurangiGerak() {
        return reducedMotionQuery.matches;
    }

    /* ----------------------------------------------------------------------
       2. DEFINISI 7 BANGUN RUANG (AKSEN, DIMENSI, RUMUS, FAKTA SERU)
       ---------------------------------------------------------------------- */
    const DAFTAR_BANGUN = [
        {
            id: "kubus",
            nama: "Kubus",
            singkat: "6 sisi sama",
            punyaPi: false,
            punyaJaring: true,
            aksenTerang: "#516d1c",
            aksenGelap: "#c9f25f",
            warna3D: 0x8fb83a,
            ikonSvg: '<svg class="shape-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>',
            dimensi: [
                { key: "s", label: "Panjang rusuk", simbol: "s", default: 8, min: 1, max: 30, step: 0.5 }
            ],
            hitung(d) {
                const s = d.s;
                const volume = s * s * s;
                const luasPermukaan = 6 * s * s;
                return { volume, luasPermukaan, luasSelimut: null };
            },
            rumusUmum: [
                { nama: "Volume", tex: "V = s^3", html: "V = s³" },
                { nama: "Luas Permukaan", tex: "L_p = 6 \\times s^2", html: "Lp = 6 × s²" }
            ],
            langkah(d, h, u) {
                const s = formatAngka.format(d.s);
                return [
                    {
                        label: "Volume",
                        tex: `V = ${s}^3 = ${s} \\times ${s} \\times ${s} = ${formatAngka.format(h.volume)}\\text{ ${u}}^3`,
                        html: `V = ${s}³ = ${formatAngka.format(h.volume)} ${u}³`
                    },
                    {
                        label: "Luas Permukaan",
                        tex: `L_p = 6 \\times ${s}^2 = 6 \\times ${formatAngka.format(d.s * d.s)} = ${formatAngka.format(h.luasPermukaan)}\\text{ ${u}}^2`,
                        html: `Lp = 6 × ${s}² = ${formatAngka.format(h.luasPermukaan)} ${u}²`
                    }
                ];
            },
            cheat: {
                v: "V = s^3",
                lp: "L_p = 6s^2",
                ls: "\\text{—}",
                ket: "s = panjang rusuk"
            },
            footerRingkas: "V = s³ <i>·</i> Lp = 6s²",
            fakta: {
                benda: "Dadu & Rubik's Cube",
                judul: "Semua rusuk dan sisinya identik",
                teks: "Dadu permainan standar berbentuk kubus supaya peluang munculnya angka 1 sampai 6 adil. Setiap kubus punya 6 sisi persegi, 12 rusuk sama panjang, dan 8 titik sudut.",
                tips: "Ingat angka 3 untuk pangkat Volume (s³) dan angka 6 sisi untuk Luas Permukaan (6s²)."
            }
        },
        {
            id: "balok",
            nama: "Balok",
            singkat: "p × l × t",
            punyaPi: false,
            punyaJaring: true,
            aksenTerang: "#c4563a",
            aksenGelap: "#f39479",
            warna3D: 0xed795b,
            ikonSvg: '<svg class="shape-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 8l6-3h12l-6 3H3z"/><path d="M3 8v9h12V8"/><path d="M15 17l6-3V5"/></svg>',
            dimensi: [
                { key: "p", label: "Panjang", simbol: "p", default: 12, min: 1, max: 30, step: 0.5 },
                { key: "l", label: "Lebar", simbol: "l", default: 7, min: 1, max: 30, step: 0.5 },
                { key: "t", label: "Tinggi", simbol: "t", default: 6, min: 1, max: 30, step: 0.5 }
            ],
            hitung(d) {
                const { p, l, t } = d;
                const volume = p * l * t;
                const luasSelimut = 2 * t * (p + l);
                const luasPermukaan = 2 * (p * l + p * t + l * t);
                return { volume, luasPermukaan, luasSelimut };
            },
            rumusUmum: [
                { nama: "Volume", tex: "V = p \\times l \\times t", html: "V = p × l × t" },
                { nama: "Luas Permukaan", tex: "L_p = 2(pl + pt + lt)", html: "Lp = 2(pl + pt + lt)" },
                { nama: "Luas Selimut (Dinding)", tex: "L_s = 2t(p + l)", html: "Ls = 2t(p + l)" }
            ],
            langkah(d, h, u) {
                const p = formatAngka.format(d.p);
                const l = formatAngka.format(d.l);
                const t = formatAngka.format(d.t);
                const pl = formatAngka.format(d.p * d.l);
                const pt = formatAngka.format(d.p * d.t);
                const lt = formatAngka.format(d.l * d.t);
                return [
                    {
                        label: "Volume",
                        tex: `V = ${p} \\times ${l} \\times ${t} = ${formatAngka.format(h.volume)}\\text{ ${u}}^3`,
                        html: `V = ${p} × ${l} × ${t} = ${formatAngka.format(h.volume)} ${u}³`
                    },
                    {
                        label: "Luas Selimut",
                        tex: `L_s = 2 \\times ${t} \\times (${p} + ${l}) = ${formatAngka.format(h.luasSelimut)}\\text{ ${u}}^2`,
                        html: `Ls = 2 × ${t} × (${p} + ${l}) = ${formatAngka.format(h.luasSelimut)} ${u}²`
                    },
                    {
                        label: "Luas Permukaan",
                        tex: `L_p = 2(${pl} + ${pt} + ${lt}) = ${formatAngka.format(h.luasPermukaan)}\\text{ ${u}}^2`,
                        html: `Lp = 2(${pl} + ${pt} + ${lt}) = ${formatAngka.format(h.luasPermukaan)} ${u}²`
                    }
                ];
            },
            cheat: {
                v: "V = p \\cdot l \\cdot t",
                lp: "L_p = 2(pl + pt + lt)",
                ls: "L_s = 2t(p + l)",
                ket: "p = panjang, l = lebar, t = tinggi"
            },
            footerRingkas: "V = p × l × t <i>·</i> Lp = 2(pl + pt + lt)",
            fakta: {
                benda: "Kotak Sepatu & Akuarium",
                judul: "Tiga pasang sisi yang saling berhadapan",
                teks: "Kamar tidur, batu bata, hingga kemasan susu kotak rata-rata berbentuk balok. Saat mengecat dinding ruangan tanpa lantai dan plafon, kamu sebenarnya menghitung luas selimut balok!",
                tips: "Pasangkan 3 huruf (p, l, t) berdua-dua: pl + pt + lt, lalu kalikan 2."
            }
        },
        {
            id: "prisma",
            nama: "Prisma Segitiga",
            singkat: "Alas Δ sama kaki",
            punyaPi: false,
            punyaJaring: false,
            aksenTerang: "#2c6e63",
            aksenGelap: "#6dd3c1",
            warna3D: 0x47a897,
            ikonSvg: '<svg class="shape-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 18L9 6l5 12H4z"/><path d="M9 6h9l4 12h-8"/><path d="M14 18l4-12" opacity="0.45"/></svg>',
            dimensi: [
                { key: "a", label: "Alas segitiga", simbol: "a", default: 8, min: 1, max: 30, step: 0.5 },
                { key: "ta", label: "Tinggi segitiga alas", simbol: "tₐ", default: 6, min: 1, max: 30, step: 0.5 },
                { key: "tp", label: "Tinggi prisma", simbol: "tₚ", default: 12, min: 1, max: 35, step: 0.5 }
            ],
            hitung(d) {
                const { a, ta, tp } = d;
                const sisiMiring = Math.hypot(a / 2, ta);
                const luasAlas = 0.5 * a * ta;
                const kelilingAlas = a + 2 * sisiMiring;
                const volume = luasAlas * tp;
                const luasSelimut = kelilingAlas * tp;
                const luasPermukaan = 2 * luasAlas + luasSelimut;
                return { volume, luasPermukaan, luasSelimut, luasAlas, kelilingAlas, sisiMiring };
            },
            rumusUmum: [
                { nama: "Volume", tex: "V = \\tfrac{1}{2} a \\cdot t_a \\cdot t_p", html: "V = ½ × a × tₐ × tₚ" },
                { nama: "Luas Selimut", tex: "L_s = K_{\\text{alas}} \\times t_p", html: "Ls = K_alas × tₚ" },
                { nama: "Luas Permukaan", tex: "L_p = 2 L_{\\text{alas}} + L_s", html: "Lp = 2 × L_alas + Ls" }
            ],
            langkah(d, h, u) {
                const a = formatAngka.format(d.a);
                const ta = formatAngka.format(d.ta);
                const tp = formatAngka.format(d.tp);
                const la = formatAngka.format(h.luasAlas);
                const sm = formatAngka.format(h.sisiMiring);
                const ka = formatAngka.format(h.kelilingAlas);
                return [
                    {
                        label: "Luas & Keliling Alas",
                        tex: `L_a = \\tfrac{1}{2}(${a})(${ta}) = ${la}\\text{ ${u}}^2,\\; c = \\sqrt{(${formatAngka.format(d.a / 2)})^2 + ${ta}^2} \\approx ${sm}\\text{ ${u}}`,
                        html: `L_alas = ${la} ${u}², sisi miring ≈ ${sm} ${u}, K_alas ≈ ${ka} ${u}`
                    },
                    {
                        label: "Volume",
                        tex: `V = ${la} \\times ${tp} = ${formatAngka.format(h.volume)}\\text{ ${u}}^3`,
                        html: `V = ${la} × ${tp} = ${formatAngka.format(h.volume)} ${u}³`
                    },
                    {
                        label: "Luas Selimut",
                        tex: `L_s = ${ka} \\times ${tp} = ${formatAngka.format(h.luasSelimut)}\\text{ ${u}}^2`,
                        html: `Ls = ${ka} × ${tp} = ${formatAngka.format(h.luasSelimut)} ${u}²`
                    },
                    {
                        label: "Luas Permukaan",
                        tex: `L_p = 2(${la}) + ${formatAngka.format(h.luasSelimut)} = ${formatAngka.format(h.luasPermukaan)}\\text{ ${u}}^2`,
                        html: `Lp = 2(${la}) + ${formatAngka.format(h.luasSelimut)} = ${formatAngka.format(h.luasPermukaan)} ${u}²`
                    }
                ];
            },
            cheat: {
                v: "V = L_a \\cdot t_p",
                lp: "L_p = 2L_a + K_a \\cdot t_p",
                ls: "L_s = K_a \\cdot t_p",
                ket: "a = alas Δ, tₐ = tinggi Δ, tₚ = tinggi prisma"
            },
            footerRingkas: "V = ½ × a × tₐ × tₚ <i>·</i> Lp = 2La + Ka × tₚ",
            fakta: {
                benda: "Tenda Kemah & Cokelat Toblerone",
                judul: "Bentuk atap yang kokoh menahan air hujan",
                teks: "Tenda pramuka dan kemasan cokelat Toblerone menggunakan bentuk prisma segitiga. Bidang miringnya membuat air cepat mengalir turun dan strukturnya kaku terhadap tekanan.",
                tips: "Semua prisma punya pola volume yang sama: Luas Alas × Tinggi Prisma."
            }
        },
        {
            id: "limas",
            nama: "Limas Segiempat",
            singkat: "Alas persegi",
            punyaPi: false,
            punyaJaring: false,
            aksenTerang: "#9a6717",
            aksenGelap: "#ebc165",
            warna3D: 0xd9a441,
            ikonSvg: '<svg class="shape-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3L4 17l8 4 8-4L12 3z"/><path d="M12 3v18"/></svg>',
            dimensi: [
                { key: "s", label: "Sisi alas persegi", simbol: "s", default: 10, min: 1, max: 30, step: 0.5 },
                { key: "t", label: "Tinggi limas", simbol: "t", default: 12, min: 1, max: 35, step: 0.5 }
            ],
            hitung(d) {
                const { s, t } = d;
                const luasAlas = s * s;
                const tinggiSisi = Math.hypot(s / 2, t);
                const volume = (1 / 3) * luasAlas * t;
                const luasSelimut = 2 * s * tinggiSisi;
                const luasPermukaan = luasAlas + luasSelimut;
                return { volume, luasPermukaan, luasSelimut, luasAlas, tinggiSisi };
            },
            rumusUmum: [
                { nama: "Volume", tex: "V = \\tfrac{1}{3} s^2 t", html: "V = ⅓ × s² × t" },
                { nama: "Tinggi Sisi Tegak", tex: "t_s = \\sqrt{(s/2)^2 + t^2}", html: "tₛ = √((s/2)² + t²)" },
                { nama: "Luas Selimut", tex: "L_s = 2 s \\cdot t_s", html: "Ls = 2 × s × tₛ" },
                { nama: "Luas Permukaan", tex: "L_p = s^2 + 2 s \\cdot t_s", html: "Lp = s² + 2 × s × tₛ" }
            ],
            langkah(d, h, u) {
                const s = formatAngka.format(d.s);
                const t = formatAngka.format(d.t);
                const ts = formatAngka.format(h.tinggiSisi);
                const la = formatAngka.format(h.luasAlas);
                return [
                    {
                        label: "Tinggi Sisi Tegak",
                        tex: `t_s = \\sqrt{(${formatAngka.format(d.s / 2)})^2 + ${t}^2} \\approx ${ts}\\text{ ${u}}`,
                        html: `tₛ = √((${formatAngka.format(d.s / 2)})² + ${t}²) ≈ ${ts} ${u}`
                    },
                    {
                        label: "Volume",
                        tex: `V = \\tfrac{1}{3} \\times ${s}^2 \\times ${t} = ${formatAngka.format(h.volume)}\\text{ ${u}}^3`,
                        html: `V = ⅓ × ${s}² × ${t} = ${formatAngka.format(h.volume)} ${u}³`
                    },
                    {
                        label: "Luas Selimut",
                        tex: `L_s = 2 \\times ${s} \\times ${ts} = ${formatAngka.format(h.luasSelimut)}\\text{ ${u}}^2`,
                        html: `Ls = 2 × ${s} × ${ts} = ${formatAngka.format(h.luasSelimut)} ${u}²`
                    },
                    {
                        label: "Luas Permukaan",
                        tex: `L_p = ${la} + ${formatAngka.format(h.luasSelimut)} = ${formatAngka.format(h.luasPermukaan)}\\text{ ${u}}^2`,
                        html: `Lp = ${la} + ${formatAngka.format(h.luasSelimut)} = ${formatAngka.format(h.luasPermukaan)} ${u}²`
                    }
                ];
            },
            cheat: {
                v: "V = \\tfrac{1}{3} s^2 t",
                lp: "L_p = s^2 + 2s\\,t_s",
                ls: "L_s = 2s\\,t_s",
                ket: "s = sisi alas, t = tinggi, tₛ = √((s/2)²+t²)"
            },
            footerRingkas: "V = ⅓ × s² × t <i>·</i> Lp = s² + 2s·tₛ",
            fakta: {
                benda: "Piramida Giza & Atap Limasan",
                judul: "Volume sepertiga dari balok seukuran",
                teks: "Piramida Agung Giza di Mesir adalah limas segiempat paling terkenal di dunia. Jika kamu mengisi wadah limas dengan air lalu menuangnya ke balok dengan alas dan tinggi sama, butuh tepat 3 kali tuang agar penuh!",
                tips: "Bangun yang punya puncak runcing (limas & kerucut) selalu memakai faktor ⅓ pada volumenya."
            }
        },
        {
            id: "tabung",
            nama: "Tabung",
            singkat: "Alas lingkaran",
            punyaPi: true,
            punyaJaring: true,
            aksenTerang: "#365c7d",
            aksenGelap: "#7fb2dc",
            warna3D: 0x588ab5,
            ikonSvg: '<svg class="shape-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.66 3.13 3 7 3s7-1.34 7-3V6"/></svg>',
            dimensi: [
                { key: "r", label: "Jari-jari alas", simbol: "r", default: 7, min: 1, max: 25, step: 0.5 },
                { key: "t", label: "Tinggi tabung", simbol: "t", default: 14, min: 1, max: 35, step: 0.5 }
            ],
            hitung(d, pi) {
                const { r, t } = d;
                const volume = pi * r * r * t;
                const luasSelimut = 2 * pi * r * t;
                const luasPermukaan = 2 * pi * r * (r + t);
                return { volume, luasPermukaan, luasSelimut };
            },
            rumusUmum: [
                { nama: "Volume", tex: "V = \\pi r^2 t", html: "V = π × r² × t" },
                { nama: "Luas Selimut", tex: "L_s = 2 \\pi r t", html: "Ls = 2 × π × r × t" },
                { nama: "Luas Permukaan", tex: "L_p = 2 \\pi r (r + t)", html: "Lp = 2 × π × r × (r + t)" }
            ],
            langkah(d, h, u, piLabel) {
                const r = formatAngka.format(d.r);
                const t = formatAngka.format(d.t);
                return [
                    {
                        label: "Volume",
                        tex: `V = ${piLabel} \\times ${r}^2 \\times ${t} = ${formatAngka.format(h.volume)}\\text{ ${u}}^3`,
                        html: `V = ${piLabel} × ${r}² × ${t} = ${formatAngka.format(h.volume)} ${u}³`
                    },
                    {
                        label: "Luas Selimut",
                        tex: `L_s = 2 \\times ${piLabel} \\times ${r} \\times ${t} = ${formatAngka.format(h.luasSelimut)}\\text{ ${u}}^2`,
                        html: `Ls = 2 × ${piLabel} × ${r} × ${t} = ${formatAngka.format(h.luasSelimut)} ${u}²`
                    },
                    {
                        label: "Luas Permukaan",
                        tex: `L_p = 2 \\times ${piLabel} \\times ${r} \\times (${r} + ${t}) = ${formatAngka.format(h.luasPermukaan)}\\text{ ${u}}^2`,
                        html: `Lp = 2 × ${piLabel} × ${r} × (${r} + ${t}) = ${formatAngka.format(h.luasPermukaan)} ${u}²`
                    }
                ];
            },
            cheat: {
                v: "V = \\pi r^2 t",
                lp: "L_p = 2\\pi r(r + t)",
                ls: "L_s = 2\\pi r t",
                ket: "r = jari-jari, t = tinggi"
            },
            footerRingkas: "V = πr²t <i>·</i> Ls = 2πrt <i>·</i> Lp = 2πr(r + t)",
            fakta: {
                benda: "Kaleng Minuman & Gelas",
                judul: "Selimutnya ternyata persegi panjang!",
                teks: "Kalau label kertas pada kaleng susu atau botol minuman dilepas lalu dibentangkan, bentuknya persis persegi panjang dengan lebar sama dengan keliling lingkaran (2πr).",
                tips: "Jika jari-jari kelipatan 7 (seperti 7, 14, 21), pilih π = 22/7 agar hitungannya rapi."
            }
        },
        {
            id: "kerucut",
            nama: "Kerucut",
            singkat: "Puncak runcing",
            punyaPi: true,
            punyaJaring: true,
            aksenTerang: "#84435c",
            aksenGelap: "#df91ae",
            warna3D: 0xb86585,
            ikonSvg: '<svg class="shape-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3L5 18c0 1.66 3.13 3 7 3s7-1.34 7-3L12 3z"/><ellipse cx="12" cy="18" rx="7" ry="2.6" opacity="0.45"/></svg>',
            dimensi: [
                { key: "r", label: "Jari-jari alas", simbol: "r", default: 6, min: 1, max: 25, step: 0.5 },
                { key: "t", label: "Tinggi kerucut", simbol: "t", default: 8, min: 1, max: 35, step: 0.5 }
            ],
            hitung(d, pi) {
                const { r, t } = d;
                const s = Math.hypot(r, t);
                const volume = (1 / 3) * pi * r * r * t;
                const luasSelimut = pi * r * s;
                const luasPermukaan = pi * r * (r + s);
                return { volume, luasPermukaan, luasSelimut, s };
            },
            rumusUmum: [
                { nama: "Garis Pelukis", tex: "s = \\sqrt{r^2 + t^2}", html: "s = √(r² + t²)" },
                { nama: "Volume", tex: "V = \\tfrac{1}{3} \\pi r^2 t", html: "V = ⅓ × π × r² × t" },
                { nama: "Luas Selimut", tex: "L_s = \\pi r s", html: "Ls = π × r × s" },
                { nama: "Luas Permukaan", tex: "L_p = \\pi r (r + s)", html: "Lp = π × r × (r + s)" }
            ],
            langkah(d, h, u, piLabel) {
                const r = formatAngka.format(d.r);
                const t = formatAngka.format(d.t);
                const s = formatAngka.format(h.s);
                return [
                    {
                        label: "Garis Pelukis (Pythagoras)",
                        tex: `s = \\sqrt{${r}^2 + ${t}^2} = ${s}\\text{ ${u}}`,
                        html: `s = √(${r}² + ${t}²) = ${s} ${u}`
                    },
                    {
                        label: "Volume",
                        tex: `V = \\tfrac{1}{3} \\times ${piLabel} \\times ${r}^2 \\times ${t} = ${formatAngka.format(h.volume)}\\text{ ${u}}^3`,
                        html: `V = ⅓ × ${piLabel} × ${r}² × ${t} = ${formatAngka.format(h.volume)} ${u}³`
                    },
                    {
                        label: "Luas Selimut",
                        tex: `L_s = ${piLabel} \\times ${r} \\times ${s} = ${formatAngka.format(h.luasSelimut)}\\text{ ${u}}^2`,
                        html: `Ls = ${piLabel} × ${r} × ${s} = ${formatAngka.format(h.luasSelimut)} ${u}²`
                    },
                    {
                        label: "Luas Permukaan",
                        tex: `L_p = ${piLabel} \\times ${r} \\times (${r} + ${s}) = ${formatAngka.format(h.luasPermukaan)}\\text{ ${u}}^2`,
                        html: `Lp = ${piLabel} × ${r} × (${r} + ${s}) = ${formatAngka.format(h.luasPermukaan)} ${u}²`
                    }
                ];
            },
            cheat: {
                v: "V = \\tfrac{1}{3}\\pi r^2 t",
                lp: "L_p = \\pi r(r + s)",
                ls: "L_s = \\pi r s",
                ket: "r = jari-jari, t = tinggi, s = √(r²+t²)"
            },
            footerRingkas: "V = ⅓πr²t <i>·</i> Ls = πrs <i>·</i> Lp = πr(r + s)",
            fakta: {
                benda: "Topi Ulang Tahun & Cone Es Krim",
                judul: "Jaring-jaring selimutnya berbentuk juring",
                teks: "Nasi tumpeng, pembatas jalan (traffic cone), dan topi ulang tahun berbentuk kerucut. Coba buka jaring-jaringnya di viewer 3D: selimut kerucut membuka jadi potongan pizza (juring lingkaran)!",
                tips: "Hafalkan pasangan Pythagoras seperti 3-4-5 atau 6-8-10 supaya cepat mencari garis pelukis s."
            }
        },
        {
            id: "bola",
            nama: "Bola",
            singkat: "Simetris penuh",
            punyaPi: true,
            punyaJaring: false,
            aksenTerang: "#4c4e82",
            aksenGelap: "#9fa2e3",
            warna3D: 0x7275b5,
            ikonSvg: '<svg class="shape-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="8.5" ry="3.2"/><path d="M12 3.5v17" opacity="0.4"/></svg>',
            dimensi: [
                { key: "r", label: "Jari-jari bola", simbol: "r", default: 7, min: 1, max: 25, step: 0.5 }
            ],
            hitung(d, pi) {
                const r = d.r;
                const volume = (4 / 3) * pi * r * r * r;
                const luasPermukaan = 4 * pi * r * r;
                return { volume, luasPermukaan, luasSelimut: null };
            },
            rumusUmum: [
                { nama: "Volume", tex: "V = \\tfrac{4}{3} \\pi r^3", html: "V = ⁴⁄₃ × π × r³" },
                { nama: "Luas Permukaan", tex: "L_p = 4 \\pi r^2", html: "Lp = 4 × π × r²" }
            ],
            langkah(d, h, u, piLabel) {
                const r = formatAngka.format(d.r);
                return [
                    {
                        label: "Volume",
                        tex: `V = \\tfrac{4}{3} \\times ${piLabel} \\times ${r}^3 = ${formatAngka.format(h.volume)}\\text{ ${u}}^3`,
                        html: `V = ⁴⁄₃ × ${piLabel} × ${r}³ = ${formatAngka.format(h.volume)} ${u}³`
                    },
                    {
                        label: "Luas Permukaan",
                        tex: `L_p = 4 \\times ${piLabel} \\times ${r}^2 = ${formatAngka.format(h.luasPermukaan)}\\text{ ${u}}^2`,
                        html: `Lp = 4 × ${piLabel} × ${r}² = ${formatAngka.format(h.luasPermukaan)} ${u}²`
                    }
                ];
            },
            cheat: {
                v: "V = \\tfrac{4}{3}\\pi r^3",
                lp: "L_p = 4\\pi r^2",
                ls: "\\text{—}",
                ket: "r = jari-jari bola"
            },
            footerRingkas: "V = ⁴⁄₃πr³ <i>·</i> Lp = 4πr²",
            fakta: {
                benda: "Bola Sepak & Globe Dunia",
                judul: "Luas kulitnya setara 4 lingkaran penuh",
                teks: "Jika kamu mengupas jeruk yang bentuknya hampir bulat sempurna lalu menata kulitnya rata, luas kulitnya tepat menutupi 4 lingkaran yang berjari-jari sama dengan jeruk itu!",
                tips: "Luas permukaan bola = 4 kali luas lingkaran (4πr²). Volumenya ⁴⁄₃ πr³."
            }
        }
    ];

    const PETA_BANGUN = Object.fromEntries(DAFTAR_BANGUN.map((b) => [b.id, b]));

    /* ----------------------------------------------------------------------
       3. STATE APLIKASI
       ---------------------------------------------------------------------- */
    const state = {
        mode: "kalkulator",
        bangunId: "kubus",
        satuan: "cm",
        piMode: "3.14",
        nilaiDimensi: {},
        netProgress: 0,
        netTarget: 0,
        autoSpin: false,
        kuis: {
            skor: 0,
            streak: 0,
            bestStreak: 0,
            dijawab: 0,
            filter: "all",
            soalAktif: null,
            sudahDijawab: false
        }
    };

    // Isi nilai awal dimensi untuk setiap bangun ruang
    DAFTAR_BANGUN.forEach((b) => {
        state.nilaiDimensi[b.id] = {};
        b.dimensi.forEach((dim) => {
            state.nilaiDimensi[b.id][dim.key] = dim.default;
        });
    });

    function ambilNilaiPi(mode = state.piMode) {
        if (mode === "22/7") return 22 / 7;
        if (mode === "Math.PI") return Math.PI;
        return 3.14;
    }

    function ambilLabelPiTex(mode = state.piMode) {
        if (mode === "22/7") return "\\tfrac{22}{7}";
        if (mode === "Math.PI") return "\\pi";
        return "3{,}14";
    }

    /* ----------------------------------------------------------------------
       4. HELPER RENDER KATEX (DENGAN FALLBACK HTML AMAN)
       ---------------------------------------------------------------------- */
    function renderMath(el, tex, fallbackHtml) {
        if (window.katex && typeof window.katex.render === "function") {
            try {
                window.katex.render(tex, el, { throwOnError: false, displayMode: false });
                return;
            } catch {
                // Lanjut ke fallback HTML jika KaTeX gagal
            }
        }
        el.innerHTML = fallbackHtml || tex;
    }

    /* ----------------------------------------------------------------------
       5. MANAJEMEN TEMA GELAP / TERANG (KEY SAMA DENGAN <head>)
       ---------------------------------------------------------------------- */
    // Deklarasi referensi Three.js lebih awal agar aman dipanggil saat inisialisasi tema
    let scene = null;
    let camera = null;
    let renderer = null;
    let rootGroup = null;
    let gridHelper = null;
    let threeSiap = false;
    let animFrameId = null;

    const themeToggle = document.getElementById("theme-toggle");
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    const temaStorageKey = "hitungRuangTheme";

    function simpanTema(tema) {
        try {
            localStorage.setItem(temaStorageKey, tema);
        } catch {
            return;
        }
    }

    function terapkanTema(tema, simpanPilihan = false) {
        document.documentElement.dataset.theme = tema;
        themeToggle.checked = tema === "dark";
        if (simpanPilihan) {
            simpanTema(tema);
        }
        perbaruiWarnaTema3D();
    }

    let temaTersimpan = null;
    try {
        temaTersimpan = localStorage.getItem(temaStorageKey);
    } catch {
        temaTersimpan = null;
    }

    let penggunaMemilihTema = Boolean(temaTersimpan);
    terapkanTema(temaTersimpan || (systemTheme.matches ? "dark" : "light"));

    themeToggle.addEventListener("change", () => {
        penggunaMemilihTema = true;
        terapkanTema(themeToggle.checked ? "dark" : "light", true);
        renderNavigasiBangun();
        renderCheatSheet();
    });

    systemTheme.addEventListener("change", (event) => {
        if (!penggunaMemilihTema) {
            terapkanTema(event.matches ? "dark" : "light");
        }
    });

    /* ----------------------------------------------------------------------
       6. REFERENSI ELEMEN DOM
       ---------------------------------------------------------------------- */
    const modeButtons = document.querySelectorAll(".mode-btn");
    const modePanels = {
        kalkulator: document.getElementById("view-kalkulator"),
        kuis: document.getElementById("view-kuis"),
        cheatsheet: document.getElementById("view-cheatsheet")
    };
    const shapeNav = document.getElementById("shape-nav");
    const shapeForm = document.getElementById("shape-form");
    const dimensionFields = document.getElementById("dimension-fields");
    const validationBox = document.getElementById("validation-message");
    const piSettingGroup = document.getElementById("pi-setting-group");
    const activeShapeBadge = document.getElementById("active-shape-badge");
    const resultGrid = document.getElementById("result-grid");
    const formulaList = document.getElementById("formula-list");
    const stepsList = document.getElementById("steps-list");
    const funfactObject = document.getElementById("funfact-object");
    const funfactTitle = document.getElementById("funfact-title");
    const funfactText = document.getElementById("funfact-text");
    const funfactTip = document.getElementById("funfact-tip");
    const footerSummary = document.getElementById("footer-summary");
    const viewerHud = document.getElementById("viewer-hud");
    const netControls = document.getElementById("net-controls");
    const toggleNetBtn = document.getElementById("toggle-net-btn");
    const netSlider = document.getElementById("net-slider");
    const netPercent = document.getElementById("net-percent");
    const toggleSpinBtn = document.getElementById("toggle-spin-btn");
    const resetCameraBtn = document.getElementById("reset-camera-btn");
    const zoomInBtn = document.getElementById("zoom-in-btn");
    const zoomOutBtn = document.getElementById("zoom-out-btn");
    const resetValuesBtn = document.getElementById("reset-values-btn");

    /* ----------------------------------------------------------------------
       7. VIEWER 3D INTERAKTIF (THREE.JS) + ANIMASI JARING-JARING
       ---------------------------------------------------------------------- */
    const canvasWrap = document.getElementById("three-canvas-wrap");

    // Status orbit kamera (spherical coordinates)
    const orbit = {
        theta: 0.72,
        phi: 1.08,
        radius: 5.4,
        defaultTheta: 0.72,
        defaultPhi: 1.08,
        defaultRadius: 5.4,
        dragging: false,
        lastX: 0,
        lastY: 0,
        pinchDist: 0
    };

    // Referensi komponen jaring-jaring aktif agar bisa dianimasikan mulus
    let netRig = null;

    function inisialisasiThree() {
        if (!window.THREE || !canvasWrap) return;

        scene = new THREE.Scene();

        const w = canvasWrap.clientWidth || 500;
        const h = canvasWrap.clientHeight || 290;
        camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(w, h);
        canvasWrap.insertBefore(renderer.domElement, canvasWrap.firstChild);

        // Pencahayaan lembut bergaya editorial
        const ambient = new THREE.AmbientLight(0xffffff, 0.78);
        scene.add(ambient);

        const dirLight = new THREE.DirectionalLight(0xffffff, 0.55);
        dirLight.position.set(5, 8, 6);
        scene.add(dirLight);

        const fillLight = new THREE.DirectionalLight(0xffffff, 0.22);
        fillLight.position.set(-5, -3, -4);
        scene.add(fillLight);

        // Grid lantai tipis sebagai referensi bidang datar
        gridHelper = new THREE.GridHelper(8, 12, 0x9aa698, 0xd4dcd2);
        gridHelper.position.y = -1.35;
        gridHelper.material.transparent = true;
        gridHelper.material.opacity = 0.35;
        scene.add(gridHelper);

        rootGroup = new THREE.Group();
        scene.add(rootGroup);

        threeSiap = true;
        perbaruiWarnaTema3D();
        perbaruiPosisiKamera();
        pasangKontrolOrbit();

        // Pantau perubahan ukuran kontainer (responsif)
        if (window.ResizeObserver) {
            const ro = new ResizeObserver(() => {
                if (!threeSiap || state.mode !== "kalkulator") return;
                const nw = canvasWrap.clientWidth;
                const nh = canvasWrap.clientHeight;
                if (nw > 0 && nh > 0) {
                    camera.aspect = nw / nh;
                    camera.updateProjectionMatrix();
                    renderer.setSize(nw, nh);
                }
            });
            ro.observe(canvasWrap);
        }

        mulaiLoopAnimasi();
    }

    function perbaruiWarnaTema3D() {
        if (!threeSiap || !gridHelper) return;
        const gelap = document.documentElement.dataset.theme === "dark";
        gridHelper.material.opacity = gelap ? 0.22 : 0.32;
    }

    function perbaruiPosisiKamera() {
        if (!camera) return;
        const sinPhi = Math.sin(orbit.phi);
        camera.position.set(
            orbit.radius * sinPhi * Math.sin(orbit.theta),
            orbit.radius * Math.cos(orbit.phi),
            orbit.radius * sinPhi * Math.cos(orbit.theta)
        );
        camera.lookAt(0, 0, 0);
    }

    function resetKamera() {
        orbit.theta = orbit.defaultTheta;
        orbit.phi = orbit.defaultPhi;
        orbit.radius = orbit.defaultRadius;
        perbaruiPosisiKamera();
    }

    function pasangKontrolOrbit() {
        // Drag mouse
        canvasWrap.addEventListener("pointerdown", (e) => {
            if (e.pointerType === "touch") return;
            orbit.dragging = true;
            orbit.lastX = e.clientX;
            orbit.lastY = e.clientY;
            canvasWrap.setPointerCapture(e.pointerId);
        });

        canvasWrap.addEventListener("pointermove", (e) => {
            if (!orbit.dragging || e.pointerType === "touch") return;
            const dx = e.clientX - orbit.lastX;
            const dy = e.clientY - orbit.lastY;
            orbit.lastX = e.clientX;
            orbit.lastY = e.clientY;
            orbit.theta -= dx * 0.008;
            orbit.phi = Math.max(0.18, Math.min(Math.PI - 0.18, orbit.phi - dy * 0.008));
            perbaruiPosisiKamera();
        });

        canvasWrap.addEventListener("pointerup", () => {
            orbit.dragging = false;
        });

        // Zoom scroll wheel
        canvasWrap.addEventListener("wheel", (e) => {
            e.preventDefault();
            orbit.radius = Math.max(2.6, Math.min(12, orbit.radius + e.deltaY * 0.004));
            perbaruiPosisiKamera();
        }, { passive: false });

        // Sentuhan HP (1 jari putar, 2 jari pinch zoom)
        canvasWrap.addEventListener("touchstart", (e) => {
            if (e.touches.length === 1) {
                orbit.dragging = true;
                orbit.lastX = e.touches[0].clientX;
                orbit.lastY = e.touches[0].clientY;
            } else if (e.touches.length === 2) {
                orbit.dragging = false;
                orbit.pinchDist = Math.hypot(
                    e.touches[0].clientX - e.touches[1].clientX,
                    e.touches[0].clientY - e.touches[1].clientY
                );
            }
        }, { passive: true });

        canvasWrap.addEventListener("touchmove", (e) => {
            if (e.touches.length === 1 && orbit.dragging) {
                e.preventDefault();
                const dx = e.touches[0].clientX - orbit.lastX;
                const dy = e.touches[0].clientY - orbit.lastY;
                orbit.lastX = e.touches[0].clientX;
                orbit.lastY = e.touches[0].clientY;
                orbit.theta -= dx * 0.009;
                orbit.phi = Math.max(0.18, Math.min(Math.PI - 0.18, orbit.phi - dy * 0.009));
                perbaruiPosisiKamera();
            } else if (e.touches.length === 2) {
                e.preventDefault();
                const dist = Math.hypot(
                    e.touches[0].clientX - e.touches[1].clientX,
                    e.touches[0].clientY - e.touches[1].clientY
                );
                const delta = orbit.pinchDist - dist;
                orbit.pinchDist = dist;
                orbit.radius = Math.max(2.6, Math.min(12, orbit.radius + delta * 0.015));
                perbaruiPosisiKamera();
            }
        }, { passive: false });

        canvasWrap.addEventListener("touchend", () => {
            orbit.dragging = false;
        });

        // Aksesibilitas keyboard saat fokus di viewer 3D
        canvasWrap.addEventListener("keydown", (e) => {
            if (e.key === "ArrowLeft") { orbit.theta -= 0.12; perbaruiPosisiKamera(); }
            if (e.key === "ArrowRight") { orbit.theta += 0.12; perbaruiPosisiKamera(); }
            if (e.key === "ArrowUp") { orbit.phi = Math.max(0.2, orbit.phi - 0.1); perbaruiPosisiKamera(); }
            if (e.key === "ArrowDown") { orbit.phi = Math.min(Math.PI - 0.2, orbit.phi + 0.1); perbaruiPosisiKamera(); }
            if (e.key === "+" || e.key === "=") { orbit.radius = Math.max(2.6, orbit.radius - 0.4); perbaruiPosisiKamera(); }
            if (e.key === "-") { orbit.radius = Math.min(12, orbit.radius + 0.4); perbaruiPosisiKamera(); }
        });
    }

    // Bersihkan memori geometri & material lama sebelum menggambar ulang
    function bersihkanRootGroup() {
        if (!rootGroup) return;
        while (rootGroup.children.length > 0) {
            const child = rootGroup.children[0];
            child.traverse((obj) => {
                if (obj.geometry) obj.geometry.dispose();
                if (obj.material) {
                    if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
                    else obj.material.dispose();
                }
            });
            rootGroup.remove(child);
        }
        netRig = null;
    }

    function buatMaterialBangun(warnaHex) {
        const fillMat = new THREE.MeshStandardMaterial({
            color: warnaHex,
            transparent: true,
            opacity: 0.34,
            roughness: 0.55,
            metalness: 0.05,
            side: THREE.DoubleSide
        });
        const edgeMat = new THREE.LineBasicMaterial({
            color: warnaHex,
            transparent: true,
            opacity: 0.95
        });
        return { fillMat, edgeMat };
    }

    // Helper membuat panel persegi panjang (dengan garis tepi) untuk jaring-jaring
    function buatPanelPersegi(lebar, tinggi, fillMat, edgeMat) {
        const grup = new THREE.Group();
        const geo = new THREE.PlaneGeometry(lebar, tinggi);
        const mesh = new THREE.Mesh(geo, fillMat);
        const wire = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat);
        grup.add(mesh, wire);
        return grup;
    }

    /* Bangun mesh Kubus / Balok berengsel (mendukung animasi buka/lipat jaring-jaring) */
    function bangunKotakBerengsel(w, h, d, fillMat, edgeMat) {
        const container = new THREE.Group();
        const yBawah = -h / 2;

        // 1. Alas diam di bidang y = -h/2
        const alas = buatPanelPersegi(w, d, fillMat, edgeMat);
        alas.rotation.x = -Math.PI / 2;
        alas.position.y = yBawah;
        container.add(alas);

        // 2. Engsel depan (di z = +d/2)
        const engselDepan = new THREE.Group();
        engselDepan.position.set(0, yBawah, d / 2);
        const sisiDepan = buatPanelPersegi(w, h, fillMat, edgeMat);
        sisiDepan.position.set(0, h / 2, 0);
        engselDepan.add(sisiDepan);
        container.add(engselDepan);

        // 3. Engsel belakang (di z = -d/2) + engsel tutup di ujung atasnya
        const engselBelakang = new THREE.Group();
        engselBelakang.position.set(0, yBawah, -d / 2);
        const sisiBelakang = buatPanelPersegi(w, h, fillMat, edgeMat);
        sisiBelakang.position.set(0, h / 2, 0);
        engselBelakang.add(sisiBelakang);

        const engselTutup = new THREE.Group();
        engselTutup.position.set(0, h, 0);
        const sisiTutup = buatPanelPersegi(w, d, fillMat, edgeMat);
        sisiTutup.rotation.x = Math.PI / 2;
        sisiTutup.position.set(0, 0, d / 2);
        engselTutup.add(sisiTutup);
        engselBelakang.add(engselTutup);
        container.add(engselBelakang);

        // 4. Engsel kiri (di x = -w/2)
        const engselKiri = new THREE.Group();
        engselKiri.position.set(-w / 2, yBawah, 0);
        const sisiKiri = buatPanelPersegi(d, h, fillMat, edgeMat);
        sisiKiri.rotation.y = Math.PI / 2;
        sisiKiri.position.set(0, h / 2, 0);
        engselKiri.add(sisiKiri);
        container.add(engselKiri);

        // 5. Engsel kanan (di x = +w/2)
        const engselKanan = new THREE.Group();
        engselKanan.position.set(w / 2, yBawah, 0);
        const sisiKanan = buatPanelPersegi(d, h, fillMat, edgeMat);
        sisiKanan.rotation.y = Math.PI / 2;
        sisiKanan.position.set(0, h / 2, 0);
        engselKanan.add(sisiKanan);
        container.add(engselKanan);

        rootGroup.add(container);

        netRig = {
            tipe: "kotak",
            terapkan(u) {
                const sudut = u * (Math.PI / 2);
                engselDepan.rotation.x = sudut;
                engselBelakang.rotation.x = -sudut;
                engselTutup.rotation.x = -sudut;
                engselKiri.rotation.z = sudut;
                engselKanan.rotation.z = -sudut;
                // Geser sedikit ke tengah saat terbuka agar nyaman dipandang
                container.position.z = u * (h * 0.25);
            }
        };
    }

    /* Bangun mesh Tabung berengsel (selimut 24 strip yang membentang jadi persegi panjang) */
    function bangunTabungBerengsel(r, h, fillMat, edgeMat) {
        const container = new THREE.Group();
        const N = 24;
        const halfN = N / 2;
        const lebarStrip = (2 * Math.PI * r) / N;
        const sudutStrip = (2 * Math.PI) / N;

        // Strip tengah berada di belakang (z = -r) menghadap +z
        const tengahGroup = new THREE.Group();
        tengahGroup.position.set(0, 0, -r);
        container.add(tengahGroup);

        // Engsel kanan (12 strip berantai ke kanan)
        const engselKananList = [];
        let parentKanan = tengahGroup;
        for (let i = 0; i < halfN; i++) {
            const pivot = new THREE.Group();
            if (i > 0) pivot.position.set(lebarStrip, 0, 0);
            const panel = buatPanelPersegi(lebarStrip, h, fillMat, edgeMat);
            panel.position.set(lebarStrip / 2, 0, 0);
            pivot.add(panel);
            parentKanan.add(pivot);
            engselKananList.push(pivot);
            parentKanan = pivot;
        }

        // Engsel kiri (12 strip berantai ke kiri)
        const engselKiriList = [];
        let parentKiri = tengahGroup;
        for (let i = 0; i < halfN; i++) {
            const pivot = new THREE.Group();
            if (i > 0) pivot.position.set(-lebarStrip, 0, 0);
            const panel = buatPanelPersegi(lebarStrip, h, fillMat, edgeMat);
            panel.position.set(-lebarStrip / 2, 0, 0);
            pivot.add(panel);
            parentKiri.add(pivot);
            engselKiriList.push(pivot);
            parentKiri = pivot;
        }

        // Lingkaran tutup atas berengsel di tepi atas strip tengah
        const engselAtas = new THREE.Group();
        engselAtas.position.set(0, h / 2, 0);
        const geoLingkaran = new THREE.CircleGeometry(r, 36);
        const tutupAtas = new THREE.Group();
        tutupAtas.add(
            new THREE.Mesh(geoLingkaran, fillMat),
            new THREE.LineSegments(new THREE.EdgesGeometry(geoLingkaran), edgeMat)
        );
        tutupAtas.rotation.x = -Math.PI / 2;
        tutupAtas.position.set(0, 0, r);
        engselAtas.add(tutupAtas);
        tengahGroup.add(engselAtas);

        // Lingkaran alas bawah berengsel di tepi bawah strip tengah
        const engselBawah = new THREE.Group();
        engselBawah.position.set(0, -h / 2, 0);
        const tutupBawah = new THREE.Group();
        tutupBawah.add(
            new THREE.Mesh(geoLingkaran, fillMat),
            new THREE.LineSegments(new THREE.EdgesGeometry(geoLingkaran), edgeMat)
        );
        tutupBawah.rotation.x = Math.PI / 2;
        tutupBawah.position.set(0, 0, r);
        engselBawah.add(tutupBawah);
        tengahGroup.add(engselBawah);

        rootGroup.add(container);

        netRig = {
            tipe: "tabung",
            terapkan(u) {
                const faktor = 1 - u;
                engselKananList.forEach((p, idx) => {
                    p.rotation.y = -(idx === 0 ? sudutStrip * 0.5 : sudutStrip) * faktor;
                });
                engselKiriList.forEach((p, idx) => {
                    p.rotation.y = (idx === 0 ? sudutStrip * 0.5 : sudutStrip) * faktor;
                });
                // Tutup atas membuka ke atas rata dengan selimut, alas membuka ke bawah
                engselAtas.rotation.x = -u * (Math.PI / 2);
                engselBawah.rotation.x = u * (Math.PI / 2);
                tengahGroup.position.z = -r * (1 - u);
            }
        };
    }

    /* Bangun mesh Kerucut isometrik (selimut membentang mulus menjadi juring datar) */
    function bangunKerucutBerengsel(r, h, fillMat, edgeMat) {
        const container = new THREE.Group();
        const s = Math.hypot(r, h);
        const segmen = 40;

        // Geometri selimut kerucut dinamis (puncak + tepi keliling)
        const posisi = new Float32Array((segmen + 2) * 3);
        const indeks = [];
        for (let i = 1; i <= segmen; i++) {
            indeks.push(0, i, i + 1);
        }
        const geoSelimut = new THREE.BufferGeometry();
        geoSelimut.setAttribute("position", new THREE.BufferAttribute(posisi, 3));
        geoSelimut.setIndex(indeks);

        const meshSelimut = new THREE.Mesh(geoSelimut, fillMat);
        // Garis tepi selimut (busur + 2 garis pelukis tepi)
        const geoGaris = new THREE.BufferGeometry();
        const posGaris = new Float32Array((segmen + 3) * 3);
        geoGaris.setAttribute("position", new THREE.BufferAttribute(posGaris, 3));
        const garisSelimut = new THREE.Line(geoGaris, edgeMat);

        const grupSelimut = new THREE.Group();
        grupSelimut.add(meshSelimut, garisSelimut);
        container.add(grupSelimut);

        // Lingkaran alas yang menempel pada titik singgung depan
        const engselAlas = new THREE.Group();
        const geoAlas = new THREE.CircleGeometry(r, 36);
        const grupAlas = new THREE.Group();
        grupAlas.add(
            new THREE.Mesh(geoAlas, fillMat),
            new THREE.LineSegments(new THREE.EdgesGeometry(geoAlas), edgeMat)
        );
        grupAlas.rotation.x = Math.PI / 2;
        grupAlas.position.set(0, 0, -r);
        engselAlas.add(grupAlas);
        container.add(engselAlas);

        rootGroup.add(container);

        const alphaTutup = Math.asin(Math.min(0.999, r / s));

        netRig = {
            tipe: "kerucut",
            terapkan(u) {
                // Interpolasi sudut setengah puncak dari alphaTutup (kerucut) ke PI/2 (datar)
                const alpha = alphaTutup + u * (Math.PI / 2 - alphaTutup);
                const rEfektif = s * Math.sin(alpha);
                const hEfektif = s * Math.cos(alpha);
                const rentangAzimut = (2 * Math.PI * r) / rEfektif;

                const attr = geoSelimut.attributes.position;
                const gAttr = geoGaris.attributes.position;

                // Titik puncak di (0, hEfektif/2, 0)
                const yPuncak = hEfektif / 2;
                const yDasar = -hEfektif / 2;

                attr.setXYZ(0, 0, yPuncak, 0);
                gAttr.setXYZ(0, 0, yPuncak, 0);

                for (let i = 0; i <= segmen; i++) {
                    const t = i / segmen - 0.5; // -0.5..0.5 agar simetris terhadap +Z
                    const phi = t * rentangAzimut;
                    const x = rEfektif * Math.sin(phi);
                    const z = rEfektif * Math.cos(phi);
                    attr.setXYZ(i + 1, x, yDasar, z);
                    gAttr.setXYZ(i + 1, x, yDasar, z);
                }
                gAttr.setXYZ(segmen + 2, 0, yPuncak, 0);

                attr.needsUpdate = true;
                gAttr.needsUpdate = true;
                geoSelimut.computeVertexNormals();

                // Posisikan alas di titik singgung tengah depan (0, yDasar, rEfektif)
                engselAlas.position.set(0, yDasar, rEfektif);
                // Saat u=0 alas berada di dalam kerucut; saat u=1 alas berputar 180° keluar bidang juring
                engselAlas.rotation.y = u * Math.PI;
                // Miringkan sedikit agar juring datar mudah dilihat saat terbuka
                container.rotation.x = u * 0.25;
                container.position.y = -u * 0.2;
            }
        };
    }

    /* Bangun ulang bentuk 3D sesuai bangun aktif & ukuran terbaru */
    function bangunUlang3D() {
        if (!threeSiap) return;
        bersihkanRootGroup();

        const bangun = PETA_BANGUN[state.bangunId];
        const d = state.nilaiDimensi[state.bangunId];
        const { fillMat, edgeMat } = buatMaterialBangun(bangun.warna3D);

        // Skala normalisasi agar dimensi besar/kecil tetap proporsional & pas di layar
        const nilaiList = Object.values(d);
        const maksDim = Math.max(...nilaiList, 1);
        const skala = 2.3 / maksDim;

        if (bangun.id === "kubus") {
            const s = d.s * skala;
            bangunKotakBerengsel(s, s, s, fillMat, edgeMat);
        } else if (bangun.id === "balok") {
            bangunKotakBerengsel(d.p * skala, d.t * skala, d.l * skala, fillMat, edgeMat);
        } else if (bangun.id === "prisma") {
            const a = d.a * skala;
            const ta = d.ta * skala;
            const tp = d.tp * skala;
            const bentuk = new THREE.Shape();
            bentuk.moveTo(-a / 2, -ta / 2);
            bentuk.lineTo(a / 2, -ta / 2);
            bentuk.lineTo(0, ta / 2);
            bentuk.closePath();

            const geo = new THREE.ExtrudeGeometry(bentuk, { depth: tp, bevelEnabled: false });
            geo.translate(0, 0, -tp / 2);
            const mesh = new THREE.Mesh(geo, fillMat);
            const wire = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat);
            rootGroup.add(mesh, wire);
        } else if (bangun.id === "limas") {
            const s = d.s * skala;
            const t = d.t * skala;
            const rCircum = s / Math.SQRT2;
            const geo = new THREE.ConeGeometry(rCircum, t, 4);
            geo.rotateY(Math.PI / 4);
            const mesh = new THREE.Mesh(geo, fillMat);
            const wire = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat);
            rootGroup.add(mesh, wire);
        } else if (bangun.id === "tabung") {
            const r = d.r * skala * 0.65;
            const t = d.t * skala;
            bangunTabungBerengsel(r, t, fillMat, edgeMat);
        } else if (bangun.id === "kerucut") {
            const r = d.r * skala * 0.72;
            const t = d.t * skala;
            bangunKerucutBerengsel(r, t, fillMat, edgeMat);
        } else if (bangun.id === "bola") {
            const r = Math.min(1.25, Math.max(0.75, (d.r / 15) * 1.15));
            const geo = new THREE.SphereGeometry(r, 28, 20);
            const mesh = new THREE.Mesh(geo, fillMat);
            const wire = new THREE.LineSegments(new THREE.WireframeGeometry(geo), edgeMat);
            wire.material.opacity = 0.45;
            rootGroup.add(mesh, wire);
        }

        if (netRig) {
            netRig.terapkan(state.netProgress);
        }
    }

    function mulaiLoopAnimasi() {
        if (animFrameId) cancelAnimationFrame(animFrameId);

        function loop() {
            animFrameId = requestAnimationFrame(loop);
            if (!threeSiap || state.mode !== "kalkulator") return;

            // Animasi halus jaring-jaring menuju target
            if (netRig && Math.abs(state.netProgress - state.netTarget) > 0.001) {
                if (kurangiGerak()) {
                    state.netProgress = state.netTarget;
                } else {
                    state.netProgress += (state.netTarget - state.netProgress) * 0.1;
                }
                netRig.terapkan(state.netProgress);
                const persen = Math.round(state.netProgress * 100);
                netSlider.value = String(persen);
                netPercent.textContent = `${persen}%`;
            }

            // Putar otomatis jika aktif dan tidak dalam reduced-motion
            if (state.autoSpin && !kurangiGerak() && !orbit.dragging) {
                orbit.theta += 0.006;
                perbaruiPosisiKamera();
            }

            renderer.render(scene, camera);
        }

        loop();
    }

    /* ----------------------------------------------------------------------
       8. RENDER ANTARMUKA KALKULATOR
       ---------------------------------------------------------------------- */
    function renderNavigasiBangun() {
        shapeNav.innerHTML = "";
        const gelap = document.documentElement.dataset.theme === "dark";

        DAFTAR_BANGUN.forEach((b) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "shape-card" + (b.id === state.bangunId ? " is-active" : "");
            btn.setAttribute("aria-pressed", b.id === state.bangunId ? "true" : "false");
            btn.style.setProperty("--card-accent", gelap ? b.aksenGelap : b.aksenTerang);
            btn.innerHTML = `
                <div class="shape-card-top">
                    ${b.ikonSvg}
                    <span class="shape-dot" aria-hidden="true"></span>
                </div>
                <span class="shape-card-name">${b.nama}</span>
                <span class="shape-card-meta">${b.singkat}</span>
            `;
            btn.addEventListener("click", () => pilihBangun(b.id));
            shapeNav.appendChild(btn);
        });
    }

    function pilihBangun(id) {
        if (!PETA_BANGUN[id]) return;
        state.bangunId = id;
        state.netProgress = 0;
        state.netTarget = 0;
        netSlider.value = "0";
        netPercent.textContent = "0%";
        toggleNetBtn.textContent = "Buka jaring-jaring";

        document.body.dataset.shape = id;
        renderNavigasiBangun();
        renderFieldDimensi();
        perbaruiTampilanKontrolBangun();
        hitungDanRenderHasil();
        bangunUlang3D();
    }

    function perbaruiTampilanKontrolBangun() {
        const bangun = PETA_BANGUN[state.bangunId];
        activeShapeBadge.innerHTML = `<i></i> ${bangun.nama.toUpperCase()}`;
        piSettingGroup.hidden = !bangun.punyaPi;
        netControls.hidden = !bangun.punyaJaring;
        footerSummary.innerHTML = bangun.footerRingkas;

        // Fakta seru
        funfactObject.textContent = `Contoh: ${bangun.fakta.benda}`;
        funfactTitle.textContent = bangun.fakta.judul;
        funfactText.textContent = bangun.fakta.teks;
        funfactTip.textContent = bangun.fakta.tips;
    }

    function renderFieldDimensi() {
        const bangun = PETA_BANGUN[state.bangunId];
        const nilai = state.nilaiDimensi[state.bangunId];
        dimensionFields.innerHTML = "";
        sembunyikanError();

        bangun.dimensi.forEach((dim) => {
            const val = nilai[dim.key];
            const group = document.createElement("div");
            group.className = "field-group";

            const inputId = `dim-${bangun.id}-${dim.key}`;
            const sliderId = `slider-${bangun.id}-${dim.key}`;

            group.innerHTML = `
                <div class="field-header">
                    <label for="${inputId}">${dim.label}</label>
                    <span class="field-symbol">${dim.simbol}</span>
                </div>
                <div class="input-wrap" data-wrap="${dim.key}">
                    <input id="${inputId}" name="${dim.key}" type="number" value="${val}" min="0.01" step="any" inputmode="decimal" required>
                    <span class="unit-text">${state.satuan}</span>
                </div>
                <input id="${sliderId}" class="dim-slider" type="range" min="${dim.min}" max="${dim.max}" step="${dim.step}" value="${Math.min(dim.max, Math.max(dim.min, val))}" aria-label="Slider ${dim.label}">
            `;

            const numInput = group.querySelector(`#${inputId}`);
            const rangeInput = group.querySelector(`#${sliderId}`);

            // Sinkronisasi input angka -> slider & hasil real-time
            numInput.addEventListener("input", () => {
                const mentah = numInput.value.trim();
                const angka = Number(mentah);
                if (mentah === "" || !Number.isFinite(angka) || angka <= 0) {
                    tandaiInputValid(dim.key, false);
                    tampilkanError(buatPesanValidasi(dim.label, mentah, angka));
                    return;
                }
                tandaiInputValid(dim.key, true);
                state.nilaiDimensi[bangun.id][dim.key] = angka;
                rangeInput.value = String(Math.min(dim.max, Math.max(dim.min, angka)));
                if (cekSemuaInputValid()) {
                    sembunyikanError();
                    hitungDanRenderHasil();
                    bangunUlang3D();
                }
            });

            // Sinkronisasi slider -> input angka & hasil real-time
            rangeInput.addEventListener("input", () => {
                const angka = Number(rangeInput.value);
                numInput.value = String(angka);
                tandaiInputValid(dim.key, true);
                state.nilaiDimensi[bangun.id][dim.key] = angka;
                if (cekSemuaInputValid()) {
                    sembunyikanError();
                    hitungDanRenderHasil();
                    bangunUlang3D();
                }
            });

            dimensionFields.appendChild(group);
        });
    }

    function buatPesanValidasi(namaField, teks, angka) {
        if (teks === "") return `Isi dulu kolom ${namaField} ya, tidak boleh kosong.`;
        if (!Number.isFinite(angka)) return `Masukkan angka yang valid untuk ${namaField}.`;
        if (angka === 0) return `${namaField} harus lebih dari nol supaya bangun ruangnya terbentuk.`;
        if (angka < 0) return `${namaField} tidak bisa bernilai negatif. Coba pakai angka positif ya!`;
        return `Periksa kembali nilai ${namaField}.`;
    }

    function tandaiInputValid(key, valid) {
        const wrap = dimensionFields.querySelector(`[data-wrap="${key}"]`);
        if (wrap) wrap.classList.toggle("is-invalid", !valid);
    }

    function cekSemuaInputValid() {
        const bangun = PETA_BANGUN[state.bangunId];
        for (const dim of bangun.dimensi) {
            const el = document.getElementById(`dim-${bangun.id}-${dim.key}`);
            if (!el) return false;
            const mentah = el.value.trim();
            const angka = Number(mentah);
            if (mentah === "" || !Number.isFinite(angka) || angka <= 0) {
                tampilkanError(buatPesanValidasi(dim.label, mentah, angka));
                return false;
            }
        }
        return true;
    }

    function tampilkanError(pesan) {
        validationBox.textContent = pesan;
        validationBox.hidden = false;
    }

    function sembunyikanError() {
        validationBox.textContent = "";
        validationBox.hidden = true;
    }

    function hitungDanRenderHasil() {
        const bangun = PETA_BANGUN[state.bangunId];
        const d = state.nilaiDimensi[state.bangunId];
        const pi = ambilNilaiPi();
        const piTex = ambilLabelPiTex();
        const u = state.satuan;
        const hasil = bangun.hitung(d, pi);

        // Perbarui HUD dimensi pada viewer 3D
        viewerHud.innerHTML = bangun.dimensi
            .map((dim) => `<span class="hud-chip">${dim.simbol} = ${formatAngka.format(d[dim.key])} ${u}</span>`)
            .join("");

        // Render kartu hasil (Volume, Luas Permukaan, dan Luas Selimut jika ada)
        const daftarHasil = [
            { label: "Volume", nilai: hasil.volume, satuan: `${u}<sup>3</sup>`, rumus: bangun.rumusUmum[0].html },
            { label: "Luas Permukaan", nilai: hasil.luasPermukaan, satuan: `${u}<sup>2</sup>`, rumus: bangun.rumusUmum.find((r) => r.nama.includes("Permukaan")).html }
        ];
        if (hasil.luasSelimut !== null) {
            daftarHasil.push({
                label: "Luas Selimut",
                nilai: hasil.luasSelimut,
                satuan: `${u}<sup>2</sup>`,
                rumus: bangun.rumusUmum.find((r) => r.nama.includes("Selimut")).html
            });
        }

        resultGrid.innerHTML = daftarHasil
            .map((item) => `
                <article class="result-item">
                    <span class="result-label">${item.label}</span>
                    <p><output>${formatAngka.format(item.nilai)}</output><small>${item.satuan}</small></p>
                    <span class="formula">${item.rumus}</span>
                </article>
            `)
            .join("");

        // Render Seksi 03: Rumus umum (KaTeX)
        formulaList.innerHTML = "";
        bangun.rumusUmum.forEach((r) => {
            const pill = document.createElement("div");
            pill.className = "formula-pill";
            const judul = document.createElement("span");
            judul.className = "formula-pill-name";
            judul.textContent = r.nama;
            const math = document.createElement("div");
            math.className = "formula-pill-math";
            renderMath(math, r.tex, r.html);
            pill.append(judul, math);
            formulaList.appendChild(pill);
        });

        // Render langkah perhitungan dengan angka yang dimasukkan
        stepsList.innerHTML = "";
        const daftarLangkah = bangun.langkah(d, hasil, u, piTex);
        daftarLangkah.forEach((step) => {
            const li = document.createElement("li");
            const lbl = document.createElement("span");
            lbl.className = "step-label";
            lbl.textContent = `${step.label}:`;
            const mathSpan = document.createElement("span");
            mathSpan.className = "step-math";
            renderMath(mathSpan, step.tex, step.html);
            li.append(lbl, mathSpan);
            stepsList.appendChild(li);
        });
    }

    /* Event listener tombol pengaturan & kontrol viewer */
    shapeForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!cekSemuaInputValid()) return;
        sembunyikanError();
        hitungDanRenderHasil();
        bangunUlang3D();
    });

    resetValuesBtn.addEventListener("click", () => {
        const bangun = PETA_BANGUN[state.bangunId];
        bangun.dimensi.forEach((dim) => {
            state.nilaiDimensi[bangun.id][dim.key] = dim.default;
        });
        renderFieldDimensi();
        hitungDanRenderHasil();
        bangunUlang3D();
    });

    document.querySelectorAll("[data-unit]").forEach((btn) => {
        btn.addEventListener("click", () => {
            state.satuan = btn.dataset.unit;
            document.querySelectorAll("[data-unit]").forEach((b) => {
                const aktif = b === btn;
                b.classList.toggle("is-active", aktif);
                b.setAttribute("aria-pressed", String(aktif));
            });
            dimensionFields.querySelectorAll(".unit-text").forEach((sp) => {
                sp.textContent = state.satuan;
            });
            hitungDanRenderHasil();
        });
    });

    document.querySelectorAll("[data-pi]").forEach((btn) => {
        btn.addEventListener("click", () => {
            state.piMode = btn.dataset.pi;
            document.querySelectorAll("[data-pi]").forEach((b) => {
                const aktif = b === btn;
                b.classList.toggle("is-active", aktif);
                b.setAttribute("aria-pressed", String(aktif));
            });
            hitungDanRenderHasil();
        });
    });

    resetCameraBtn.addEventListener("click", resetKamera);

    zoomInBtn.addEventListener("click", () => {
        orbit.radius = Math.max(2.6, orbit.radius - 0.6);
        perbaruiPosisiKamera();
    });

    zoomOutBtn.addEventListener("click", () => {
        orbit.radius = Math.min(12, orbit.radius + 0.6);
        perbaruiPosisiKamera();
    });

    toggleSpinBtn.addEventListener("click", () => {
        state.autoSpin = !state.autoSpin;
        toggleSpinBtn.setAttribute("aria-pressed", String(state.autoSpin));
        toggleSpinBtn.textContent = state.autoSpin ? "Putar otomatis: Aktif" : "Putar otomatis: Mati";
    });

    toggleNetBtn.addEventListener("click", () => {
        const akanBuka = state.netTarget < 0.5;
        state.netTarget = akanBuka ? 1 : 0;
        toggleNetBtn.textContent = akanBuka ? "Lipat kembali" : "Buka jaring-jaring";
    });

    netSlider.addEventListener("input", () => {
        const val = Number(netSlider.value) / 100;
        state.netTarget = val;
        state.netProgress = val;
        netPercent.textContent = `${netSlider.value}%`;
        toggleNetBtn.textContent = val >= 0.5 ? "Lipat kembali" : "Buka jaring-jaring";
        if (netRig) netRig.terapkan(val);
    });

    /* ----------------------------------------------------------------------
       9. MODE KUIS SOAL CERITA + KONFETI RINGAN
       ---------------------------------------------------------------------- */
    const quizScoreEl = document.getElementById("quiz-score");
    const quizStreakEl = document.getElementById("quiz-streak");
    const quizBestEl = document.getElementById("quiz-best-streak");
    const quizAnsweredEl = document.getElementById("quiz-answered");
    const quizFilterEl = document.getElementById("quiz-filter");
    const quizCardEl = document.getElementById("quiz-card");
    const quizShapeTag = document.getElementById("quiz-shape-tag");
    const quizTypeTag = document.getElementById("quiz-type-tag");
    const quizPiHint = document.getElementById("quiz-pi-hint");
    const quizQuestionEl = document.getElementById("quiz-question");
    const quizForm = document.getElementById("quiz-form");
    const quizAnswerInput = document.getElementById("quiz-answer");
    const quizUnitEl = document.getElementById("quiz-unit");
    const quizErrorEl = document.getElementById("quiz-error");
    const quizFeedbackEl = document.getElementById("quiz-feedback");
    const quizFeedbackTitle = document.getElementById("quiz-feedback-title");
    const quizFeedbackBadge = document.getElementById("quiz-feedback-badge");
    const quizFeedbackSummary = document.getElementById("quiz-feedback-summary");
    const quizSolutionEl = document.getElementById("quiz-solution");
    const quizNextBtn = document.getElementById("quiz-next-btn");

    function acakDari(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function buatSoalKuis() {
        const kandidat = state.kuis.filter === "all"
            ? DAFTAR_BANGUN.map((b) => b.id)
            : [state.kuis.filter];
        const id = acakDari(kandidat);

        let soal;
        if (id === "kubus") {
            const s = acakDari([4, 5, 6, 7, 8, 9, 10, 12]);
            const tanyaVol = Math.random() < 0.55;
            if (tanyaVol) {
                soal = {
                    bangunId: "kubus", jenis: "Volume", satuan: "cm³", piInfo: "",
                    teks: `Raka punya kotak kado berbentuk kubus dengan panjang rusuk ${s} cm. Berapa volume kotak kado tersebut?`,
                    jawaban: s * s * s,
                    pembahasan: [
                        `Rumus volume kubus: V = s³`,
                        `V = ${s} × ${s} × ${s} = ${formatAngka.format(s * s * s)} cm³`
                    ]
                };
            } else {
                soal = {
                    bangunId: "kubus", jenis: "Luas Permukaan", satuan: "cm²", piInfo: "",
                    teks: `Sebuah dadu kayu berbentuk kubus memiliki rusuk ${s} cm. Jika seluruh sisinya akan dicat, berapa luas permukaan yang dicat?`,
                    jawaban: 6 * s * s,
                    pembahasan: [
                        `Rumus luas permukaan kubus: Lp = 6 × s²`,
                        `Lp = 6 × ${s}² = 6 × ${s * s} = ${formatAngka.format(6 * s * s)} cm²`
                    ]
                };
            }
        } else if (id === "balok") {
            const p = acakDari([8, 10, 12, 15, 20]);
            const l = acakDari([4, 5, 6, 8]);
            const t = acakDari([4, 5, 6, 10]);
            const modeTanya = acakDari(["vol", "lp", "ls"]);
            if (modeTanya === "vol") {
                soal = {
                    bangunId: "balok", jenis: "Volume", satuan: "cm³", piInfo: "",
                    teks: `Akuarium mini berbentuk balok berukuran panjang ${p} cm, lebar ${l} cm, dan tinggi ${t} cm. Berapa volume air maksimal yang bisa ditampung?`,
                    jawaban: p * l * t,
                    pembahasan: [
                        `Rumus volume balok: V = p × l × t`,
                        `V = ${p} × ${l} × ${t} = ${formatAngka.format(p * l * t)} cm³`
                    ]
                };
            } else if (modeTanya === "lp") {
                const ans = 2 * (p * l + p * t + l * t);
                soal = {
                    bangunId: "balok", jenis: "Luas Permukaan", satuan: "cm²", piInfo: "",
                    teks: `Dina ingin membungkus kotak sepatu berukuran ${p} cm × ${l} cm × ${t} cm dengan kertas kado. Berapa luas minimal kertas yang dibutuhkan?`,
                    jawaban: ans,
                    pembahasan: [
                        `Rumus luas permukaan balok: Lp = 2(pl + pt + lt)`,
                        `Lp = 2(${p * l} + ${p * t} + ${l * t}) = 2 × ${p * l + p * t + l * t} = ${formatAngka.format(ans)} cm²`
                    ]
                };
            } else {
                const ans = 2 * t * (p + l);
                soal = {
                    bangunId: "balok", jenis: "Luas Selimut", satuan: "m²", piInfo: "",
                    teks: `Dinding sebuah ruang kelas berbentuk balok dengan panjang ${p} m, lebar ${l} m, dan tinggi ${t} m akan dicat (tanpa lantai & plafon). Berapa luas dindingnya?`,
                    jawaban: ans,
                    pembahasan: [
                        `Rumus luas selimut (dinding) balok: Ls = 2 × t × (p + l)`,
                        `Ls = 2 × ${t} × (${p} + ${l}) = ${formatAngka.format(ans)} m²`
                    ]
                };
            }
        } else if (id === "prisma") {
            const a = acakDari([6, 8, 10, 12]);
            const ta = acakDari([4, 6, 8]);
            const tp = acakDari([10, 12, 15, 20]);
            const ans = 0.5 * a * ta * tp;
            soal = {
                bangunId: "prisma", jenis: "Volume", satuan: "cm³", piInfo: "",
                teks: `Sebuah kemasan cokelat berbentuk prisma segitiga memiliki alas segitiga ${a} cm, tinggi segitiga ${ta} cm, dan panjang (tinggi prisma) ${tp} cm. Berapa volumenya?`,
                jawaban: ans,
                pembahasan: [
                    `Luas alas segitiga = ½ × ${a} × ${ta} = ${formatAngka.format(0.5 * a * ta)} cm²`,
                    `Volume = Luas alas × tinggi prisma = ${formatAngka.format(0.5 * a * ta)} × ${tp} = ${formatAngka.format(ans)} cm³`
                ]
            };
        } else if (id === "limas") {
            // Pilih pasangan (s, t) agar tinggi sisi tegak bulat (triple Pythagoras)
            const pasangan = acakDari([
                { s: 6, t: 4, ts: 5 },
                { s: 10, t: 12, ts: 13 },
                { s: 12, t: 8, ts: 10 },
                { s: 16, t: 6, ts: 10 }
            ]);
            const tanyaVol = Math.random() < 0.55;
            if (tanyaVol) {
                const ans = (1 / 3) * pasangan.s * pasangan.s * pasangan.t;
                soal = {
                    bangunId: "limas", jenis: "Volume", satuan: "cm³", piInfo: "",
                    teks: `Sebuah miniatur piramida berbentuk limas segiempat beralas persegi dengan sisi ${pasangan.s} cm dan tinggi ${pasangan.t} cm. Berapa volumenya?`,
                    jawaban: ans,
                    pembahasan: [
                        `Rumus volume limas: V = ⅓ × s² × t`,
                        `V = ⅓ × ${pasangan.s}² × ${pasangan.t} = ${formatAngka.format(ans)} cm³`
                    ]
                };
            } else {
                const ls = 2 * pasangan.s * pasangan.ts;
                const ans = pasangan.s * pasangan.s + ls;
                soal = {
                    bangunId: "limas", jenis: "Luas Permukaan", satuan: "cm²", piInfo: "",
                    teks: `Atap maket berbentuk limas segiempat beralas persegi sisi ${pasangan.s} cm dan tinggi limas ${pasangan.t} cm. Berapa luas seluruh permukaannya (termasuk alas)?`,
                    jawaban: ans,
                    pembahasan: [
                        `Tinggi sisi tegak: tₛ = √((${pasangan.s / 2})² + ${pasangan.t}²) = ${pasangan.ts} cm`,
                        `Lp = s² + 2 × s × tₛ = ${pasangan.s * pasangan.s} + ${ls} = ${formatAngka.format(ans)} cm²`
                    ]
                };
            }
        } else if (id === "tabung") {
            const pakai227 = Math.random() < 0.55;
            const r = pakai227 ? acakDari([7, 14]) : acakDari([5, 10]);
            const t = acakDari([10, 12, 15, 20]);
            const pi = pakai227 ? 22 / 7 : 3.14;
            const piTeks = pakai227 ? "22/7" : "3,14";
            const modeTanya = acakDari(["vol", "ls", "lp"]);
            if (modeTanya === "vol") {
                const ans = pi * r * r * t;
                soal = {
                    bangunId: "tabung", jenis: "Volume", satuan: "cm³", piInfo: `Gunakan π = ${piTeks}`,
                    teks: `Sebuah kaleng biskuit berbentuk tabung memiliki jari-jari ${r} cm dan tinggi ${t} cm. Berapa volume kaleng tersebut?`,
                    jawaban: ans,
                    pembahasan: [
                        `Rumus volume tabung: V = π × r² × t`,
                        `V = ${piTeks} × ${r}² × ${t} = ${formatAngka.format(ans)} cm³`
                    ]
                };
            } else if (modeTanya === "ls") {
                const ans = 2 * pi * r * t;
                soal = {
                    bangunId: "tabung", jenis: "Luas Selimut", satuan: "cm²", piInfo: `Gunakan π = ${piTeks}`,
                    teks: `Label kertas akan ditempel mengelilingi sisi lengkung botol tabung berjari-jari ${r} cm dan tinggi ${t} cm. Berapa luas labelnya?`,
                    jawaban: ans,
                    pembahasan: [
                        `Rumus luas selimut tabung: Ls = 2 × π × r × t`,
                        `Ls = 2 × ${piTeks} × ${r} × ${t} = ${formatAngka.format(ans)} cm²`
                    ]
                };
            } else {
                const ans = 2 * pi * r * (r + t);
                soal = {
                    bangunId: "tabung", jenis: "Luas Permukaan", satuan: "cm²", piInfo: `Gunakan π = ${piTeks}`,
                    teks: `Sebuah toples tabung tertutup berjari-jari ${r} cm dan tinggi ${t} cm. Berapa luas permukaan seluruh toples tersebut?`,
                    jawaban: ans,
                    pembahasan: [
                        `Rumus luas permukaan tabung: Lp = 2 × π × r × (r + t)`,
                        `Lp = 2 × ${piTeks} × ${r} × (${r} + ${t}) = ${formatAngka.format(ans)} cm²`
                    ]
                };
            }
        } else if (id === "kerucut") {
            const pasangan = acakDari([
                { r: 3, t: 4, s: 5, pi: 3.14, piTeks: "3,14" },
                { r: 6, t: 8, s: 10, pi: 3.14, piTeks: "3,14" },
                { r: 7, t: 24, s: 25, pi: 22 / 7, piTeks: "22/7" }
            ]);
            const tanyaSelimut = Math.random() < 0.55;
            if (tanyaSelimut) {
                const ans = pasangan.pi * pasangan.r * pasangan.s;
                soal = {
                    bangunId: "kerucut", jenis: "Luas Selimut", satuan: "cm²", piInfo: `Gunakan π = ${pasangan.piTeks}`,
                    teks: `Nadia membuat topi ulang tahun berbentuk kerucut tanpa alas dengan jari-jari ${pasangan.r} cm dan tinggi ${pasangan.t} cm. Berapa luas kertas yang dibutuhkan?`,
                    jawaban: ans,
                    pembahasan: [
                        `Garis pelukis: s = √(${pasangan.r}² + ${pasangan.t}²) = ${pasangan.s} cm`,
                        `Ls = π × r × s = ${pasangan.piTeks} × ${pasangan.r} × ${pasangan.s} = ${formatAngka.format(ans)} cm²`
                    ]
                };
            } else {
                const ans = (1 / 3) * pasangan.pi * pasangan.r * pasangan.r * pasangan.t;
                soal = {
                    bangunId: "kerucut", jenis: "Volume", satuan: "cm³", piInfo: `Gunakan π = ${pasangan.piTeks}`,
                    teks: `Sebuah cone es krim berbentuk kerucut berjari-jari ${pasangan.r} cm dan tinggi ${pasangan.t} cm. Berapa volume es krim maksimal di dalam cone?`,
                    jawaban: ans,
                    pembahasan: [
                        `Rumus volume kerucut: V = ⅓ × π × r² × t`,
                        `V = ⅓ × ${pasangan.piTeks} × ${pasangan.r}² × ${pasangan.t} = ${formatAngka.format(ans)} cm³`
                    ]
                };
            }
        } else {
            const pakai227 = Math.random() < 0.55;
            const r = pakai227 ? acakDari([7, 14, 21]) : acakDari([3, 6, 10]);
            const pi = pakai227 ? 22 / 7 : 3.14;
            const piTeks = pakai227 ? "22/7" : "3,14";
            const tanyaLp = Math.random() < 0.55;
            if (tanyaLp) {
                const ans = 4 * pi * r * r;
                soal = {
                    bangunId: "bola", jenis: "Luas Permukaan", satuan: "cm²", piInfo: `Gunakan π = ${piTeks}`,
                    teks: `Sebuah bola basket memiliki jari-jari ${r} cm. Berapa luas permukaan kulit bola tersebut?`,
                    jawaban: ans,
                    pembahasan: [
                        `Rumus luas permukaan bola: Lp = 4 × π × r²`,
                        `Lp = 4 × ${piTeks} × ${r}² = ${formatAngka.format(ans)} cm²`
                    ]
                };
            } else {
                const ans = (4 / 3) * pi * r * r * r;
                soal = {
                    bangunId: "bola", jenis: "Volume", satuan: "cm³", piInfo: `Gunakan π = ${piTeks}`,
                    teks: `Sebuah globe dunia berbentuk bola dengan jari-jari ${r} cm. Berapa volume udara di dalam globe tersebut?`,
                    jawaban: ans,
                    pembahasan: [
                        `Rumus volume bola: V = ⁴⁄₃ × π × r³`,
                        `V = ⁴⁄₃ × ${piTeks} × ${r}³ = ${formatAngka.format(ans)} cm³`
                    ]
                };
            }
        }

        state.kuis.soalAktif = soal;
        state.kuis.sudahDijawab = false;
        tampilkanSoalKuis(soal);
    }

    function tampilkanSoalKuis(soal) {
        const bangun = PETA_BANGUN[soal.bangunId];
        quizShapeTag.textContent = bangun.nama.toUpperCase();
        quizTypeTag.textContent = soal.jenis.toUpperCase();
        quizPiHint.textContent = soal.piInfo;
        quizPiHint.hidden = !soal.piInfo;
        quizQuestionEl.textContent = soal.teks;
        quizUnitEl.textContent = soal.satuan;
        quizAnswerInput.value = "";
        quizAnswerInput.disabled = false;
        quizErrorEl.hidden = true;
        quizFeedbackEl.hidden = true;
        quizFeedbackEl.classList.remove("is-correct", "is-wrong");
    }

    function perbaruiPapanSkor() {
        quizScoreEl.textContent = String(state.kuis.skor);
        quizStreakEl.textContent = String(state.kuis.streak);
        quizBestEl.textContent = String(state.kuis.bestStreak);
        quizAnsweredEl.textContent = String(state.kuis.dijawab);
    }

    quizForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!state.kuis.soalAktif || state.kuis.sudahDijawab) return;

        const mentah = quizAnswerInput.value.trim();
        const angka = Number(mentah);

        if (mentah === "" || !Number.isFinite(angka) || angka <= 0) {
            quizErrorEl.textContent = mentah === ""
                ? "Ketik jawaban angkanya dulu sebelum dicek ya."
                : "Masukkan angka positif yang valid untuk jawabanmu.";
            quizErrorEl.hidden = false;
            return;
        }

        quizErrorEl.hidden = true;
        state.kuis.sudahDijawab = true;
        state.kuis.dijawab += 1;
        quizAnswerInput.disabled = true;

        const soal = state.kuis.soalAktif;
        const toleransi = Math.max(0.15, Math.abs(soal.jawaban) * 0.006);
        const benar = Math.abs(angka - soal.jawaban) <= toleransi;

        if (benar) {
            state.kuis.skor += 10;
            state.kuis.streak += 1;
            if (state.kuis.streak > state.kuis.bestStreak) {
                state.kuis.bestStreak = state.kuis.streak;
            }
            quizFeedbackEl.classList.add("is-correct");
            quizFeedbackTitle.textContent = "Mantap, jawabanmu benar!";
            quizFeedbackBadge.textContent = "+10 poin";
            quizFeedbackSummary.textContent = `Jawaban tepat: ${formatAngka.format(soal.jawaban)} ${soal.satuan}.`;

            // Efek kartu berdenyut + konfeti ringan (jika gerak tidak dikurangi)
            quizCardEl.classList.remove("is-pulse");
            void quizCardEl.offsetWidth;
            quizCardEl.classList.add("is-pulse");
            if (!kurangiGerak()) {
                luncurkanKonfeti();
            }
        } else {
            state.kuis.streak = 0;
            quizFeedbackEl.classList.add("is-wrong");
            quizFeedbackTitle.textContent = "Belum tepat, yuk lihat caranya";
            quizFeedbackBadge.textContent = "Streak reset";
            quizFeedbackSummary.textContent = `Jawabanmu ${formatPresisi.format(angka)} ${soal.satuan}, sedangkan hasil yang benar adalah ${formatAngka.format(soal.jawaban)} ${soal.satuan}.`;
        }

        quizSolutionEl.innerHTML = soal.pembahasan
            .map((baris) => `<div>• ${baris}</div>`)
            .join("");
        quizFeedbackEl.hidden = false;
        perbaruiPapanSkor();
    });

    quizNextBtn.addEventListener("click", buatSoalKuis);
    quizFilterEl.addEventListener("change", () => {
        state.kuis.filter = quizFilterEl.value;
        buatSoalKuis();
    });

    /* Efek konfeti ringan menggunakan warna palet HitungRuang */
    const confettiCanvas = document.getElementById("confetti-canvas");
    const confettiCtx = confettiCanvas.getContext("2d");
    let partikelKonfeti = [];
    let konfetiAktif = false;

    function luncurkanKonfeti() {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
        const warna = ["#516d1c", "#c9f25f", "#ed795b", "#47a897", "#d9a441"];
        partikelKonfeti = Array.from({ length: 36 }, () => ({
            x: window.innerWidth * (0.3 + Math.random() * 0.4),
            y: window.innerHeight * 0.35,
            vx: (Math.random() - 0.5) * 7,
            vy: -Math.random() * 6 - 2,
            size: 5 + Math.random() * 5,
            rot: Math.random() * Math.PI,
            vrot: (Math.random() - 0.5) * 0.2,
            color: acakDari(warna),
            life: 1
        }));
        if (!konfetiAktif) {
            konfetiAktif = true;
            requestAnimationFrame(animasiKonfeti);
        }
    }

    function animasiKonfeti() {
        confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        partikelKonfeti.forEach((p) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.18;
            p.rot += p.vrot;
            p.life -= 0.018;
            confettiCtx.save();
            confettiCtx.globalAlpha = Math.max(0, p.life);
            confettiCtx.translate(p.x, p.y);
            confettiCtx.rotate(p.rot);
            confettiCtx.fillStyle = p.color;
            confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
            confettiCtx.restore();
        });
        partikelKonfeti = partikelKonfeti.filter((p) => p.life > 0);
        if (partikelKonfeti.length > 0) {
            requestAnimationFrame(animasiKonfeti);
        } else {
            confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            konfetiAktif = false;
        }
    }

    /* ----------------------------------------------------------------------
       10. HALAMAN CHEAT SHEET RINGKASAN RUMUS
       ---------------------------------------------------------------------- */
    const cheatBody = document.getElementById("cheatsheet-body");

    function renderCheatSheet() {
        cheatBody.innerHTML = "";
        const gelap = document.documentElement.dataset.theme === "dark";

        DAFTAR_BANGUN.forEach((b) => {
            const tr = document.createElement("tr");

            const tdNama = document.createElement("td");
            tdNama.innerHTML = `<div class="cheat-shape-cell"><span class="cheat-swatch" style="background:${gelap ? b.aksenGelap : b.aksenTerang}"></span><span>${b.nama}</span></div>`;

            const tdV = document.createElement("td");
            renderMath(tdV, b.cheat.v, b.rumusUmum[0].html);

            const tdLp = document.createElement("td");
            renderMath(tdLp, b.cheat.lp, b.rumusUmum.find((r) => r.nama.includes("Permukaan")).html);

            const tdLs = document.createElement("td");
            const rLs = b.rumusUmum.find((r) => r.nama.includes("Selimut"));
            renderMath(tdLs, b.cheat.ls, rLs ? rLs.html : "—");

            const tdKet = document.createElement("td");
            tdKet.textContent = b.cheat.ket;

            const tdAksi = document.createElement("td");
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "cheat-jump-btn";
            btn.textContent = "Hitung ↗";
            btn.addEventListener("click", () => {
                pindahMode("kalkulator");
                pilihBangun(b.id);
            });
            tdAksi.appendChild(btn);

            tr.append(tdNama, tdV, tdLp, tdLs, tdKet, tdAksi);
            cheatBody.appendChild(tr);
        });
    }

    /* ----------------------------------------------------------------------
       11. NAVIGASI ANTAR MODE (KALKULATOR / KUIS / CHEAT SHEET)
       ---------------------------------------------------------------------- */
    function pindahMode(mode) {
        if (!modePanels[mode]) return;
        state.mode = mode;

        modeButtons.forEach((btn) => {
            const aktif = btn.dataset.mode === mode;
            btn.classList.toggle("is-active", aktif);
            btn.setAttribute("aria-selected", String(aktif));
        });

        Object.entries(modePanels).forEach(([key, panel]) => {
            panel.hidden = key !== mode;
        });

        if (mode === "kuis" && !state.kuis.soalAktif) {
            buatSoalKuis();
        }
        if (mode === "cheatsheet") {
            renderCheatSheet();
        }
        if (mode === "kalkulator" && threeSiap) {
            const nw = canvasWrap.clientWidth;
            const nh = canvasWrap.clientHeight;
            if (nw > 0 && nh > 0) {
                camera.aspect = nw / nh;
                camera.updateProjectionMatrix();
                renderer.setSize(nw, nh);
            }
        }
    }

    modeButtons.forEach((btn) => {
        btn.addEventListener("click", () => pindahMode(btn.dataset.mode));
    });

    document.getElementById("brand-link").addEventListener("click", (e) => {
        e.preventDefault();
        pindahMode("kalkulator");
    });

    /* ----------------------------------------------------------------------
       12. INISIALISASI AWAL
       ---------------------------------------------------------------------- */
    renderNavigasiBangun();
    renderFieldDimensi();
    perbaruiTampilanKontrolBangun();
    hitungDanRenderHasil();
    renderCheatSheet();

    // Mulai 3D segera jika Three.js sudah dimuat, atau tunggu event load untuk skrip defer
    function mulaiSaatSiap() {
        if (!threeSiap && window.THREE) {
            inisialisasiThree();
            bangunUlang3D();
        }
        hitungDanRenderHasil();
        renderCheatSheet();
    }

    if (document.readyState === "complete") {
        mulaiSaatSiap();
    } else {
        window.addEventListener("load", mulaiSaatSiap);
    }
})();
