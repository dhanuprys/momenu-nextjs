"use client";

import { useState, useEffect } from "react";
import type { Block } from "@/lib/types";
import { Plus, Trash2 } from "lucide-react";

interface Props {
  block: Block;
  onUpdate: (contentOverrides: any) => void;
  onClose: () => void;
}

export default function UserContentEditor({ block, onUpdate, onClose }: Props) {
  // Local state for basic inputs
  const [localText, setLocalText] = useState("");
  const [localSrc, setLocalSrc] = useState("");
  const [localDate, setLocalDate] = useState("");
  
  // Local state for map
  const [localEmbedUrl, setLocalEmbedUrl] = useState("");

  // Local state for bank account
  const [bankData, setBankData] = useState({ bankName: "", accountName: "", accountNumber: "", qrCodeUrl: "" });

  const [galleryImages, setGalleryImages] = useState<any[]>([]);
  const [newImageUrl, setNewImageUrl] = useState("");

  // Local state for timeline
  const [timelineEvents, setTimelineEvents] = useState<any[]>([]);

  useEffect(() => {
    if (block.type === "text") {
      setLocalText(block.content.text || "");
    } else if (block.type === "button") {
      setLocalText(block.content.label || "");
    } else if (block.type === "image" || block.type === "video") {
      setLocalSrc(block.content.src || "");
    } else if (block.type === "countdown") {
      try {
        const d = new Date(block.content.targetDate || Date.now());
        const tzOffset = d.getTimezoneOffset() * 60000;
        const localISOTime = new Date(d.getTime() - tzOffset).toISOString().slice(0, 16);
        setLocalDate(localISOTime);
      } catch (e) {
        setLocalDate("");
      }
    } else if (block.type === "map") {
      setLocalEmbedUrl(block.content.embedUrl || "");
    } else if (block.type === "bank-account") {
      setBankData({
        bankName: block.content.bankName || "",
        accountName: block.content.accountName || "",
        accountNumber: block.content.accountNumber || "",
        qrCodeUrl: block.content.qrCodeUrl || "",
      });
    } else if (block.type === "gallery") {
      setGalleryImages(block.content.images || []);
    } else if (block.type === "timeline") {
      setTimelineEvents(block.content.events || []);
    }
  }, [block]);

  const handleCommitText = () => onUpdate({ text: localText });
  const handleCommitButtonLabel = () => onUpdate({ label: localText });
  const handleCommitSrc = () => onUpdate({ src: localSrc });
  const handleCommitDate = () => { if (localDate) onUpdate({ targetDate: new Date(localDate).toISOString() }); };
  const handleCommitMap = () => onUpdate({ embedUrl: localEmbedUrl });
  const handleCommitBank = () => onUpdate({ ...bankData });
  const handleCommitGallery = (newImages: any[]) => {
    setGalleryImages(newImages);
    onUpdate({ images: newImages });
  };

  const handleAddGalleryImage = () => {
    if (!newImageUrl) return;
    const newImages = [...galleryImages, { id: `img-${Date.now()}`, url: newImageUrl, alt: "Gallery Image" }];
    setNewImageUrl("");
    handleCommitGallery(newImages);
  };

  const handleRemoveGalleryImage = (idToRemove: string) => {
    const newImages = galleryImages.filter(img => img.id !== idToRemove);
    handleCommitGallery(newImages);
  };

  const handleCommitTimeline = (newEvents: any[]) => {
    setTimelineEvents(newEvents);
    onUpdate({ events: newEvents });
  };

  const handleAddTimelineEvent = () => {
    const newEvent = {
      id: `ev-${Date.now()}`,
      title: "Acara Baru",
      date: "Tanggal Acara",
      time: "Waktu Acara",
      location: "Lokasi Acara"
    };
    handleCommitTimeline([...timelineEvents, newEvent]);
  };

  const handleRemoveTimelineEvent = (idToRemove: string) => {
    const newEvents = timelineEvents.filter(ev => ev.id !== idToRemove);
    handleCommitTimeline(newEvents);
  };

  const handleUpdateTimelineEvent = (id: string, field: string, value: string) => {
    const newEvents = timelineEvents.map(ev => ev.id === id ? { ...ev, [field]: value } : ev);
    handleCommitTimeline(newEvents);
  };

  return (
    <div className="flex flex-col gap-4 py-4 px-1 w-full max-w-sm mx-auto">
      {block.type === "text" && (
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-neutral-700">Ubah Teks</label>
          <textarea
            className="w-full p-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none min-h-[120px]"
            value={localText}
            onChange={(e) => setLocalText(e.target.value)}
            onBlur={handleCommitText}
            placeholder="Ketik teks di sini..."
          />
        </div>
      )}

      {block.type === "button" && (
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-neutral-700">Ubah Label Tombol</label>
          <input
            type="text"
            className="w-full p-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            value={localText}
            onChange={(e) => setLocalText(e.target.value)}
            onBlur={handleCommitButtonLabel}
            placeholder="Teks tombol..."
          />
        </div>
      )}

      {(block.type === "image" || block.type === "video") && (
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-neutral-700">Ubah {block.type === "image" ? "Gambar" : "Video"}</label>
          <p className="text-xs text-neutral-500">Masukkan URL {block.type === "image" ? "gambar" : "video"}.</p>
          <input
            type="url"
            className="w-full p-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            value={localSrc}
            onChange={(e) => setLocalSrc(e.target.value)}
            onBlur={handleCommitSrc}
            placeholder={`https://contoh.com/${block.type === "image" ? "gambar.jpg" : "video.mp4"}`}
          />
          {localSrc && block.type === "image" && (
             <div className="mt-2 w-24 h-24 rounded-lg overflow-hidden border border-neutral-200">
               <img src={localSrc} alt="Preview" className="w-full h-full object-cover" />
             </div>
          )}
        </div>
      )}

      {block.type === "countdown" && (
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-neutral-700">Pilih Tanggal & Waktu</label>
          <input
            type="datetime-local"
            className="w-full p-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            value={localDate}
            onChange={(e) => setLocalDate(e.target.value)}
            onBlur={handleCommitDate}
          />
        </div>
      )}

      {block.type === "map" && (
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-neutral-700">URL Peta (Google Maps Embed)</label>
          <textarea
            className="w-full p-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm min-h-[100px]"
            value={localEmbedUrl}
            onChange={(e) => setLocalEmbedUrl(e.target.value)}
            onBlur={handleCommitMap}
            placeholder="https://www.google.com/maps/embed?pb=..."
          />
        </div>
      )}

      {block.type === "bank-account" && (
        <div className="flex flex-col gap-3">
          <label className="text-sm font-semibold text-neutral-700">Informasi Rekening Bank</label>
          <input
            type="text"
            placeholder="Nama Bank (Cth: BCA, Mandiri)"
            className="w-full p-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            value={bankData.bankName}
            onChange={(e) => setBankData({ ...bankData, bankName: e.target.value })}
            onBlur={handleCommitBank}
          />
          <input
            type="text"
            placeholder="Nomor Rekening"
            className="w-full p-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            value={bankData.accountNumber}
            onChange={(e) => setBankData({ ...bankData, accountNumber: e.target.value })}
            onBlur={handleCommitBank}
          />
          <input
            type="text"
            placeholder="Atas Nama"
            className="w-full p-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            value={bankData.accountName}
            onChange={(e) => setBankData({ ...bankData, accountName: e.target.value })}
            onBlur={handleCommitBank}
          />
          <input
            type="url"
            placeholder="URL QR Code (Opsional)"
            className="w-full p-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            value={bankData.qrCodeUrl}
            onChange={(e) => setBankData({ ...bankData, qrCodeUrl: e.target.value })}
            onBlur={handleCommitBank}
          />
          {bankData.qrCodeUrl && (
             <div className="mt-1 w-24 h-24 rounded-lg overflow-hidden border border-neutral-200">
               <img src={bankData.qrCodeUrl} alt="Preview QR" className="w-full h-full object-cover" />
             </div>
          )}
        </div>
      )}

      {block.type === "gallery" && (
        <div className="flex flex-col gap-4">
          <label className="text-sm font-semibold text-neutral-700">Kelola Foto Galeri</label>
          
          <div className="flex flex-col gap-2 max-h-64 overflow-y-auto pr-2 border rounded-lg p-2 bg-neutral-50">
            {galleryImages.map((img) => (
              <div key={img.id} className="flex items-center justify-between p-2 bg-white rounded-md shadow-sm border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded overflow-hidden bg-neutral-100 shrink-0">
                    <img src={img.url} alt="thumbnail" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-[10px] text-neutral-500 truncate w-32">{img.url}</div>
                </div>
                <button onClick={() => handleRemoveGalleryImage(img.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-md transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
            {galleryImages.length === 0 && <div className="text-xs text-neutral-400 text-center py-4">Belum ada foto</div>}
          </div>

          <div className="flex gap-2">
            <input
              type="url"
              className="flex-1 p-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              placeholder="Masukkan URL foto baru..."
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleAddGalleryImage(); }}
            />
            <button onClick={handleAddGalleryImage} className="p-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors">
              <Plus size={20} />
            </button>
          </div>
        </div>
      )}

      {block.type === "timeline" && (
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <label className="text-sm font-semibold text-neutral-700">Jadwal Acara</label>
            <button onClick={handleAddTimelineEvent} className="text-xs text-blue-600 font-semibold hover:text-blue-700">
              + Tambah Acara
            </button>
          </div>
          
          <div className="flex flex-col gap-3 max-h-[400px] overflow-y-auto pr-1">
            {timelineEvents.map((ev, index) => (
              <div key={ev.id} className="p-3 bg-neutral-50 rounded-xl border flex flex-col gap-2 relative">
                <button 
                  onClick={() => handleRemoveTimelineEvent(ev.id)}
                  className="absolute top-3 right-3 text-red-500 hover:text-red-700 p-1"
                >
                  <Trash2 size={14} />
                </button>
                <div className="font-semibold text-xs text-neutral-500 uppercase tracking-wider mb-1">Acara {index + 1}</div>
                <input
                  type="text"
                  placeholder="Nama Acara (Cth: Resepsi)"
                  className="w-full p-2 border border-neutral-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm font-semibold"
                  value={ev.title}
                  onChange={(e) => handleUpdateTimelineEvent(ev.id, "title", e.target.value)}
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Tanggal"
                    className="w-full p-2 border border-neutral-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs"
                    value={ev.date}
                    onChange={(e) => handleUpdateTimelineEvent(ev.id, "date", e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Waktu"
                    className="w-full p-2 border border-neutral-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs"
                    value={ev.time}
                    onChange={(e) => handleUpdateTimelineEvent(ev.id, "time", e.target.value)}
                  />
                </div>
                <textarea
                  placeholder="Lokasi Acara"
                  className="w-full p-2 border border-neutral-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs min-h-[60px]"
                  value={(ev.location || "").replace(/<br\s*\/?>/g, "\n")}
                  onChange={(e) => handleUpdateTimelineEvent(ev.id, "location", e.target.value.replace(/\n/g, "<br/>"))}
                />
              </div>
            ))}
            {timelineEvents.length === 0 && <div className="text-xs text-neutral-400 text-center py-4">Belum ada acara</div>}
          </div>
        </div>
      )}

      <button 
        onClick={onClose}
        className="mt-4 w-full py-2.5 bg-neutral-900 text-white rounded-lg text-sm font-bold shadow-sm hover:bg-black transition-colors"
      >
        Tutup
      </button>
    </div>
  );
}
