import { Theme } from "@/lib/types";

export const pawiwahanAgungTheme: Theme = {
  schemaVersion: 1,
  meta: {
    id: "balinese-hindu-dark",
    name: "Pawiwahan Agung (Dark)",
    version: "6.1.0",
  },
  global: {
    fonts: {
      heading: "'Cinzel', serif",
      body: "'Lora', serif",
      urls: [
        "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Lora:ital,wght@0,400;0,500;1,400&display=swap",
      ],
    },
    colors: {
      primary: "#1a100b",
      accent: "#d4af37",
      dark: "#f8f5f0",
      cream: "#2d1b11",
    },
    music: {
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
      autoplay: true,
      loop: true,
    },
    navigation: {
      enabled: true,
      position: "bottom",
      style: {
        background: { type: "solid", color: "rgba(26, 16, 11, 0.9)" },
        backdropFilter: "blur(12px)",
        border: {
          radius: "24px",
          color: "rgba(212, 175, 55, 0.3)",
          width: "1px",
          style: "solid",
        },
        margin: { bottom: "16px" },
        boxShadow: "0px -5px 20px rgba(0, 0, 0, 0.5)",
      },
      links: [
        {
          id: "nav-1",
          label: "Pangawit",
          icon: "Home",
          targetSectionId: "sec-cover",
        },
        {
          id: "nav-2",
          label: "Sang Catur",
          icon: "Heart",
          targetSectionId: "sec-couple",
        },
        {
          id: "nav-3",
          label: "Dudonan",
          icon: "MapPin",
          targetSectionId: "sec-event",
        },
        {
          id: "nav-4",
          label: "Galeri",
          icon: "LayoutGrid",
          targetSectionId: "sec-gallery",
        },
        {
          id: "nav-5",
          label: "Punia",
          icon: "Mail",
          targetSectionId: "sec-guestbook",
        },
      ],
    },
  },
  sections: [
    // 1. Cover
    {
      id: "sec-cover",
      name: "Pangawit (Sampul)",
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        minHeight: "100%",
        position: "relative",
        md: { padding: "80px 48px" },
        lg: { padding: "120px 64px" },
        background: {
          type: "image",
          imageUrl:
            "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1080&q=80",
          size: "cover",
          position: "center",
          overlay: "rgba(0, 0, 0, 0.5)",
        },
      },
      decorations: [
        {
          id: "dec-tl",
          src: "https://www.svgrepo.com/show/364132/frame.svg", // Using a floral frame as a placeholder
          position: "top-left",
          style: {
            width: "150px",
            opacity: 0.8,
            offsetX: "-20px",
            offsetY: "-20px",
            filter:
              "brightness(0) saturate(100%) invert(77%) sepia(43%) saturate(629%) hue-rotate(3deg) brightness(91%) contrast(89%)",
          },
          animation: {
            preset: "fade",
            direction: "down",
            timing: { duration: 1.5 },
          },
        },
        {
          id: "dec-br",
          src: "https://www.svgrepo.com/show/364132/frame.svg",
          position: "bottom-right",
          style: {
            width: "150px",
            opacity: 0.8,
            offsetX: "20px",
            offsetY: "20px",
            filter:
              "brightness(0) saturate(100%) invert(77%) sepia(43%) saturate(629%) hue-rotate(3deg) brightness(91%) contrast(89%)",
          },
          animation: {
            preset: "fade",
            direction: "up",
            timing: { duration: 1.5 },
          },
        },
      ],
      blocks: [
        {
          id: "c-om",
          type: "text",
          content: { text: "Om Swastiastu", as: "p" },
          style: {
            typography: {
              fontSize: "14px",
              color: "#d4af37",
              textAlign: "center",
              fontFamily: "'Lora', serif",
              letterSpacing: "4px",
              textTransform: "uppercase",
            },
            margin: { bottom: "40px" },
          },
          animation: {
            preset: "fade",
            direction: "down",
            timing: { duration: 1.5 },
          },
        },

        {
          id: "c1",
          type: "text",
          editable: { label: "Nama Pria" },
          content: { text: "Bagus", as: "h1" },
          style: {
            typography: {
              fontSize: "64px",
              fontWeight: "400",
              color: "#d4af37",
              textAlign: "center",
              fontFamily: "'Cinzel', serif",
            },
            margin: { bottom: "-5px" },
            md: { typography: { fontSize: "96px" } },
            lg: { typography: { fontSize: "120px" } },
          },
          animation: { preset: "blur", timing: { delay: 0.5, duration: 1.5 } },
        },
        {
          id: "c2",
          type: "text",
          content: { text: "&", as: "p" },
          style: {
            typography: {
              fontSize: "28px",
              color: "#f8f5f0",
              textAlign: "center",
              fontFamily: "'Cinzel', serif",
              fontStyle: "italic",
            },
            margin: { bottom: "-5px" },
            md: { typography: { fontSize: "40px" } },
          },
          animation: { preset: "scale", timing: { delay: 1 } },
        },
        {
          id: "c3",
          type: "text",
          editable: { label: "Nama Wanita" },
          content: { text: "Ayu", as: "h1" },
          style: {
            typography: {
              fontSize: "64px",
              fontWeight: "400",
              color: "#d4af37",
              textAlign: "center",
              fontFamily: "'Cinzel', serif",
            },
            margin: { bottom: "50px" },
            md: {
              typography: { fontSize: "96px" },
              margin: { bottom: "80px" },
            },
            lg: {
              typography: { fontSize: "120px" },
              margin: { bottom: "100px" },
            },
          },
          animation: { preset: "blur", timing: { delay: 1.2, duration: 1.5 } },
        },

        {
          id: "c-guest-label",
          type: "text",
          content: { text: "Katur Majeng Ring:", as: "p" },
          style: {
            typography: {
              fontSize: "11px",
              color: "rgba(248,245,240,0.7)",
              textAlign: "center",
              fontFamily: "'Lora', serif",
              letterSpacing: "2px",
              textTransform: "uppercase",
            },
            margin: { bottom: "8px" },
          },
          animation: { preset: "fade", timing: { delay: 1.5 } },
        },
        {
          id: "c-guest-name",
          type: "text",
          content: { text: "{{guestName}}", as: "h3" },
          style: {
            typography: {
              fontSize: "22px",
              color: "#f8f5f0",
              textAlign: "center",
              fontFamily: "'Cinzel', serif",
              fontWeight: "600",
            },
            margin: { bottom: "40px" },
          },
          animation: { preset: "scale", timing: { delay: 1.8 } },
        },

        {
          id: "c-btn",
          type: "button",
          content: {
            label: "Buka Undangan",
            action: { type: "custom", handler: "open-invitation" },
          },
          style: {
            padding: "14px 40px",
            background: { type: "solid", color: "#d4af37" },
            typography: {
              color: "#1a100b",
              fontWeight: "600",
              letterSpacing: "2px",
              fontSize: "11px",
              textTransform: "uppercase",
              fontFamily: "'Lora', serif",
            },
            border: {
              radius: "4px",
              width: "0px",
              style: "none",
              color: "transparent",
            },
          },
          animation: {
            preset: "fade",
            direction: "up",
            timing: { delay: 2.2 },
          },
        },
      ],
    },
    // 2. Quote (Sloka Weda)
    {
      id: "sec-quote",
      name: "Sloka Suci",
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "100px 32px",
        minHeight: "50%",
        background: { type: "solid", color: "#1a100b" },
        md: { padding: "140px 80px" },
        lg: { padding: "180px 120px" },
      },
      decorations: [
        {
          id: "dec-q-tr",
          src: "https://www.svgrepo.com/show/339462/leaf.svg",
          position: "top-right",
          style: {
            width: "80px",
            opacity: 0.3,
            offsetX: "10px",
            offsetY: "10px",
            filter:
              "brightness(0) saturate(100%) invert(77%) sepia(43%) saturate(629%) hue-rotate(3deg) brightness(91%) contrast(89%)",
          },
          animation: {
            preset: "fade",
            direction: "left",
            timing: { delay: 0.5 },
          },
        },
        {
          id: "dec-q-bl",
          src: "https://www.svgrepo.com/show/339462/leaf.svg",
          position: "bottom-left",
          style: {
            width: "80px",
            opacity: 0.3,
            offsetX: "-10px",
            offsetY: "-10px",
            filter:
              "brightness(0) saturate(100%) invert(77%) sepia(43%) saturate(629%) hue-rotate(3deg) brightness(91%) contrast(89%)",
          },
          animation: {
            preset: "fade",
            direction: "right",
            timing: { delay: 0.5 },
          },
        },
      ],
      blocks: [
        {
          id: "q-div1",
          type: "divider",
          content: {
            variant: "ornament",
            ornamentSrc: "https://www.svgrepo.com/show/339462/leaf.svg",
          },
          style: {
            width: "40px",
            margin: { bottom: "40px" },
            opacity: 0.6,
            filter:
              "brightness(0) saturate(100%) invert(77%) sepia(43%) saturate(629%) hue-rotate(3deg) brightness(91%) contrast(89%)",
          },
        }, // Gold CSS Filter

        {
          id: "q-text",
          type: "text",
          content: {
            text: "“Ihaiva stam ma vi yaustam, visvam ayur vyasnutam, kridantau putrair naptrbhih, modamanau sve grhe”",
            as: "p",
          },
          style: {
            typography: {
              fontSize: "16px",
              color: "#d4af37",
              textAlign: "center",
              fontFamily: "'Cinzel', serif",
              fontStyle: "italic",
              lineHeight: "28px",
            },
            margin: { bottom: "32px" },
            md: { typography: { fontSize: "22px", lineHeight: "40px" } },
          },
          animation: { preset: "fade", direction: "up" },
        },
        {
          id: "q-text-id",
          type: "text",
          content: {
            text: "Semoga kalian berdua tetap di sini, tak pernah terpisahkan, mencapai umur penuh, bermain-main dengan anak-cucu, senantiasa bersukacita di rumah sendiri.",
            as: "p",
          },
          style: {
            typography: {
              fontSize: "12px",
              color: "rgba(248,245,240,0.8)",
              textAlign: "center",
              fontFamily: "'Lora', serif",
              lineHeight: "22px",
            },
            margin: { bottom: "24px" },
            md: { typography: { fontSize: "15px", lineHeight: "26px" } },
          },
          animation: {
            preset: "fade",
            direction: "up",
            timing: { delay: 0.2 },
          },
        },

        {
          id: "q-author",
          type: "text",
          content: { text: "— Rg Veda X.85.42 —", as: "p" },
          style: {
            typography: {
              fontSize: "12px",
              color: "#d4af37",
              textAlign: "center",
              fontFamily: "'Lora', serif",
              fontWeight: "600",
              letterSpacing: "3px",
            },
            opacity: 0.8,
          },
          animation: { preset: "fade", timing: { delay: 0.3 } },
        },
      ],
    },
    // 3. Couple (Sang Catur)
    {
      id: "sec-couple",
      name: "Sang Catur",
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "100px 24px",
        minHeight: "100%",
        background: { type: "solid", color: "#2d1b11" },
        md: { padding: "120px 64px" },
        lg: { padding: "160px 120px" },
      },
      blocks: [
        {
          id: "cp-title",
          type: "text",
          content: { text: "P A W I W A H A N", as: "h2" },
          style: {
            typography: {
              fontSize: "16px",
              color: "#d4af37",
              textAlign: "center",
              fontFamily: "'Cinzel', serif",
              letterSpacing: "8px",
            },
            margin: { bottom: "16px" },
          },
          animation: { preset: "fade", direction: "up" },
        },
        {
          id: "cp-names",
          type: "text",
          editable: { label: "Nama Panggilan Pasangan" },
          content: { text: "Bagus & Ayu", as: "h3" },
          style: {
            typography: {
              fontSize: "36px",
              color: "#f8f5f0",
              textAlign: "center",
              fontFamily: "'Cinzel', serif",
            },
            margin: { bottom: "60px" },
            md: { typography: { fontSize: "48px" } },
            lg: { typography: { fontSize: "64px" } },
          },
          animation: {
            preset: "fade",
            direction: "up",
            timing: { delay: 0.1 },
          },
        },

        {
          id: "cp-photo-wrapper",
          type: "container",
          content: {
            blocks: [
              {
                id: "cp-photo",
                type: "image",
                editable: { label: "Foto Pasangan" },
                content: {
                  src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&q=80",
                  alt: "Pasangan",
                  objectFit: "cover",
                },
                style: {
                  position: "absolute",
                  top: "10px",
                  left: "10px",
                  width: "calc(100% - 20px)",
                  height: "calc(100% - 20px)",
                  border: { radius: "50%" },
                },
                animation: { preset: "blur" },
              },
              {
                id: "cp-frame",
                type: "image",
                editable: { label: "Bingkai (PNG Transparan)" },
                content: {
                  src: "https://www.svgrepo.com/show/528347/circle-dashed.svg",
                  alt: "Frame",
                  objectFit: "contain",
                },
                style: {
                  position: "absolute",
                  top: "0",
                  left: "0",
                  width: "100%",
                  height: "100%",
                  zIndex: 10,
                  filter:
                    "brightness(0) saturate(100%) invert(77%) sepia(43%) saturate(629%) hue-rotate(3deg) brightness(91%) contrast(89%)",
                },
                animation: { preset: "scale", timing: { delay: 0.3 } },
              },
            ],
            layout: "absolute",
          },
          style: {
            width: "260px",
            height: "260px",
            position: "relative",
            margin: { bottom: "60px" },
            md: { width: "320px", height: "320px", margin: { bottom: "80px" } },
            lg: {
              width: "400px",
              height: "400px",
              margin: { bottom: "100px" },
            },
          },
          animation: {
            preset: "fade",
            direction: "up",
            timing: { delay: 0.2 },
          },
        },

        {
          id: "cp-info-pria",
          type: "text",
          editable: { label: "Info Pria" },
          content: {
            text: "<b>I PUTU GEDE BAGUS, S.E.</b><br/>Putra pertama dari keluarga<br/>Bapak Nyoman S. & Ibu Made",
            html: true,
            as: "p",
          },
          style: {
            typography: {
              fontSize: "13px",
              color: "rgba(248,245,240,0.8)",
              fontFamily: "'Lora', serif",
              textAlign: "center",
              lineHeight: "1.8",
            },
            margin: { bottom: "32px" },
            md: { typography: { fontSize: "15px" } },
          },
          animation: {
            preset: "fade",
            direction: "up",
            timing: { delay: 0.3 },
          },
        },
        {
          id: "cp-div1",
          type: "divider",
          content: { variant: "line", thickness: 1, color: "#d4af37" },
          style: { width: "40px", margin: { bottom: "32px" }, opacity: 0.5 },
          animation: { preset: "fade" },
        },
        {
          id: "cp-info-wanita",
          type: "text",
          editable: { label: "Info Wanita" },
          content: {
            text: "<b>NI KADEK AYU, S.E.</b><br/>Putri kedua dari keluarga<br/>Bapak Wayan T. & Ibu Ketut",
            html: true,
            as: "p",
          },
          style: {
            typography: {
              fontSize: "13px",
              color: "rgba(248,245,240,0.8)",
              fontFamily: "'Lora', serif",
              textAlign: "center",
              lineHeight: "1.8",
            },
            md: { typography: { fontSize: "15px" } },
          },
          animation: {
            preset: "fade",
            direction: "up",
            timing: { delay: 0.4 },
          },
        },
      ],
    },
    // 4. Event (Dudonan Karya)
    {
      id: "sec-event",
      name: "Dudonan Karya",
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "100px 24px",
        minHeight: "100%",
        md: { padding: "120px 64px" },
        lg: { padding: "160px 120px" },
        background: {
          type: "image",
          imageUrl:
            "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=1080&q=80",
          size: "cover",
          position: "center",
          overlay: "rgba(26,16,11,0.92)",
        },
      },
      blocks: [
        {
          id: "ev-title",
          type: "text",
          editable: { label: "Judul Acara" },
          content: { text: "DUDONAN KARYA", as: "h2" },
          style: {
            typography: {
              fontSize: "18px",
              color: "#d4af37",
              textAlign: "center",
              fontFamily: "'Cinzel', serif",
              letterSpacing: "8px",
            },
            margin: { bottom: "24px" },
            md: { typography: { fontSize: "24px" } },
          },
          animation: { preset: "fade", direction: "up" },
        },
        {
          id: "ev-desc",
          type: "text",
          editable: { label: "Deskripsi Acara" },
          content: {
            text: "Atas asung kertha wara nugraha Ida Sang Hyang Widhi Wasa, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk hadir memberikan doa restu pada acara kami.",
            as: "p",
          },
          style: {
            typography: {
              fontSize: "13px",
              color: "rgba(248,245,240,0.8)",
              textAlign: "center",
              fontFamily: "'Lora', serif",
              lineHeight: "1.8",
            },
            margin: { bottom: "60px" },
            md: {
              typography: { fontSize: "15px" },
              margin: { bottom: "80px" },
            },
            lg: { margin: { bottom: "100px" } },
          },
          animation: {
            preset: "fade",
            direction: "up",
            timing: { delay: 0.1 },
          },
        },

        {
          id: "ev-timeline",
          type: "timeline",
          editable: { label: "Jadwal Acara" },
          content: {
            events: [
              {
                id: "e1",
                title: "Mekala-kalaan & Pawiwahan",
                date: "Rabu, 28 Oktober 2026",
                time: "10.00 WITA - Selesai",
                location: "Griya Agung Denpasar",
              },
              {
                id: "e2",
                title: "Resepsi Pernikahan",
                date: "Rabu, 28 Oktober 2026",
                time: "18.00 WITA - Selesai",
                location:
                  "Griya Agung Denpasar<br/>Jl. Raya Puputan, Renon, Denpasar",
              },
            ],
            layout: "cards",
          },
          style: {
            width: "100%",
            margin: { bottom: "60px" },
            md: { margin: { bottom: "80px" } },
            typography: { color: "#f8f5f0", fontFamily: "'Lora', serif" },
          },
          animation: {
            preset: "fade",
            direction: "up",
            timing: { delay: 0.2 },
          },
        },

        {
          id: "ev-map",
          type: "map",
          editable: { label: "Peta Lokasi" },
          content: {
            embedUrl:
              "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.0203001889417!2d115.22501061478204!3d-8.689626393755495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd240f90c58e0a3%3A0xc3b5e40e69a08ea1!2sRenon%2C%20Denpasar%20Sel.%2C%20Kota%20Denpasar%2C%20Bali!5e0!3m2!1sen!2sid!4v1680145624707!5m2!1sen!2sid",
            height: "300",
          },
          style: {
            width: "100%",
            border: {
              radius: "12px",
              width: "1px",
              style: "solid",
              color: "rgba(212,175,55,0.3)",
            },
            padding: "4px",
            margin: { bottom: "60px" },
            background: { type: "solid", color: "rgba(255,255,255,0.05)" },
            filter:
              "invert(90%) hue-rotate(180deg) brightness(80%) contrast(110%)",
          },
          animation: { preset: "fade", timing: { delay: 0.4 } },
        },

        {
          id: "ev-countdown",
          type: "countdown",
          editable: { label: "Hitung Mundur" },
          content: {
            targetDate: "2026-10-28T10:00:00+08:00",
            labels: {
              days: "Hari",
              hours: "Jam",
              minutes: "Menit",
              seconds: "Detik",
            },
            layout: "grid",
          },
          style: {
            padding: "0",
            typography: {
              color: "#d4af37",
              fontFamily: "'Cinzel', serif",
              fontSize: "24px",
            },
            md: { typography: { fontSize: "24px" } },
            lg: { typography: { fontSize: "32px" } },
          },
          animation: { preset: "scale", timing: { delay: 0.5 } },
        },
      ],
    },
    // 5. Galeri
    {
      id: "sec-gallery",
      name: "Galeri & Momen Indah",
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "100px 0px 100px 0px",
        background: { type: "solid", color: "#1a100b" },
        md: { padding: "140px 40px 140px 40px" },
        lg: { padding: "160px 80px 160px 80px" },
      },
      blocks: [
        {
          id: "car-t1",
          type: "text",
          editable: { label: "Judul Galeri" },
          content: { text: "MEMORI", as: "h2" },
          style: {
            typography: {
              fontSize: "18px",
              color: "#d4af37",
              textAlign: "center",
              fontFamily: "'Cinzel', serif",
              letterSpacing: "8px",
            },
            margin: { bottom: "60px" },
          },
          animation: { preset: "fade", direction: "up" },
        },
        {
          id: "car-grid",
          type: "gallery",
          editable: { label: "Slide Foto" },
          content: {
            images: [
              {
                id: "cr-1",
                url: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=600&q=80",
                alt: "Bali",
              },
              {
                id: "cr-2",
                url: "https://images.unsplash.com/photo-1604810960533-31ed531398bb?w=600&q=80",
                alt: "Bali",
              },
              {
                id: "cr-3",
                url: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=600&q=80",
                alt: "Bali",
              },
              {
                id: "cr-4",
                url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80",
                alt: "Bali",
              },
            ],
            layout: "carousel",
          },
          style: { width: "100%", margin: { left: "24px", bottom: "60px" } },
        },
        {
          id: "gl-grid",
          type: "gallery",
          editable: { label: "Foto Galeri" },
          content: {
            images: [
              {
                id: "gl-i1",
                url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&q=80",
                alt: "Bali",
              },
              {
                id: "gl-i2",
                url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80",
                alt: "Bali",
              },
              {
                id: "gl-i3",
                url: "https://images.unsplash.com/photo-1604810960533-31ed531398bb?w=600&q=80",
                alt: "Bali",
              },
              {
                id: "gl-i4",
                url: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=600&q=80",
                alt: "Bali",
              },
            ],
            layout: "masonry",
          },
          style: { width: "100%", padding: "0 24px" },
        },
      ],
    },
    // 7. RSVP, Punia & Guestbook
    {
      id: "sec-guestbook",
      name: "Asung Kertha (Doa)",
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "100px 24px 120px 24px",
        position: "relative",
        md: { padding: "120px 64px 140px 64px" },
        lg: { padding: "160px 120px 180px 120px" },
        background: { type: "solid", color: "#2d1b11" },
      },
      blocks: [
        {
          id: "ang1",
          type: "text",
          editable: { label: "Judul Tanda Kasih" },
          content: { text: "TANDA KASIH", as: "h2" },
          style: {
            typography: {
              fontSize: "18px",
              color: "#d4af37",
              textAlign: "center",
              fontFamily: "'Cinzel', serif",
              letterSpacing: "8px",
            },
            margin: { bottom: "24px" },
          },
          animation: { preset: "fade", direction: "up" },
        },
        {
          id: "ang2",
          type: "text",
          editable: { label: "Deskripsi Tanda Kasih" },
          content: {
            text: "Bagi keluarga/sahabat yang ingin mengirimkan hadiah, silakan mengirimkannya melalui tautan/rekening di bawah ini:",
            as: "p",
          },
          style: {
            typography: {
              fontSize: "13px",
              color: "rgba(248,245,240,0.8)",
              textAlign: "center",
              fontFamily: "'Lora', serif",
              lineHeight: "1.8",
            },
            margin: { bottom: "40px" },
          },
          animation: { preset: "fade", timing: { delay: 0.2 } },
        },

        {
          id: "ang3",
          type: "bank-account",
          editable: { label: "Rekening Bank" },
          content: {
            bankName: "BCA",
            accountName: "I PUTU GEDE BAGUS",
            accountNumber: "010203040506",
            qrCodeUrl:
              "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=qris-dummy",
          },
          style: {
            typography: { color: "#f8f5f0", fontFamily: "'Lora', serif" },
            border: {
              radius: "12px",
              width: "1px",
              style: "solid",
              color: "rgba(212,175,55,0.4)",
            },
            background: { type: "solid", color: "#1a100b" },
            padding: "24px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
          },
          animation: { preset: "scale", timing: { delay: 0.4 } },
        },

        { id: "rs4", type: "spacer", content: { height: "80px" } },

        {
          id: "rs1",
          type: "text",
          editable: { label: "Judul Buku Tamu" },
          content: { text: "BUKU TAMU", as: "h2" },
          style: {
            typography: {
              fontSize: "18px",
              color: "#d4af37",
              textAlign: "center",
              fontFamily: "'Cinzel', serif",
              letterSpacing: "8px",
            },
            margin: { bottom: "16px" },
          },
          animation: { preset: "fade", direction: "up" },
        },
        {
          id: "rs2",
          type: "text",
          editable: { label: "Deskripsi Buku Tamu" },
          content: {
            text: "Tinggalkan pesan dan doa restu untuk kami berdua.",
            as: "p",
          },
          style: {
            typography: {
              fontSize: "13px",
              color: "rgba(248,245,240,0.8)",
              textAlign: "center",
              fontFamily: "'Lora', serif",
            },
            margin: { bottom: "40px" },
          },
          animation: { preset: "fade", timing: { delay: 0.2 } },
        },

        {
          id: "rs3",
          type: "guestbook",
          content: {
            displayMode: "masonry",
            limit: 6,
            formLabel: "Kirim Ucapan",
          },
          style: {
            width: "100%",
            typography: { color: "#f8f5f0", fontFamily: "'Lora', serif" },
          },
          animation: {
            preset: "fade",
            direction: "up",
            timing: { delay: 0.4 },
          },
        },

        {
          id: "rs-close",
          type: "text",
          editable: { label: "Penutup" },
          content: { text: "Om Santih, Santih, Santih, Om", as: "p" },
          style: {
            typography: {
              fontSize: "16px",
              color: "#d4af37",
              textAlign: "center",
              fontFamily: "'Cinzel', serif",
              letterSpacing: "4px",
              textTransform: "uppercase",
            },
            margin: { top: "80px" },
          },
          animation: { preset: "fade", direction: "up" },
        },
      ],
    },
    // 7. Footer
    {
      id: "sec-footer",
      name: "Penutup",
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "100px 24px 80px 24px",
        minHeight: "60vh",
        md: { padding: "120px 64px 100px 64px" },
        lg: { padding: "160px 120px 120px 120px" },
        background: { type: "solid", color: "#0d0805" }, // Even darker than primary
      },
      blocks: [
        {
          id: "ft-1",
          type: "text",
          editable: { label: "Judul Penutup" },
          content: { text: "Terima Kasih", as: "h2" },
          style: {
            typography: {
              fontSize: "32px",
              color: "#d4af37",
              textAlign: "center",
              fontFamily: "'Cinzel', serif",
            },
            margin: { bottom: "24px" },
          },
          animation: { preset: "fade", direction: "up" },
        },
        {
          id: "ft-2",
          type: "text",
          editable: { label: "Pesan Penutup" },
          content: {
            text: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.",
            as: "p",
          },
          style: {
            typography: {
              fontSize: "13px",
              color: "rgba(248,245,240,0.6)",
              textAlign: "center",
              lineHeight: "1.8",
              fontFamily: "'Lora', serif",
            },
            maxWidth: "400px",
            margin: { bottom: "60px" },
          },
          animation: { preset: "fade", timing: { delay: 0.2 } },
        },
        {
          id: "ft-3",
          type: "text",
          content: { text: "Kami yang berbahagia", as: "p" },
          style: {
            typography: {
              fontSize: "11px",
              color: "#d4af37",
              letterSpacing: "4px",
              textAlign: "center",
              textTransform: "uppercase",
              fontFamily: "'Lora', serif",
            },
            margin: { bottom: "24px" },
          },
          animation: { preset: "fade", timing: { delay: 0.4 } },
        },
        {
          id: "ft-4",
          type: "text",
          editable: { label: "Nama Pasangan" },
          content: { text: "Bagus & Ayu", as: "h3" },
          style: {
            typography: {
              fontSize: "32px",
              color: "#f8f5f0",
              textAlign: "center",
              fontFamily: "'Cinzel', serif",
            },
            margin: { bottom: "80px" },
            md: {
              typography: { fontSize: "48px" },
              margin: { bottom: "100px" },
            },
            lg: {
              typography: { fontSize: "64px" },
              margin: { bottom: "120px" },
            },
          },
          animation: { preset: "scale", timing: { delay: 0.6 } },
        },
        {
          id: "ft-5",
          type: "divider",
          content: { variant: "line", thickness: 1, color: "#d4af37" },
          style: { opacity: 0.4, margin: "0 auto 32px auto", width: "60px" },
          animation: { preset: "fade" },
        },
        {
          id: "ft-6",
          type: "text",
          content: { text: "© 2026 MOMENU. All rights reserved.", as: "p" },
          style: {
            typography: {
              fontSize: "11px",
              color: "rgba(248,245,240,0.3)",
              textAlign: "center",
              fontFamily: "'Lora', serif",
            },
          },
          animation: { preset: "fade" },
        },
      ],
    },
  ],
};
