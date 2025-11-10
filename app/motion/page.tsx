import SectionHeader from "@/components/SectionHeader";
import VideoGrid from "@/components/VideoGrid";

const videos = [
  {
    title: "Reel 01",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    title: "Reel 02",
    embedUrl: "https://www.youtube.com/embed/oHg5SJYRHA0",
  },
  {
    title: "Short Film",
    embedUrl: "https://www.youtube.com/embed/9bZkp7q19f0",
  },
  {
    title: "Commercial Spot",
    embedUrl: "https://www.youtube.com/embed/3JZ_D3ELwOQ",
  },
];

export default function MotionPage() {
  return (
    <>
      <SectionHeader
        title="Motion"
        subtitle="Selected motion projects - reels, shorts, and commercial work."
      />
      <VideoGrid videos={videos} />
    </>
  );
}
