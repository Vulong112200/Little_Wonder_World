// Path trong khung 24 x 24. Thêm hình khi có màn hình cần.
const ICONS = {
  play: "M7 4v16l13-8z",
  pause: "M6 4h4v16H6zM14 4h4v16h-4z",
  replay: "M3 9v6h4l5 5V4L7 9zM15 8.5a4.5 4.5 0 0 1 0 7v-2.200a2.500 2.500 0 0 0 0-2.600zM15 4.500a8.500 8.500 0 0 1 0 15v-2.200a6.500 6.500 0 0 0 0-10.600z",
  again: "M12 5V1L6 6.500 12 12V8a5 5 0 1 1-5 5H4a8 8 0 1 0 8-8z",
  library: "M11 6C8.500 4.200 5.500 4 3 4.600v13.800c2.500-.6 5.500-.4 8 1.400zM13 6c2.500-1.800 5.500-2 8-1.400v13.800c-2.500-.6-5.500-.4-8 1.400z",
  back: "M11 5v5h9v4h-9v5l-8-7z",
  done: "M9 16.200 4.800 12l-2 2L9 20.200 21.200 8l-2-2z",
  home: "M12 3 2 12h3v8h5v-6h4v6h5v-8h3z",
  moon: "M20 14.500A8.500 8.500 0 1 1 9.500 4 7 7 0 0 0 20 14.500z",
};

export type IconName = keyof typeof ICONS;

export const Icon = ({ name }: { name: IconName }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={ICONS[name]} />
  </svg>
);
