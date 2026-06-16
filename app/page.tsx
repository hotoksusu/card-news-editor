"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import type { ChangeEvent, PointerEvent } from "react";
import { toPng } from "html-to-image";

type NewsCard = {
  id: number;
  title: string;
  body: string;
  backgroundImage?: string;
  backgroundImageName?: string;
};

const recommendedBackgrounds = [
  {
    name: "테크",
    image: createRecommendedBackground({
      base: "#0f172a",
      glow: "#22d3ee",
      accent: "#f5c84c",
      path: "M120 700 C260 540 390 590 520 410 S810 270 960 130"
    })
  },
  {
    name: "경제",
    image: createRecommendedBackground({
      base: "#14342b",
      glow: "#f5c84c",
      accent: "#73d2a6",
      path: "M90 760 C260 700 320 490 470 520 S680 300 990 260"
    })
  },
  {
    name: "도시",
    image: createRecommendedBackground({
      base: "#1f2937",
      glow: "#60a5fa",
      accent: "#fb7185",
      path: "M80 650 C250 500 390 610 560 450 S800 280 1010 360"
    })
  },
  {
    name: "환경",
    image: createRecommendedBackground({
      base: "#174a3c",
      glow: "#86efac",
      accent: "#fde68a",
      path: "M100 740 C230 570 420 640 540 470 S790 250 980 170"
    })
  },
  {
    name: "건강",
    image: createRecommendedBackground({
      base: "#312e81",
      glow: "#f9a8d4",
      accent: "#a7f3d0",
      path: "M110 620 C270 420 410 470 540 350 S790 220 980 310"
    })
  },
  {
    name: "교육",
    image: createRecommendedBackground({
      base: "#3b2f20",
      glow: "#fbbf24",
      accent: "#93c5fd",
      path: "M70 710 C220 620 330 420 500 460 S720 330 1000 210"
    })
  }
];

const initialCards: NewsCard[] = [
  {
    id: 1,
    title: "외환: 1,500원은 여전히 방어선",
    body: "달러-원은 종전 재료에도 1,500원을 깨지 못하고 1,511.10원에 마감했습니다. 구조적 달러 수요와 달러-엔 160엔대, 합의 세부 불확실성이 원화 강세를 제한했습니다.",
    backgroundImage: recommendedBackgrounds[0].image,
    backgroundImageName: "테크 추천 이미지"
  },
  {
    id: 2,
    title: "채권: BOJ 인상에 금리 민감도 확대",
    body: "BOJ는 기준금리를 1.00%로 25bp 인상했습니다. 일본 10년물 금리는 6.93bp 오른 2.6487%를 기록했고, 시장은 추가 긴축 가능성과 국채 매입 정책에 주목했습니다.",
    backgroundImage: recommendedBackgrounds[1].image,
    backgroundImageName: "경제 추천 이미지"
  },
  {
    id: 3,
    title: "원자재: 유가는 급락, 금은 강세",
    body: "WTI는 4.87% 급락한 80.75달러, 브렌트유는 83.17달러로 밀렸습니다. 반면 금 선물은 2.51% 오른 4,345.10달러로 뛰며 유가·금리·달러 하락을 반영했습니다.",
    backgroundImage: recommendedBackgrounds[2].image,
    backgroundImageName: "도시 추천 이미지"
  },
  {
    id: 4,
    title: "경제지표: 물가는 유가와 환율의 줄다리기",
    body: "5월 수입물가는 국제유가 하락에 전월 대비 0.3% 내렸습니다. 수출물가는 반도체 가격 강세와 원화 약세 영향으로 0.3% 올랐고, 6월 물가는 유가 안정 속도와 환율이 변수입니다.",
    backgroundImage: recommendedBackgrounds[3].image,
    backgroundImageName: "환경 추천 이미지"
  },
  {
    id: 5,
    title: "주식: 위험선호는 AI·반도체로",
    body: "뉴욕 3대 지수는 동반 강세였습니다. 다우 +0.92%, S&P500 +1.65%, 나스닥 +3.07%. 필라델피아 반도체 지수는 +5.45% 뛰며 AI·반도체 매수세가 시장을 이끌었습니다.",
    backgroundImage: recommendedBackgrounds[4].image,
    backgroundImageName: "건강 추천 이미지"
  }
];

function createRecommendedBackground({
  accent,
  base,
  glow,
  path
}: {
  accent: string;
  base: string;
  glow: string;
  path: string;
}) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080">
      <defs>
        <radialGradient id="g1" cx="28%" cy="20%" r="72%">
          <stop offset="0%" stop-color="${glow}" stop-opacity="0.78"/>
          <stop offset="45%" stop-color="${base}" stop-opacity="0.94"/>
          <stop offset="100%" stop-color="#020617"/>
        </radialGradient>
        <linearGradient id="g2" x1="0%" x2="100%" y1="100%" y2="0%">
          <stop offset="0%" stop-color="#020617" stop-opacity="0.65"/>
          <stop offset="62%" stop-color="${accent}" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="${glow}" stop-opacity="0.35"/>
        </linearGradient>
        <pattern id="grid" width="72" height="72" patternUnits="userSpaceOnUse">
          <path d="M72 0H0V72" fill="none" stroke="#ffffff" stroke-opacity="0.08" stroke-width="2"/>
        </pattern>
      </defs>
      <rect width="1080" height="1080" fill="url(#g1)"/>
      <rect width="1080" height="1080" fill="url(#grid)"/>
      <circle cx="870" cy="220" r="170" fill="${accent}" opacity="0.28"/>
      <circle cx="210" cy="840" r="240" fill="${glow}" opacity="0.18"/>
      <path d="${path}" fill="none" stroke="${accent}" stroke-width="22" stroke-linecap="round" opacity="0.72"/>
      <path d="${path}" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.42"/>
      <g fill="#ffffff" opacity="0.72">
        <circle cx="150" cy="180" r="9"/>
        <circle cx="280" cy="300" r="7"/>
        <circle cx="430" cy="190" r="6"/>
        <circle cx="700" cy="650" r="8"/>
        <circle cx="900" cy="810" r="7"/>
      </g>
      <rect x="0" y="0" width="1080" height="1080" fill="url(#g2)"/>
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function formatCardNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

type CardArtworkProps = {
  card: NewsCard;
  cardNumber: string;
  compact?: boolean;
};

const CardArtwork = forwardRef<HTMLElement, CardArtworkProps>(function CardArtwork({
  card,
  cardNumber,
  compact = false
}, ref) {
  const hasBackgroundImage = Boolean(card.backgroundImage);

  return (
    <article
      ref={ref}
      aria-label={`${cardNumber}번 카드뉴스 미리보기`}
      className="aspect-square w-full overflow-hidden rounded-lg bg-white ring-1 ring-slate-200 [container-type:inline-size]"
    >
      <div className="relative flex h-full flex-col overflow-hidden bg-[#fcfbf7] p-[7.5%]">
        {card.backgroundImage ? (
          <>
            <img
              src={card.backgroundImage}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-slate-950/65" />
          </>
        ) : null}

        <div
          className={`relative z-10 flex items-start justify-between border-b pb-[5.8%] ${
            hasBackgroundImage ? "border-white/25" : "border-slate-900/15"
          }`}
        >
          <div>
            <p
              className={`text-[clamp(0.42rem,2cqw,0.95rem)] font-bold uppercase tracking-[0.18em] ${
                hasBackgroundImage ? "text-white/90" : "text-[#1c6b5a]"
              }`}
            >
              Daily Brief
            </p>
            <p
              className={`mt-2 text-[clamp(0.4rem,1.6cqw,0.85rem)] font-medium ${
                hasBackgroundImage ? "text-white/70" : "text-slate-500"
              }`}
            >
              2026.06.16
            </p>
          </div>
          <div
            className={`h-[7cqw] w-[7cqw] min-w-5 rounded-full border-2 bg-[#f5c84c] ${
              hasBackgroundImage ? "border-white/80" : "border-[#1c6b5a]"
            }`}
          />
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-center py-[7%]">
          <p
            className={`mb-[5%] w-fit rounded-full px-[3.6cqw] py-[1.7cqw] text-[clamp(0.38rem,1.8cqw,0.88rem)] font-bold ${
              hasBackgroundImage ? "bg-white text-slate-950" : "bg-[#1c6b5a] text-white"
            }`}
          >
            NEWS CARD
          </p>

          <h2
            className={`text-balance font-black leading-[1.05] tracking-normal ${
              hasBackgroundImage ? "text-white" : "text-slate-950"
            } ${
              compact
                ? "line-clamp-3 text-[clamp(0.78rem,8.4cqw,1.4rem)]"
                : "text-[clamp(1.35rem,8.8cqw,4.25rem)]"
            }`}
          >
            {card.title || "제목을 입력하세요"}
          </h2>

          <p
            className={`mt-[6%] max-w-[90%] whitespace-pre-line font-medium leading-relaxed ${
              hasBackgroundImage ? "text-white/90" : "text-slate-700"
            } ${
              compact
                ? "line-clamp-4 text-[clamp(0.48rem,2.6cqw,0.72rem)]"
                : "text-[clamp(0.72rem,2.35cqw,1.25rem)]"
            }`}
          >
            {card.body || "본문 내용을 입력하세요"}
          </p>
        </div>

        <div
          className={`relative z-10 flex items-center justify-between border-t pt-[4.5%] text-[clamp(0.36rem,1.6cqw,0.82rem)] font-bold ${
            hasBackgroundImage
              ? "border-white/25 text-white/75"
              : "border-slate-900/15 text-slate-500"
          }`}
        >
          <span>NEWSROOM</span>
          <span>{cardNumber}</span>
        </div>
      </div>
    </article>
  );
});

export default function Home() {
  const [cards, setCards] = useState<NewsCard[]>(initialCards);
  const [selectedCardId, setSelectedCardId] = useState(initialCards[0].id);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState("");
  const cardPreviewRef = useRef<HTMLElement>(null);
  const swipeStartXRef = useRef<number | null>(null);

  const selectedCardIndex = cards.findIndex((card) => card.id === selectedCardId);
  const safeSelectedCardIndex = selectedCardIndex >= 0 ? selectedCardIndex : 0;
  const selectedCard = cards[safeSelectedCardIndex];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      const isTyping =
        target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;

      if (isTyping) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveCard(-1);
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        moveCard(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [cards, selectedCardId]);

  const updateSelectedCard =
    (field: keyof Pick<NewsCard, "title" | "body">) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;

      setCards((currentCards) =>
        currentCards.map((card) =>
          card.id === selectedCard.id ? { ...card, [field]: value } : card
        )
      );
    };

  const updateSelectedCardBackground = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result !== "string") {
        return;
      }

      setCards((currentCards) =>
        currentCards.map((card) =>
          card.id === selectedCard.id
            ? {
                ...card,
                backgroundImage: reader.result as string,
                backgroundImageName: file.name
              }
            : card
        )
      );
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const removeSelectedCardBackground = () => {
    setCards((currentCards) =>
      currentCards.map((card) =>
        card.id === selectedCard.id
          ? {
              ...card,
              backgroundImage: undefined,
              backgroundImageName: undefined
            }
          : card
      )
    );
  };

  const applyRecommendedBackground = (background: (typeof recommendedBackgrounds)[number]) => {
    setCards((currentCards) =>
      currentCards.map((card) =>
        card.id === selectedCard.id
          ? {
              ...card,
              backgroundImage: background.image,
              backgroundImageName: `${background.name} 추천 이미지`
            }
          : card
      )
    );
  };

  const addCard = () => {
    const nextCardNumber = cards.length + 1;
    const nextCardId = Math.max(...cards.map((card) => card.id)) + 1;
    const nextCard: NewsCard = {
      id: nextCardId,
      title: `새 카드 ${nextCardNumber}`,
      body: "이 카드에 들어갈 본문을 입력하세요."
    };

    setCards((currentCards) => [...currentCards, nextCard]);
    setSelectedCardId(nextCard.id);
  };

  const moveCard = (offset: number) => {
    const currentIndex = cards.findIndex((card) => card.id === selectedCardId);
    const nextIndex = (currentIndex + offset + cards.length) % cards.length;
    setSelectedCardId(cards[nextIndex].id);
  };

  const handlePreviewPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    swipeStartXRef.current = event.clientX;
  };

  const handlePreviewPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (swipeStartXRef.current === null) {
      return;
    }

    const distance = event.clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;

    if (Math.abs(distance) < 48) {
      return;
    }

    moveCard(distance > 0 ? -1 : 1);
  };

  const downloadSelectedCard = async () => {
    if (!cardPreviewRef.current || isDownloading) {
      return;
    }

    setIsDownloading(true);
    setDownloadError("");

    try {
      if ("fonts" in document) {
        await document.fonts.ready;
      }

      const dataUrl = await toPng(cardPreviewRef.current, {
        backgroundColor: "#fcfbf7",
        cacheBust: true,
        canvasHeight: 1080,
        canvasWidth: 1080,
        pixelRatio: 1
      });

      const link = document.createElement("a");
      link.download = `card-news-${formatCardNumber(safeSelectedCardIndex)}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error(error);
      setDownloadError("PNG 저장에 실패했습니다. 다시 시도해 주세요.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f4f6f8] text-slate-950">
      <div className="mx-auto grid min-h-screen w-full max-w-7xl gap-8 px-5 py-6 lg:grid-cols-[380px_minmax(0,1fr)] lg:px-8">
        <section className="flex flex-col justify-center">
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-7 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#1c6b5a]">Card News Editor</p>
                <h1 className="mt-2 text-2xl font-bold tracking-normal text-slate-950">
                  카드뉴스 생성기
                </h1>
                <p className="mt-2 text-sm font-medium text-slate-500">
                  현재 {formatCardNumber(safeSelectedCardIndex)}번 카드 편집 중
                </p>
              </div>

              <button
                type="button"
                onClick={addCard}
                className="shrink-0 rounded-md bg-[#1c6b5a] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#155345] focus:outline-none focus:ring-4 focus:ring-[#1c6b5a]/20"
              >
                카드 추가
              </button>
            </div>

            <div className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">제목</span>
                <input
                  value={selectedCard.title}
                  onChange={updateSelectedCard("title")}
                  className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-base outline-none transition focus:border-[#1c6b5a] focus:ring-4 focus:ring-[#1c6b5a]/10"
                  placeholder="카드뉴스 제목을 입력하세요"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">본문</span>
                <textarea
                  value={selectedCard.body}
                  onChange={updateSelectedCard("body")}
                  rows={10}
                  className="w-full resize-none rounded-md border border-slate-300 bg-white px-4 py-3 text-base leading-7 outline-none transition focus:border-[#1c6b5a] focus:ring-4 focus:ring-[#1c6b5a]/10"
                  placeholder="본문 내용을 입력하세요"
                />
              </label>

              <div>
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  배경 이미지
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="cursor-pointer rounded-md border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-[#1c6b5a] hover:text-[#1c6b5a] focus-within:ring-4 focus-within:ring-[#1c6b5a]/10">
                    이미지 업로드
                    <input
                      type="file"
                      accept="image/*"
                      onChange={updateSelectedCardBackground}
                      className="sr-only"
                    />
                  </label>

                  {selectedCard.backgroundImage ? (
                    <button
                      type="button"
                      onClick={removeSelectedCardBackground}
                      className="rounded-md border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-600 transition hover:border-red-300 hover:text-red-600 focus:outline-none focus:ring-4 focus:ring-red-100"
                    >
                      배경 제거
                    </button>
                  ) : null}
                </div>

                {selectedCard.backgroundImageName ? (
                  <p className="mt-2 truncate text-sm font-medium text-slate-500">
                    {selectedCard.backgroundImageName}
                  </p>
                ) : null}

                <div className="mt-4">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    추천 이미지
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {recommendedBackgrounds.map((background) => (
                      <button
                        key={background.name}
                        type="button"
                        onClick={() => applyRecommendedBackground(background)}
                        className="overflow-hidden rounded-md border border-slate-200 bg-white text-left transition hover:border-[#1c6b5a] focus:outline-none focus:ring-4 focus:ring-[#1c6b5a]/10"
                      >
                        <span className="block aspect-square overflow-hidden">
                          <img
                            src={background.image}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </span>
                        <span className="block px-2 py-2 text-xs font-bold text-slate-700">
                          {background.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col justify-center gap-5 py-4">
          <div className="mx-auto w-full max-w-[640px]">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-sm font-medium text-slate-600">
              <div className="flex items-center gap-3">
                <span>미리보기</span>
                <span>1080 x 1080</span>
              </div>

              <button
                type="button"
                onClick={downloadSelectedCard}
                disabled={isDownloading}
                className="rounded-md border border-[#1c6b5a] bg-white px-4 py-2 text-sm font-bold text-[#1c6b5a] transition hover:bg-[#e8f3ef] focus:outline-none focus:ring-4 focus:ring-[#1c6b5a]/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isDownloading ? "저장 중..." : "PNG 다운로드"}
              </button>
            </div>

            {downloadError ? (
              <p className="mb-3 text-sm font-semibold text-red-600">{downloadError}</p>
            ) : null}

            <div
              className="relative select-none rounded-lg shadow-[0_24px_70px_rgba(15,23,42,0.16)]"
              onPointerDown={handlePreviewPointerDown}
              onPointerUp={handlePreviewPointerUp}
            >
              <div key={selectedCard.id} className="card-slide-enter">
                <CardArtwork
                  ref={cardPreviewRef}
                  card={selectedCard}
                  cardNumber={formatCardNumber(safeSelectedCardIndex)}
                />
              </div>

              <button
                type="button"
                onClick={() => moveCard(-1)}
                aria-label="이전 카드"
                className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-2xl font-bold text-slate-900 shadow-lg transition hover:bg-white focus:outline-none focus:ring-4 focus:ring-white/50 sm:-left-5"
              >
                ‹
              </button>

              <button
                type="button"
                onClick={() => moveCard(1)}
                aria-label="다음 카드"
                className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-2xl font-bold text-slate-900 shadow-lg transition hover:bg-white focus:outline-none focus:ring-4 focus:ring-white/50 sm:-right-5"
              >
                ›
              </button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2">
              {cards.map((card, index) => {
                const isSelected = card.id === selectedCard.id;

                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setSelectedCardId(card.id)}
                    aria-label={`${formatCardNumber(index)}번 카드로 이동`}
                    aria-current={isSelected ? "true" : undefined}
                    className={`h-2.5 rounded-full transition ${
                      isSelected ? "w-7 bg-[#1c6b5a]" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="mx-auto w-full max-w-[760px]">
            <div className="mb-3 flex items-center justify-between text-sm font-medium text-slate-600">
              <span>카드 목록</span>
              <span>총 {cards.length}장</span>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-2">
              {cards.map((card, index) => {
                const isSelected = card.id === selectedCard.id;

                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setSelectedCardId(card.id)}
                    aria-pressed={isSelected}
                    className={`w-28 shrink-0 rounded-lg border bg-white p-1.5 text-left transition focus:outline-none focus:ring-4 focus:ring-[#1c6b5a]/20 sm:w-32 ${
                      isSelected
                        ? "border-[#1c6b5a] shadow-md ring-2 ring-[#1c6b5a]"
                        : "border-slate-200 hover:border-slate-400"
                    }`}
                  >
                    <CardArtwork
                      card={card}
                      cardNumber={formatCardNumber(index)}
                      compact
                    />
                    <span className="mt-2 block truncate px-1 text-xs font-bold text-slate-700">
                      {formatCardNumber(index)}. {card.title || "제목 없음"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
