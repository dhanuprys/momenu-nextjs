import type { Section } from "@/lib/types";

export interface SectionTemplate {
  id: string;
  name: string;
  description: string;
  icon: string; // lucide icon name
  factory: () => Section;
}

export const sectionTemplates: SectionTemplate[] = [
  {
    id: "tpl-cover",
    name: "Sampul Utama",
    description: "Halaman pembuka dengan foto latar & tombol buka undangan",
    icon: "Image",
    factory: () => ({
      id: `sec-${crypto.randomUUID().slice(0, 8)}`,
      style: {
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        padding: "40px 24px", minHeight: "100%",
        background: { type: "image" as const, imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80", size: "cover", position: "center", overlay: "rgba(44,24,16,0.55)" },
      },
      blocks: [
        { id: crypto.randomUUID(), type: "text" as const, content: { text: "THE WEDDING OF", as: "p" as const }, style: { typography: { fontSize: "11px", color: "#d4a574", letterSpacing: "4px", textAlign: "center" as const, textTransform: "uppercase" as const, fontFamily: "'Inter', sans-serif" }, margin: { bottom: "12px" } }, animation: { preset: "fade" as const, direction: "down" as const, timing: { duration: 1 } } },
        { id: crypto.randomUUID(), type: "text" as const, content: { text: "Nama Pasangan", as: "h1" as const }, editable: { label: "Nama Pasangan", maxLength: 40 }, style: { typography: { fontSize: "44px", fontWeight: "bold", color: "#fff", textAlign: "center" as const, fontFamily: "'Playfair Display', serif", textShadow: "0 2px 20px rgba(0,0,0,0.3)" }, margin: { bottom: "8px" } }, animation: { preset: "scale" as const, timing: { delay: 0.4, duration: 0.8 } } },
        { id: crypto.randomUUID(), type: "text" as const, content: { text: "28 . 10 . 2026", as: "p" as const }, editable: { label: "Tanggal" }, style: { typography: { fontSize: "14px", color: "rgba(255,255,255,0.7)", letterSpacing: "3px", textAlign: "center" as const, fontFamily: "'Inter', sans-serif" }, margin: { bottom: "40px" } }, animation: { preset: "fade" as const, timing: { delay: 0.8 } } },
        { id: crypto.randomUUID(), type: "button" as const, content: { label: "Buka Undangan", action: { type: "custom" as const, handler: "open-invitation" } }, style: { padding: "14px 36px", background: { type: "solid" as const, color: "transparent" }, typography: { color: "#d4a574", fontWeight: "600", letterSpacing: "2px", fontSize: "12px", fontFamily: "'Inter', sans-serif" }, border: { radius: "0px", width: "1px", style: "solid" as const, color: "#d4a574" } }, animation: { preset: "fade" as const, direction: "up" as const, timing: { delay: 1.2 } } },
      ],
    }),
  },
  {
    id: "tpl-couple",
    name: "Profil Pasangan",
    description: "Foto & deskripsi pasangan",
    icon: "Heart",
    factory: () => ({
      id: `sec-${crypto.randomUUID().slice(0, 8)}`,
      style: {
        display: "flex", flexDirection: "column", alignItems: "center",
        padding: "48px 24px", minHeight: "100%", justifyContent: "center",
        background: { type: "solid" as const, color: "#faf5f0" },
      },
      blocks: [
        { id: crypto.randomUUID(), type: "image" as const, content: { src: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=600&q=80", alt: "Foto pasangan", objectFit: "cover" as const, width: 180, height: 180 }, editable: { label: "Foto Pasangan", canReplace: true }, style: { border: { radius: "50%" }, margin: { bottom: "24px" }, boxShadow: "0 8px 30px rgba(139,94,60,0.2)" }, animation: { preset: "scale" as const, timing: { duration: 0.8 } } },
        { id: crypto.randomUUID(), type: "text" as const, content: { text: "Kami Akan Menikah!", as: "h2" as const }, style: { typography: { fontSize: "26px", fontWeight: "bold", color: "#2c1810", textAlign: "center" as const, fontFamily: "'Playfair Display', serif" }, margin: { bottom: "16px" } }, animation: { preset: "fade" as const, direction: "up" as const, timing: { delay: 0.3 } } },
        { id: crypto.randomUUID(), type: "text" as const, content: { text: "Setelah bertahun-tahun penuh cinta dan tawa, kami sangat senang memulai kebersamaan selamanya.", as: "p" as const }, editable: { label: "Deskripsi", maxLength: 200 }, style: { typography: { fontSize: "13px", color: "#7a6555", textAlign: "center" as const, lineHeight: "22px", fontFamily: "'Inter', sans-serif" }, maxWidth: "280px", margin: { bottom: "24px" } }, animation: { preset: "fade" as const, timing: { delay: 0.5 } } },
        { id: crypto.randomUUID(), type: "divider" as const, content: { variant: "line" as const, thickness: 1, color: "#d4a574" }, style: { opacity: 0.4, margin: "0 auto" }, animation: { preset: "fade" as const } },
      ],
    }),
  },
  {
    id: "tpl-event",
    name: "Detail Acara",
    description: "Tanggal, waktu, dan lokasi acara",
    icon: "CalendarDays",
    factory: () => ({
      id: `sec-${crypto.randomUUID().slice(0, 8)}`,
      style: {
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        padding: "48px 24px", minHeight: "100%",
        background: { type: "gradient" as const, gradient: "linear-gradient(180deg, #faf5f0 0%, #f0e6d8 100%)" },
      },
      blocks: [
        { id: crypto.randomUUID(), type: "text" as const, content: { text: "Detail Acara", as: "h2" as const }, style: { typography: { fontSize: "28px", fontWeight: "bold", color: "#8b5e3c", textAlign: "center" as const, fontFamily: "'Playfair Display', serif" }, margin: { bottom: "20px" } }, animation: { preset: "fade" as const, direction: "up" as const } },
        { id: crypto.randomUUID(), type: "container" as const, content: { blocks: [
          { id: crypto.randomUUID(), type: "text" as const, content: { text: "Sabtu", as: "p" as const }, style: { typography: { fontSize: "12px", color: "#7a6555", textAlign: "center" as const, textTransform: "uppercase" as const, letterSpacing: "2px" } } },
          { id: crypto.randomUUID(), type: "text" as const, content: { text: "28", as: "h3" as const }, style: { typography: { fontSize: "56px", fontWeight: "bold", color: "#2c1810", textAlign: "center" as const, fontFamily: "'Playfair Display', serif", lineHeight: "1" } } },
          { id: crypto.randomUUID(), type: "text" as const, content: { text: "Oktober 2026", as: "p" as const }, style: { typography: { fontSize: "12px", color: "#7a6555", textAlign: "center" as const, textTransform: "uppercase" as const, letterSpacing: "2px" } } },
        ] }, style: { display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "24px 40px", border: { width: "1px", style: "solid" as const, color: "rgba(212,165,116,0.4)", radius: "12px" }, margin: { bottom: "24px" }, background: { type: "solid" as const, color: "rgba(255,255,255,0.6)" }, backdropFilter: "blur(8px)" }, animation: { preset: "scale" as const, timing: { delay: 0.3 } } },
        { id: crypto.randomUUID(), type: "text" as const, content: { text: "10:00 WIB — Grand Ballroom<br/>City Center Hotel", html: true, as: "p" as const }, editable: { label: "Lokasi" }, style: { typography: { fontSize: "13px", color: "#7a6555", textAlign: "center" as const, lineHeight: "22px", fontFamily: "'Inter', sans-serif" }, margin: { bottom: "32px" } }, animation: { preset: "fade" as const, timing: { delay: 0.5 } } },
        { id: crypto.randomUUID(), type: "countdown" as const, content: { targetDate: "2026-10-28T10:00:00+08:00", labels: { days: "Hari", hours: "Jam", minutes: "Menit", seconds: "Detik" }, expiredText: "Acara Sedang Berlangsung" }, style: { padding: "16px", background: { type: "solid" as const, color: "rgba(255,255,255,0.8)" }, border: { radius: "16px", color: "rgba(212,165,116,0.3)", width: "1px", style: "solid" as const }, boxShadow: "0 4px 20px rgba(139,94,60,0.1)", typography: { color: "#2c1810", fontFamily: "'Inter', sans-serif" } }, animation: { preset: "bounce" as const, timing: { delay: 0.7 } } },
      ],
    }),
  },
  {
    id: "tpl-timeline",
    name: "Kronologi",
    description: "Rangkaian acara dalam timeline vertikal",
    icon: "Clock",
    factory: () => ({
      id: `sec-${crypto.randomUUID().slice(0, 8)}`,
      style: {
        display: "flex", flexDirection: "column", alignItems: "center",
        padding: "48px 24px", minHeight: "100%",
        background: { type: "solid" as const, color: "#faf5f0" },
      },
      blocks: [
        { id: crypto.randomUUID(), type: "text" as const, content: { text: "Rangkaian Acara", as: "h2" as const }, style: { typography: { fontSize: "28px", fontWeight: "bold", color: "#8b5e3c", textAlign: "center" as const, fontFamily: "'Playfair Display', serif" }, margin: { bottom: "32px" } }, animation: { preset: "fade" as const, direction: "up" as const } },
        // Timeline item 1
        { id: crypto.randomUUID(), type: "container" as const, content: { blocks: [
          { id: crypto.randomUUID(), type: "text" as const, content: { text: "09:00", as: "p" as const }, style: { typography: { fontSize: "14px", fontWeight: "bold", color: "#8b5e3c", fontFamily: "'Inter', sans-serif" } } },
          { id: crypto.randomUUID(), type: "text" as const, content: { text: "Akad Nikah", as: "h4" as const }, editable: { label: "Acara 1" }, style: { typography: { fontSize: "16px", fontWeight: "bold", color: "#2c1810", fontFamily: "'Playfair Display', serif" } } },
          { id: crypto.randomUUID(), type: "text" as const, content: { text: "Prosesi sakral akad nikah", as: "p" as const }, editable: { label: "Detail Acara 1" }, style: { typography: { fontSize: "12px", color: "#7a6555", fontFamily: "'Inter', sans-serif" } } },
        ] }, style: { display: "flex", flexDirection: "column", gap: "4px", padding: "16px 20px", border: { width: "0 0 0 2px", style: "solid" as const, color: "#d4a574" }, margin: { bottom: "16px", left: "20px" }, width: "100%" }, animation: { preset: "fade" as const, direction: "left" as const, timing: { delay: 0.2 } } },
        // Timeline item 2
        { id: crypto.randomUUID(), type: "container" as const, content: { blocks: [
          { id: crypto.randomUUID(), type: "text" as const, content: { text: "11:00", as: "p" as const }, style: { typography: { fontSize: "14px", fontWeight: "bold", color: "#8b5e3c", fontFamily: "'Inter', sans-serif" } } },
          { id: crypto.randomUUID(), type: "text" as const, content: { text: "Resepsi", as: "h4" as const }, editable: { label: "Acara 2" }, style: { typography: { fontSize: "16px", fontWeight: "bold", color: "#2c1810", fontFamily: "'Playfair Display', serif" } } },
          { id: crypto.randomUUID(), type: "text" as const, content: { text: "Pesta perayaan pernikahan", as: "p" as const }, editable: { label: "Detail Acara 2" }, style: { typography: { fontSize: "12px", color: "#7a6555", fontFamily: "'Inter', sans-serif" } } },
        ] }, style: { display: "flex", flexDirection: "column", gap: "4px", padding: "16px 20px", border: { width: "0 0 0 2px", style: "solid" as const, color: "#d4a574" }, margin: { bottom: "16px", left: "20px" }, width: "100%" }, animation: { preset: "fade" as const, direction: "left" as const, timing: { delay: 0.4 } } },
      ],
    }),
  },
  {
    id: "tpl-gallery",
    name: "Galeri Foto",
    description: "Koleksi foto dalam grid",
    icon: "LayoutGrid",
    factory: () => ({
      id: `sec-${crypto.randomUUID().slice(0, 8)}`,
      style: {
        display: "flex", flexDirection: "column", alignItems: "center",
        padding: "48px 24px", minHeight: "100%",
        background: { type: "solid" as const, color: "#faf5f0" },
      },
      blocks: [
        { id: crypto.randomUUID(), type: "text" as const, content: { text: "Galeri Kami", as: "h2" as const }, style: { typography: { fontSize: "28px", fontWeight: "bold", color: "#8b5e3c", textAlign: "center" as const, fontFamily: "'Playfair Display', serif" }, margin: { bottom: "24px" } }, animation: { preset: "fade" as const, direction: "up" as const } },
        { id: crypto.randomUUID(), type: "container" as const, content: { blocks: [
          { id: crypto.randomUUID(), type: "image" as const, content: { src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=80", alt: "Foto 1", objectFit: "cover" as const }, editable: { label: "Foto 1", canReplace: true }, style: { width: "48%", height: "120px", border: { radius: "8px" } }, animation: { preset: "scale" as const, timing: { delay: 0.1 } } },
          { id: crypto.randomUUID(), type: "image" as const, content: { src: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=400&q=80", alt: "Foto 2", objectFit: "cover" as const }, editable: { label: "Foto 2", canReplace: true }, style: { width: "48%", height: "120px", border: { radius: "8px" } }, animation: { preset: "scale" as const, timing: { delay: 0.2 } } },
          { id: crypto.randomUUID(), type: "image" as const, content: { src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&q=80", alt: "Foto 3", objectFit: "cover" as const }, editable: { label: "Foto 3", canReplace: true }, style: { width: "48%", height: "120px", border: { radius: "8px" } }, animation: { preset: "scale" as const, timing: { delay: 0.3 } } },
          { id: crypto.randomUUID(), type: "image" as const, content: { src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=80", alt: "Foto 4", objectFit: "cover" as const }, editable: { label: "Foto 4", canReplace: true }, style: { width: "48%", height: "120px", border: { radius: "8px" } }, animation: { preset: "scale" as const, timing: { delay: 0.4 } } },
        ], layout: "flex" as const }, style: { display: "flex", flexDirection: "row", gap: "8px", width: "100%", custom: { flexWrap: "wrap", justifyContent: "center" } }, animation: { preset: "fade" as const } },
      ],
    }),
  },
  {
    id: "tpl-rsvp",
    name: "RSVP & Penutup",
    description: "Formulir konfirmasi kehadiran",
    icon: "Mail",
    factory: () => ({
      id: `sec-${crypto.randomUUID().slice(0, 8)}`,
      style: {
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        padding: "48px 24px", minHeight: "100%",
        background: { type: "gradient" as const, gradient: "linear-gradient(180deg, #f0e6d8 0%, #faf5f0 100%)" },
      },
      blocks: [
        { id: crypto.randomUUID(), type: "text" as const, content: { text: "Konfirmasi Kehadiran", as: "h2" as const }, style: { typography: { fontSize: "28px", fontWeight: "bold", color: "#8b5e3c", textAlign: "center" as const, fontFamily: "'Playfair Display', serif" }, margin: { bottom: "16px" } }, animation: { preset: "fade" as const, direction: "up" as const } },
        { id: crypto.randomUUID(), type: "text" as const, content: { text: "Kehadiran Anda akan sangat berarti bagi kami.", as: "p" as const }, style: { typography: { fontSize: "13px", color: "#7a6555", textAlign: "center" as const, fontFamily: "'Inter', sans-serif" }, margin: { bottom: "24px" } }, animation: { preset: "fade" as const, timing: { delay: 0.2 } } },
        { id: crypto.randomUUID(), type: "button" as const, content: { label: "Konfirmasi Sekarang", action: { type: "modal" as const, modalId: "rsvp" } }, style: { padding: "14px 48px", background: { type: "solid" as const, color: "#8b5e3c" }, typography: { color: "#fff", fontWeight: "600", fontSize: "13px", letterSpacing: "1px", fontFamily: "'Inter', sans-serif" }, border: { radius: "6px" }, boxShadow: "0 4px 16px rgba(139,94,60,0.3)" }, animation: { preset: "scale" as const, timing: { delay: 0.4 } } },
        { id: crypto.randomUUID(), type: "spacer" as const, content: { height: "24px" } },
        { id: crypto.randomUUID(), type: "text" as const, content: { text: "Dibuat dengan ♥ oleh MOMENU", as: "p" as const }, style: { typography: { fontSize: "10px", color: "#bbb", textAlign: "center" as const, fontFamily: "'Inter', sans-serif" } }, animation: { preset: "fade" as const } },
      ],
    }),
  },
  {
    id: "tpl-footer",
    name: "Penutup (Footer)",
    description: "Halaman akhir berisi ucapan terima kasih dan nama pasangan",
    icon: "HeartHandshake",
    factory: () => ({
      id: `sec-${crypto.randomUUID().slice(0, 8)}`,
      style: {
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        padding: "60px 24px", minHeight: "60vh",
        background: { type: "solid" as const, color: "#1c1410" },
      },
      blocks: [
        { id: crypto.randomUUID(), type: "text" as const, content: { text: "Terima Kasih", as: "h2" as const }, style: { typography: { fontSize: "32px", fontWeight: "bold", color: "#d4a574", textAlign: "center" as const, fontFamily: "'Playfair Display', serif" }, margin: { bottom: "16px" } }, animation: { preset: "fade" as const, direction: "up" as const } },
        { id: crypto.randomUUID(), type: "text" as const, content: { text: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.", as: "p" as const }, style: { typography: { fontSize: "12px", color: "rgba(255,255,255,0.7)", textAlign: "center" as const, lineHeight: "22px", fontFamily: "'Inter', sans-serif" }, maxWidth: "300px", margin: { bottom: "40px" } }, animation: { preset: "fade" as const, timing: { delay: 0.2 } } },
        { id: crypto.randomUUID(), type: "text" as const, content: { text: "Kami yang berbahagia", as: "p" as const }, style: { typography: { fontSize: "11px", color: "#8b5e3c", letterSpacing: "2px", textAlign: "center" as const, textTransform: "uppercase" as const, fontFamily: "'Inter', sans-serif" }, margin: { bottom: "8px" } }, animation: { preset: "fade" as const, timing: { delay: 0.4 } } },
        { id: crypto.randomUUID(), type: "text" as const, content: { text: "Nama & Pasangan", as: "h3" as const }, editable: { label: "Nama Pasangan" }, style: { typography: { fontSize: "24px", fontWeight: "bold", color: "#fff", textAlign: "center" as const, fontFamily: "'Playfair Display', serif" }, margin: { bottom: "48px" } }, animation: { preset: "scale" as const, timing: { delay: 0.6 } } },
        { id: crypto.randomUUID(), type: "divider" as const, content: { variant: "line" as const, thickness: 1, color: "#d4a574" }, style: { opacity: 0.2, margin: "0 auto 24px auto", width: "50px" }, animation: { preset: "fade" as const } },
        { id: crypto.randomUUID(), type: "text" as const, content: { text: "© 2026 MOMENU. All rights reserved.", as: "p" as const }, style: { typography: { fontSize: "10px", color: "rgba(255,255,255,0.4)", textAlign: "center" as const, fontFamily: "'Inter', sans-serif" } }, animation: { preset: "fade" as const } },
      ],
    }),
  },
];
