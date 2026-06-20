export function ImagePlaceholder({ width, height }: { width?: number; height?: number }) {
  return (
    <div className="flex items-center justify-center bg-neutral-200 text-neutral-400" style={{ width: width || "100%", height: height || 200, borderRadius: "inherit" }}>
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
      </svg>
    </div>
  );
}

export function VideoPlaceholder({ width, height }: { width?: number; height?: number }) {
  return (
    <div className="flex items-center justify-center bg-neutral-200 text-neutral-400" style={{ width: width || "100%", height: height || 200, borderRadius: "inherit" }}>
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    </div>
  );
}
