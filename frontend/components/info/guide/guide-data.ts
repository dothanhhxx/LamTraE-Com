export type GuideVideo = {
  id: string;
  step: string;
  title: string;
  duration: string;
  summary: string;
  poster: string;
  /**
   * Điền link YouTube embed (vd: "https://www.youtube.com/embed/VIDEO_ID")
   * hoặc đường dẫn file MP4 (vd: "/assets/videos/huong-dan-pha-tra.mp4").
   * Khi để trống, trang hiển thị trình mô phỏng từng bước trực quan kèm nút mở video trên Fanpage/TikTok.
   */
  embedUrl?: string;
  highlights: { title: string; detail: string }[];
};

export const GUIDE_VIDEOS: GuideVideo[] = [
  {
    id: "pha-tra",
    step: "Video 01",
    title: "Cách pha ấm trà Thái Nguyên xanh nước, ngọt hậu",
    duration: "01:45",
    summary:
      "Bí quyết nằm ở nhiệt độ nước 80 – 85°C và thời gian hãm 20 – 30 giây. Không dùng nước sôi già 100°C để tránh làm cháy búp trà non.",
    poster: "/assets/journey/thuong-tra.webp",
    embedUrl: "",
    highlights: [
      { title: "Bước 1 — Tráng ấm chén", detail: "Rót nước sôi tráng đều ấm và chén để làm nóng dụng cụ pha." },
      { title: "Bước 2 — Đánh thức búp trà", detail: "Cho 5g trà vào ấm 150ml, rót nước 80–85°C ngập trà rồi chắt bỏ ngay trong 3 giây." },
      { title: "Bước 3 — Hãm trà 20–30 giây", detail: "Rót 150ml nước 80–85°C, đậy nắp chờ đúng 20–30 giây tùy dòng trà." },
      { title: "Bước 4 — Rót hết ra chén", detail: "Rót cạn nước trong ấm ra tống/chén, mở hé nắp ấm để búp trà không bị nồng cho tuần nước sau." },
    ],
  },
  {
    id: "bao-quan",
    step: "Video 02",
    title: "Bí quyết giữ hương cốm non suốt 12 tháng",
    duration: "01:15",
    summary:
      "Trà sao khô rất nhạy với độ ẩm và mùi lạ. Chỉ cần 3 thao tác nhỏ sau mỗi lần pha để giữ trọn hương cốm như lúc mới mở túi.",
    poster: "/assets/journey/rot-tra.webp",
    embedUrl: "",
    highlights: [
      { title: "Ép kín khí túi zip", detail: "Vuốt nhẹ từ dưới lên để đẩy hết không khí ra ngoài trước khi bấm khóa zip." },
      { title: "Tránh ánh nắng và nhiệt độ cao", detail: "Đặt túi trà hoặc hũ gốm ở nơi khô mát, cách xa bếp nấu và cửa sổ nắng gắt." },
      { title: "Dùng muỗng khô sạch", detail: "Không dùng tay ướt hoặc muỗng ẩm xúc trà; với trà sen nên thưởng thức trong 6 tháng đầu." },
    ],
  },
  {
    id: "hanh-trinh",
    step: "Video 03",
    title: "Hành trình búp chè Tân Cương từ sương sớm",
    duration: "02:10",
    summary:
      "Theo chân nghệ nhân Lam Trà từ đồi chè Tân Cương lúc bình minh qua chảo gang sao tay truyền thống đến hộp trà trên tay bạn.",
    poster: "/assets/journey/che-bien.webp",
    embedUrl: "",
    highlights: [
      { title: "Thu hái lúc sương tan", detail: "Chọn hái từng búp 1 tôm 1 lá hoặc búp đinh non khi trời vừa hửng nắng." },
      { title: "Sao tay chảo gang", detail: "Canh lửa thủ công nhiều lượt để đánh thức hương cốm non tự nhiên, không hương liệu." },
      { title: "Đóng gói chuẩn vị", detail: "Gói kín ngay sau khi lên hương để trao tận tay người thưởng trà." },
    ],
  },
];

export const CARE_PILLARS = [
  {
    icon: "shield-check",
    title: "100% búp chè Tân Cương sao tay",
    text: "Không hương liệu, không phẩm màu, không chất bảo quản. Hương cốm non tự nhiên từ chảo gang truyền thống.",
  },
  {
    icon: "package",
    title: "Cách bảo quản giữ hương lâu",
    text: "Ép hết không khí trong túi zip sau khi mở, để nơi khô mát, tránh ánh nắng và tránh đặt cạnh cà phê, gia vị.",
  },
  {
    icon: "rotate-ccw",
    title: "Bảo hành và đổi trả trong 7 ngày",
    text: "Đổi gói mới miễn phí nếu trà bị ẩm, hở túi khi vận chuyển hoặc không đúng vị đã đặt. Chỉ cần nhắn Zalo Lam Trà.",
  },
] as const;

export const GUIDE_NAV_LINKS = [
  { href: "#video-lam-tra", icon: "video", label: "Văn hoá vùng chè" },
  { href: "#ket-noi-nhanh", icon: "facebook", label: "Kênh chính thức" },
  { href: "#an-tam-thuong-tra", icon: "shield-check", label: "An tâm thưởng trà" },
  { href: "/san-pham", icon: "store", label: "Cửa hàng trà" },
  { href: "/tra-cuu-don", icon: "receipt", label: "Kiểm tra đơn hàng" },
] as const;

export function parseSeconds(timeStr?: string): number {
  if (!timeStr) return 25;
  const nums = timeStr.match(/\d+/g);
  if (!nums || nums.length === 0) return 25;
  const raw =
    nums.length >= 2
      ? Math.round((Number(nums[0]) + Number(nums[1])) / 2)
      : Number(nums[0]) || 25;
  if (/phút/i.test(timeStr)) {
    return raw * 60;
  }
  return raw;
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  if (safe >= 60) {
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${mins}:${String(secs).padStart(2, "0")}`;
  }
  return `${safe}s`;
}
