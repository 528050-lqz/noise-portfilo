import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import DetailLeftSection from "../components/DetailLeftSection.jsx";
import DetailRightSection from "../components/DetailRightSection.jsx";
import DetailCard from "../components/DetailCard.jsx";
import Lightbox from "../components/Lightbox.jsx";
import TransitionJapanese from "../components/TransitionJapanese.jsx";
import TransitionPet from "../components/TransitionPet.jsx";
import { getDetailPageData } from "../data/detailPageData.js";

// Color config per page
const PAGE_COLORS = [
  // Page 0 — To Be Mindful: warm peony pink
  {
    color1: [245, 196, 128],
    color2: [208, 114, 137],
    backgroundColor: "#f5e0e8",
    accent: "#f0cad7",
  },
  // Page 1 — Follow Your Heart: warm golden yellow
  {
    color1: [255, 182, 193],
    color2: [255, 218, 185],
    backgroundColor: "#fef9ec",
    accent: "#fef0c8",
  },
  // Page 2 — Fall For: warm filmic grey
  {
    color1: [24, 93, 87],
    color2: [176, 196, 222],
    backgroundColor: "#f0ece8",
    accent: "#e8e0d6",
  },
];

export default function DetailPage() {
  const { pageId } = useParams();
  const [scrollPercentage, setScrollPercentage] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState(null);
  const [backTrans, setBackTrans] = useState(false);
  const scrollContainerRef = useRef(null);
  const navigate = useNavigate();

  const pageData = getDetailPageData(pageId || "page01");

  // Derive pageIndex and colors from pageId
  const pageIndex =
    {
      page01: 1,
      page02: 0,
      page03: 2,
    }[pageId] || 0;

  const currentColors = PAGE_COLORS[pageIndex];

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      const scrollTop = scrollContainer.scrollTop;
      const scrollHeight =
        scrollContainer.scrollHeight - scrollContainer.clientHeight;

      if (scrollHeight > 0) {
        const percentage = Math.round((scrollTop / scrollHeight) * 100);
        setScrollPercentage(percentage);
      }
    };

    scrollContainer.addEventListener("scroll", handleScroll);
    return () => scrollContainer.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div
        className="w-full min-h-screen relative flex flex-col justify-between p-4 md:px-10 md:pt-16 md:pb-4 select-none overflow-hidden"
        style={{
          fontFamily: '"Inter", sans-serif',
          color: "#1c1917",
          background: `linear-gradient(170deg, ${currentColors.accent} 0%, ${currentColors.backgroundColor} 50%, #faf8f5 100%)`,
        }}
      >
        {/* Subtle dot pattern overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.6) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        />

        <Navbar />

        <main className="w-full flex-1 flex flex-col md:flex-row justify-between items-stretch my-6 relative min-h-[70vh]">
          <DetailLeftSection
            title={pageData.title}
            description={pageData.description}
            scrollPercentage={scrollPercentage}
            pageIndex={pageIndex}
            onBack={() => setBackTrans(true)}
          />

          <div
            ref={scrollContainerRef}
            className="w-full md:w-[68%] h-[65vh] md:h-[82vh] overflow-y-scroll py-2 my-auto z-10 px-1"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            <style>{`
              div::-webkit-scrollbar { display: none; }
            `}</style>

            {/* Scattered small-card layout — loose flex-wrap, irregular spacing */}
            <div className="flex flex-wrap justify-center items-start py-2">
              {pageData.cards.map((card, index) => (
                <DetailCard
                  key={index}
                  card={card}
                  index={index}
                  onOpen={(src) => setLightboxSrc(src)}
                />
              ))}
            </div>
          </div>

          {/* Lightbox */}
          <Lightbox
            src={lightboxSrc}
            alt="Enlarged view"
            onClose={() => setLightboxSrc(null)}
          />

          {/* Back transitions */}
          {backTrans && pageIndex === 1 && (
            <TransitionJapanese onComplete={() => navigate(`/?page=${pageIndex}`)} />
          )}
          {backTrans && pageIndex === 2 && (
            <TransitionPet onComplete={() => navigate(`/?page=${pageIndex}`)} />
          )}
          {backTrans && pageIndex === 0 && (
            <TransitionJapanese onComplete={() => navigate(`/?page=${pageIndex}`)} />
          )}

          <DetailRightSection
            projectNumber={pageData.projectNumber}
            totalProjects={pageData.totalProjects}
          />
        </main>
      </div>
    </>
  );
}
