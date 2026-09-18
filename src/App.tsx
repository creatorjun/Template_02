import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";

type IconName =
  | "arrow"
  | "diagonal"
  | "close"
  | "menu"
  | "plus"
  | "leaf"
  | "train"
  | "sun"
  | "expand"
  | "check"
  | "pin";
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: (
      <>
        <path d="M4 12h15m-6-6 6 6-6 6" />
      </>
    ),
    diagonal: (
      <>
        <path d="M6 18 18 6M6 6h12v12" />
      </>
    ),
    close: <path d="m6 6 12 12M6 18 18 6" />,
    menu: <path d="M4 8h16M4 16h16" />,
    plus: <path d="M4 12h16M12 4v16" />,
    leaf: (
      <>
        <path d="M19 4C9 2 3 7 5 14s13 7 14-10ZM5 20l9-11" />
      </>
    ),
    train: (
      <>
        <rect x="5" y="3" width="14" height="15" rx="4" />
        <path d="M5 11h14M12 3v8M8 18l-2 3m10-3 2 3M8 14h1m6 0h1" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </>
    ),
    expand: <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />,
    check: <path d="m5 12 4 4L19 6" />,
    pin: (
      <>
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a
      href="#home"
      className={`brand ${footer ? "brand-footer" : ""}`}
      aria-label="온유 성수 홈"
    >
      <svg
        className="brand-symbol"
        width="32"
        height="39"
        viewBox="0 0 32 39"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3 37V15a13 13 0 0 1 26 0v22M9 37V15a7 7 0 0 1 14 0v22M0 37h32"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
      <span>
        <strong>ONYU</strong>
        <small>SEONGSU</small>
      </span>
    </a>
  );
}

const units = [
  {
    id: "29A",
    area: "29.84",
    supply: "45.32",
    rooms: "원룸 · 욕실 1",
    title: "오롯이 나에게 집중하는 공간",
    description:
      "잘 정돈된 하루를 위한 컴팩트한 설계. 침실과 거실의 자연스러운 연결, 필요한 곳마다 더한 수납으로 나만의 일상을 완성합니다.",
    image: "plan-29a.webp",
    tag: "COMPACT STUDIO",
    features: ["효율적인 원룸 구성", "빌트인 수납 계획", "아늑한 리빙 존"],
  },
  {
    id: "39B",
    area: "39.76",
    supply: "60.48",
    rooms: "침실 1 · 욕실 1",
    title: "쉼과 일상의 균형을 담은 공간",
    description:
      "함께하는 시간과 혼자만의 휴식을 모두 소중하게. 독립된 침실과 여유로운 거실, 다이닝 공간이 일상에 편안한 리듬을 더합니다.",
    image: "plan-39b.webp",
    tag: "BALANCED ONE BEDROOM",
    features: ["독립형 침실", "리빙 & 다이닝 공간", "실용적인 동선 계획"],
  },
  {
    id: "49C",
    area: "49.92",
    supply: "75.86",
    rooms: "침실 2 · 욕실 1",
    title: "취향만큼 넓어지는 일상의 가능성",
    description:
      "취향을 채우는 서재로, 다정한 게스트룸으로. 두 개의 독립된 방과 넉넉한 공용 공간이 변화하는 라이프스타일을 유연하게 담아냅니다.",
    image: "plan-49c.webp",
    tag: "FLEXIBLE TWO BEDROOM",
    features: ["두 개의 독립된 방", "멀티룸 활용", "여유로운 공용 공간"],
  },
];
const navigation = [
  { id: "story", label: "브랜드 스토리" },
  { id: "location", label: "입지 환경" },
  { id: "residences", label: "공간 안내" },
  { id: "gallery", label: "갤러리" },
];
const gallery = [
  {
    image: "interior.webp",
    title: "A quieter kind of luxury.",
    caption: "따뜻한 소재와 자연의 빛이 머무는 리빙 공간",
    label: "LIVING & DINING",
  },
  {
    image: "exterior.webp",
    title: "Rooted in the city. Open to nature.",
    caption: "도시의 풍경 속, 새로운 일상의 시작",
    label: "ARCHITECTURE",
  },
];

function Dialog({
  title,
  children,
  onClose,
  wide = false,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    const scroll = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = scroll;
      previous?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={`dialog ${wide ? "dialog-wide" : ""}`}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="dialog-title"
    >
      <div className="dialog-inner">
        <div className="dialog-heading">
          <h2 id="dialog-title">{title}</h2>
          <button className="icon-button" onClick={onClose} aria-label="닫기">
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

function LocationMap() {
  return (
    <div className="location-map">
      <div className="map-topline">
        <span>SEONGSU, SEOUL</span>
        <span>CONCEPT MAP</span>
      </div>
      <svg
        viewBox="0 0 640 460"
        role="img"
        aria-labelledby="map-title map-description"
      >
        <title id="map-title">
          성수의 라이프스타일을 표현한 가상 입지 개념도
        </title>
        <desc id="map-description">
          서울숲, 성수의 문화 거리와 한강 주변의 분위기를 표현했습니다. 실제
          부지 위치나 거리와 일치하지 않습니다.
        </desc>
        <defs>
          <pattern
            id="blocks"
            width="86"
            height="65"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-14)"
          >
            <rect width="72" height="50" rx="4" fill="#e4e5dd" />
          </pattern>
        </defs>
        <rect width="640" height="460" fill="#f0f0e8" />
        <rect width="640" height="460" fill="url(#blocks)" />
        <path
          d="M-20 337C139 298 206 380 343 349S525 293 680 359V490H-20Z"
          fill="#bfcfd0"
        />
        <path
          d="M-20 324C139 286 206 367 343 336S525 280 680 346"
          fill="none"
          stroke="#fffdf8"
          strokeWidth="10"
        />
        <path
          d="m-20 146 691-48M246-30l132 382M502-20 587 375M38 278l595-47"
          stroke="#fafaf5"
          strokeWidth="18"
        />
        <path
          d="M25 217 140 173l87 14 52 95-58 41-101-12-73-41Z"
          fill="#b4c4a6"
        />
        <path
          d="m64 235 70-31 64 10 42 62-38 24-74-8-55-32Z"
          fill="none"
          stroke="#d8e1cb"
          strokeWidth="2"
        />
        <path
          d="m-10 141 660-48"
          stroke="#8f9c72"
          strokeWidth="3"
          strokeDasharray="6 4"
        />
        <circle
          cx="459"
          cy="107"
          r="8"
          fill="#819367"
          stroke="#fffdf8"
          strokeWidth="3"
        />
        <circle
          cx="277"
          cy="124"
          r="8"
          fill="#819367"
          stroke="#fffdf8"
          strokeWidth="3"
        />
        <text x="473" y="84" className="map-label">
          성수역
        </text>
        <text x="225" y="105" className="map-label">
          뚝섬역
        </text>
        <text x="128" y="258" className="map-label" fill="#52664a">
          서울숲
        </text>
        <text x="443" y="214" className="map-small">
          성수 문화 거리
        </text>
        <text x="371" y="405" className="map-river">
          한 강
        </text>
        <circle cx="335" cy="222" r="56" fill="#263f35" opacity=".06" />
        <circle cx="335" cy="222" r="37" fill="#263f35" opacity=".09" />
        <path
          d="M353 211c0 14-18 30-18 30s-18-16-18-30a18 18 0 1 1 36 0"
          fill="#263f35"
        />
        <circle cx="335" cy="210" r="6" fill="#f4f0e7" />
        <rect x="279" y="258" width="112" height="35" rx="2" fill="#263f35" />
        <text
          x="335"
          y="281"
          textAnchor="middle"
          fill="#fffdf8"
          className="map-brand"
        >
          ONYU
        </text>
        <path d="m592 36 5-15 5 15-5-4Z" fill="#647365" />
        <text x="597" y="51" textAnchor="middle" className="map-north">
          N
        </text>
      </svg>
      <p>주변 환경의 이해를 돕기 위한 가상 개념도입니다.</p>
    </div>
  );
}

function BookingForm({
  selectedUnit,
  onClose,
}: {
  selectedUnit: string;
  onClose: () => void;
}) {
  const [complete, setComplete] = useState(false);
  const completionHeading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (complete) completionHeading.current?.focus();
  }, [complete]);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("11:00");
  const [unit, setUnit] = useState(selectedUnit);
  const [phone, setPhone] = useState("");
  const today = new Date();
  today.setDate(today.getDate() + 1);
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPhone("");
    setComplete(true);
  };
  if (complete)
    return (
      <div className="booking-complete" role="status">
        <span className="success-mark">
          <Icon name="check" size={32} />
        </span>
        <p className="eyebrow">THANK YOU FOR YOUR INTEREST</p>
        <h3 ref={completionHeading} tabIndex={-1}>
          온유에서의 하루를
          <br />
          미리 만나보셨습니다.
        </h3>
        <p>
          {date} · {slot} · {unit} 타입
        </p>
        <div className="demo-note">
          예약 절차 체험이 완료되었습니다.
          <br />
          실제 방문 예약이나 상담 접수는 이루어지지 않습니다.
          <br />
          입력한 개인정보는 저장·전송하지 않습니다.
        </div>
        <button className="button button-green" onClick={onClose}>
          확인 <Icon name="check" />
        </button>
      </div>
    );
  return (
    <form className="booking-form" onSubmit={submit}>
      <p className="form-intro">당신의 새로운 일상을 미리 만나보세요.</p>
      <p className="demo-note">
        샘플 예약 체험입니다. 실제 정보 대신 예시 정보를 입력해 주세요. 입력값은
        저장하거나 전송하지 않습니다.
      </p>
      <div className="form-row">
        <label>
          이름
          <input
            name="name"
            autoComplete="off"
            placeholder="홍길동"
            required
            maxLength={30}
          />
        </label>
        <label>
          연락처
          <input
            name="phone"
            type="tel"
            autoComplete="off"
            placeholder="010-0000-0000"
            pattern="01[016789]-?[0-9]{3,4}-?[0-9]{4}"
            title="010-0000-0000 형식으로 입력해 주세요."
            required
            maxLength={13}
            value={phone}
            onChange={(event) =>
              setPhone(event.target.value.replace(/[^0-9-]/g, ""))
            }
          />
        </label>
      </div>
      <label>
        관심 타입
        <select value={unit} onChange={(event) => setUnit(event.target.value)}>
          {units.map((item) => (
            <option key={item.id} value={item.id}>
              {item.id} · 전용 {item.area}㎡
            </option>
          ))}
        </select>
      </label>
      <div className="form-row">
        <label>
          방문 희망일
          <input
            name="date"
            type="date"
            required
            min={minDate}
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </label>
        <label>
          방문 희망 시간
          <select
            value={slot}
            onChange={(event) => setSlot(event.target.value)}
          >
            {["11:00", "13:00", "14:00", "15:00", "16:00"].map((time) => (
              <option key={time}>{time}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="checkbox-label">
        <input type="checkbox" required />{" "}
        <span>실제 상담 접수가 아닌 샘플 체험임을 확인했습니다.</span>
      </label>
      <button className="button button-green" type="submit">
        방문 예약 체험하기 <Icon name="arrow" />
      </button>
    </form>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [unitIndex, setUnitIndex] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [modal, setModal] = useState<
    "booking" | "plan" | "compare" | "gallery" | "notice" | null
  >(null);
  const unit = units[unitIndex];
  const galleryItem = gallery[galleryIndex];
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActiveSection(entry.target.id);
      },
      { rootMargin: "-15% 0px -55% 0px" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    document.querySelector<HTMLAnchorElement>("#main-navigation a")?.focus();
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);
  const book = () => {
    setMenuOpen(false);
    setModal("booking");
  };
  const switchUnit = (index: number, focus = false) => {
    setUnitIndex(index);
    if (focus) document.getElementById(`unit-tab-${index}`)?.focus();
  };
  return (
    <>
      <a className="skip-link" href="#main">
        본문 바로가기
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav
            className={menuOpen ? "main-nav is-open" : "main-nav"}
            id="main-navigation"
            aria-label="주 메뉴"
          >
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? "active" : ""}
                onClick={() => {
                  setMenuOpen(false);
                  if (menuOpen) menuButton.current?.focus();
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <button className="header-booking" onClick={book}>
              방문 예약 <Icon name="diagonal" size={16} />
            </button>
            <button
              ref={menuButton}
              className="menu-toggle icon-button"
              aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Icon name={menuOpen ? "close" : "menu"} size={24} />
            </button>
          </div>
        </div>
      </header>
      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-heading">
          <img
            className="hero-image"
            src="./images/exterior.webp"
            alt="숲과 서울의 도시 풍경을 배경으로 서 있는 가상의 온유 성수 오피스텔 조감도"
            fetchPriority="high"
            width="1672"
            height="941"
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="hero-eyebrow">
              <span /> PRIVATE URBAN RESIDENCE
            </div>
            <p className="hero-pretitle">도시의 감각과 숲의 여유 사이</p>
            <h1 id="hero-heading">
              서울의 중심에서,
              <br />
              나만의 속도로.
            </h1>
            <p className="hero-description">
              성수의 새로운 일상, 온유에서 시작됩니다.
              <br />
              당신의 취향과 여유를 담은 프라이빗 레지던스.
            </p>
            <a className="button button-light" href="#residences">
              나에게 맞는 공간 찾기 <Icon name="arrow" size={21} />
            </a>
            <span className="hero-signature">Life, at your own pace.</span>
          </div>
          <div className="hero-bottom">
            <a href="#story" className="scroll-cue">
              <span className="scroll-line" /> SCROLL TO DISCOVER
            </a>
            <span className="hero-note">
              ARCHITECTURAL CONCEPT · AI 생성 이미지
            </span>
            <span className="hero-pagination">
              01 <i /> 01
            </span>
          </div>
          <span className="sample-label">FICTIONAL PROJECT · SAMPLE</span>
        </section>

        <div className="project-bar">
          <div className="project-bar-intro">
            <span className="tiny-label">A NEW WAY OF LIVING</span>
            <p>
              일상에 <span>온유</span>를 더하다.
            </p>
          </div>
          <div className="project-stat">
            <strong>
              28<span>F</span>
            </strong>
            <span>지상 28층의 새로운 풍경</span>
          </div>
          <div className="project-stat">
            <strong>
              216<span>실</span>
            </strong>
            <span>당신을 위한 프라이빗 공간</span>
          </div>
          <div className="project-stat">
            <strong>
              29–49<span>㎡</span>
            </strong>
            <span>세 가지 라이프스타일</span>
          </div>
          <span className="bar-note">가상 사업 계획 기준</span>
        </div>

        <section className="story section-shell" id="story">
          <div className="story-copy">
            <p className="eyebrow">
              <span className="section-number">01</span> THE ONYU STORY
            </p>
            <h2>
              분주한 도시,
              <br />그 안의 온전한 쉼.
            </h2>
            <p className="body-copy">
              취향이 모이는 성수의 활기와
              <br />
              계절을 느끼는 숲의 고요함.
              <br />그 사이에서 일상의 새로운 균형을 찾습니다.
            </p>
            <p className="body-copy story-secondary">
              더 많은 것을 채우기보다, 소중한 것에 집중하는 삶.
              <br />
              온유는 당신만의 속도로 살아가는 공간을 제안합니다.
            </p>
            <a className="text-link" href="#location">
              온유가 선택한 성수 <Icon name="arrow" />
            </a>
          </div>
          <div className="story-visual">
            <div className="story-image-wrap">
              <img
                src="./images/interior.webp"
                alt="오크와 아이보리 소재로 꾸민 온유 성수의 가상 거실과 다이닝 공간"
                width="1536"
                height="1024"
                loading="lazy"
              />
              <span className="image-caption">INTERIOR CONCEPT</span>
            </div>
            <span className="story-script">Room to be you.</span>
            <div className="story-footnote">
              <span>자연스럽게, 나답게.</span>
              <span>THE ART OF EVERYDAY LIVING</span>
            </div>
          </div>
        </section>

        <section className="location" id="location">
          <div className="section-shell">
            <div className="section-top">
              <div>
                <p className="eyebrow">
                  <span className="section-number">02</span> A SENSE OF PLACE
                </p>
                <h2>
                  서울을 누리고,
                  <br />
                  성수에 머물다.
                </h2>
              </div>
              <p className="body-copy">
                골목마다 발견하는 새로운 취향.
                <br />
                걸음마다 가까워지는 자연.
                <br />
                온유가 상상한 성수의 일상입니다.
              </p>
            </div>
            <div className="location-grid">
              <LocationMap />
              <div className="location-benefits">
                {[
                  {
                    icon: "leaf" as const,
                    en: "NATURE, NEAR YOU",
                    title: "숲과 함께 호흡하는 일상",
                    text: "초록의 서울숲, 여유로운 한강 산책.<br>도시 안에서도 계절을 가까이 느끼는 삶.",
                  },
                  {
                    icon: "train" as const,
                    en: "CONNECTED TO SEOUL",
                    title: "서울로 이어지는 편리한 연결",
                    text: "성수와 뚝섬을 중심으로 펼쳐지는 생활권.<br>일과 일상, 만남의 순간을 가볍게 연결합니다.",
                  },
                  {
                    icon: "sun" as const,
                    en: "YOUR NEIGHBORHOOD",
                    title: "취향이 자라나는 동네",
                    text: "작은 카페와 갤러리, 새로운 브랜드의 발견.<br>평범한 하루가 특별한 영감이 되는 곳.",
                  },
                ].map((item, index) => (
                  <article className="location-benefit" key={item.en}>
                    <div className="benefit-icon">
                      <Icon name={item.icon} size={27} />
                    </div>
                    <div>
                      <span className="tiny-label">
                        0{index + 1} / {item.en}
                      </span>
                      <h3>{item.title}</h3>
                      <p>
                        {item.text.split("<br>").map((line, i) => (
                          <span key={i}>
                            {line}
                            <br />
                          </span>
                        ))}
                      </p>
                    </div>
                  </article>
                ))}
                <p className="location-disclaimer">
                  본 프로젝트는 가상으로, 실제 사업지·교통 거리·조망을 보장하지
                  않습니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="residences section-shell" id="residences">
          <div className="section-top">
            <div>
              <p className="eyebrow">
                <span className="section-number">03</span> YOUR PERSONAL SPACE
              </p>
              <h2>나의 일상에 꼭 맞는 공간.</h2>
            </div>
            <button className="text-link" onClick={() => setModal("compare")}>
              타입 한눈에 비교하기 <Icon name="plus" size={18} />
            </button>
          </div>
          <div className="unit-tabs" role="tablist" aria-label="평면 타입 선택">
            {units.map((item, index) => (
              <button
                id={`unit-tab-${index}`}
                role="tab"
                key={item.id}
                aria-selected={unitIndex === index}
                aria-controls="unit-panel"
                tabIndex={unitIndex === index ? 0 : -1}
                onClick={() => switchUnit(index)}
                onKeyDown={(event) => {
                  let next = index;
                  if (event.key === "ArrowRight")
                    next = (index + 1) % units.length;
                  else if (event.key === "ArrowLeft")
                    next = (index + units.length - 1) % units.length;
                  else if (event.key === "Home") next = 0;
                  else if (event.key === "End") next = units.length - 1;
                  else return;
                  event.preventDefault();
                  switchUnit(next, true);
                }}
              >
                <strong>{item.id}</strong>
                <span>
                  {item.rooms.startsWith("원룸")
                    ? "스튜디오"
                    : item.rooms.split(" · ")[0]}
                </span>
                <Icon name="diagonal" size={17} />
              </button>
            ))}
          </div>
          <div
            className="unit-panel"
            id="unit-panel"
            role="tabpanel"
            aria-labelledby={`unit-tab-${unitIndex}`}
            tabIndex={0}
          >
            <div className="unit-image">
              <div className="plan-top">
                <span>FLOOR PLAN</span>
                <span>{unit.id} TYPE</span>
              </div>
              <img
                key={unit.image}
                src={`./images/${unit.image}`}
                alt={`${unit.id} 타입 ${unit.rooms}, 전용 ${unit.area}제곱미터 가상 평면도`}
                width="1024"
                height="1024"
                loading="lazy"
              />
              <button
                className="plan-expand icon-button"
                aria-label={`${unit.id} 평면도 크게 보기`}
                onClick={() => setModal("plan")}
              >
                <Icon name="expand" size={19} />
              </button>
              <span className="plan-note">
                AI 생성 개념 평면도 · 실제 설계도 아님
              </span>
            </div>
            <div className="unit-info">
              <span className="tiny-label">{unit.tag}</span>
              <div className="unit-title">
                <strong>{unit.id}</strong>
                <span>TYPE</span>
              </div>
              <h3>{unit.title}</h3>
              <p className="body-copy">{unit.description}</p>
              <dl className="unit-specs">
                <div>
                  <dt>전용면적</dt>
                  <dd>
                    {unit.area}
                    <span>㎡</span>
                  </dd>
                </div>
                <div>
                  <dt>공급면적</dt>
                  <dd>
                    {unit.supply}
                    <span>㎡</span>
                  </dd>
                </div>
                <div>
                  <dt>공간 구성</dt>
                  <dd className="rooms">{unit.rooms}</dd>
                </div>
              </dl>
              <ul className="unit-features">
                {unit.features.map((feature) => (
                  <li key={feature}>
                    <Icon name="check" size={14} />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="button button-green" onClick={book}>
                이 공간 방문 예약하기 <Icon name="arrow" />
              </button>
            </div>
          </div>
          <p className="section-note">
            표기된 면적·구성은 샘플 설정이며, 평면도와 이미지의 가구·마감·비율은
            실제 시공 또는 분양 사양과 관계없습니다.
          </p>
        </section>

        <section className="gallery-section" id="gallery">
          <div className="section-shell">
            <div className="section-top">
              <div>
                <p className="eyebrow">
                  <span className="section-number">04</span> SCENES OF ONYU
                </p>
                <h2>머무는 순간이, 취향이 되도록.</h2>
              </div>
              <div className="gallery-controls">
                <span>
                  0{galleryIndex + 1} <i>/ 02</i>
                </span>
                <button
                  className="icon-button gallery-prev"
                  aria-label="이전 갤러리 이미지"
                  onClick={() =>
                    setGalleryIndex(
                      (galleryIndex + gallery.length - 1) % gallery.length,
                    )
                  }
                >
                  <Icon name="arrow" />
                </button>
                <button
                  className="icon-button"
                  aria-label="다음 갤러리 이미지"
                  onClick={() =>
                    setGalleryIndex((galleryIndex + 1) % gallery.length)
                  }
                >
                  <Icon name="arrow" />
                </button>
              </div>
            </div>
            <button
              className="gallery-image"
              onClick={() => setModal("gallery")}
              aria-label={`${galleryItem.label} 이미지 크게 보기`}
            >
              <img
                key={galleryItem.image}
                src={`./images/${galleryItem.image}`}
                alt={galleryItem.caption}
                width="1672"
                height="941"
                loading="lazy"
              />
              <span className="gallery-image-tag">{galleryItem.label}</span>
              <span className="gallery-expand">
                <Icon name="expand" />
              </span>
              <span className="gallery-title">{galleryItem.title}</span>
            </button>
            <div className="gallery-caption" aria-live="polite">
              <p>{galleryItem.caption}</p>
              <span>AI GENERATED CONCEPT IMAGE</span>
            </div>
          </div>
        </section>

        <section className="invitation">
          <div className="invitation-arch" aria-hidden="true" />
          <div className="section-shell invitation-inner">
            <div>
              <p className="eyebrow">YOUR NEXT CHAPTER</p>
              <h2>
                당신의 새로운 일상에,
                <br />
                <span>온유를 초대합니다.</span>
              </h2>
              <p>
                나에게 맞는 공간을 직접 확인하는 첫걸음.
                <br />
                온유 성수의 방문 예약을 체험해 보세요.
              </p>
            </div>
            <button className="invitation-button" onClick={book}>
              <span>
                방문 예약하기<small>MEET YOUR ONYU</small>
              </span>
              <Icon name="diagonal" size={27} />
            </button>
          </div>
          <div className="invitation-bottom section-shell">
            <span>ONYU SEONGSU</span>
            <span>A SPACE FOR YOUR OWN RHYTHM.</span>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="section-shell">
          <div className="footer-top">
            <Brand footer />
            <div className="footer-description">
              <strong>온유 성수 · 가상 오피스텔 홍보 프로젝트</strong>
              <p>
                서울특별시 성동구 성수동 일대 (가상 설정)
                <br />본 사이트는 디자인 및 기능 시연을 위한 샘플입니다.
              </p>
            </div>
            <button
              className="footer-notice"
              onClick={() => setModal("notice")}
            >
              샘플 사이트 안내 <Icon name="diagonal" size={14} />
            </button>
          </div>
          <div className="footer-bottom">
            <p>© 2026 ONYU SEONGSU. CONCEPT PROJECT.</p>
            <p>
              실제 분양 상품이 아니며, 모든 사업 정보 및 이미지는 가상입니다.
            </p>
            <a href="#home" aria-label="맨 위로 이동">
              BACK TO TOP <span>↑</span>
            </a>
          </div>
        </div>
      </footer>
      <div className="mobile-booking">
        <span>
          온유 성수<small>당신의 새로운 일상</small>
        </span>
        <button onClick={book}>
          방문 예약 <Icon name="diagonal" size={17} />
        </button>
      </div>

      {modal === "booking" && (
        <Dialog title="온유 성수 방문 예약" onClose={() => setModal(null)}>
          <BookingForm selectedUnit={unit.id} onClose={() => setModal(null)} />
        </Dialog>
      )}
      {modal === "plan" && (
        <Dialog
          title={`${unit.id} · 전용 ${unit.area}㎡`}
          wide
          onClose={() => setModal(null)}
        >
          <img
            className="dialog-plan"
            src={`./images/${unit.image}`}
            alt={`${unit.id} 가상 평면도 확대`}
          />
          <p className="section-note">
            AI로 생성한 개념 평면도입니다. 실제 설계도나 시공 사양이 아닙니다.
          </p>
          <a
            className="text-link download-link"
            href={`./images/${unit.image}`}
            download={`ONYU-${unit.id}-concept.webp`}
          >
            평면도 이미지 다운로드 <Icon name="arrow" />
          </a>
        </Dialog>
      )}
      {modal === "compare" && (
        <Dialog
          title="나에게 맞는 타입 비교"
          wide
          onClose={() => setModal(null)}
        >
          <div className="comparison">
            {units.map((item, index) => (
              <article key={item.id}>
                <img
                  src={`./images/${item.image}`}
                  alt={`${item.id} 개념 평면도`}
                />
                <h3>
                  {item.id}
                  <span> TYPE</span>
                </h3>
                <p>{item.rooms}</p>
                <dl>
                  <div>
                    <dt>전용면적</dt>
                    <dd>{item.area}㎡</dd>
                  </div>
                  <div>
                    <dt>공급면적</dt>
                    <dd>{item.supply}㎡</dd>
                  </div>
                </dl>
                <button
                  className="button button-green"
                  onClick={() => {
                    setUnitIndex(index);
                    setModal(null);
                    document
                      .getElementById("residences")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  이 타입 자세히 보기 <Icon name="arrow" size={17} />
                </button>
              </article>
            ))}
          </div>
          <p className="section-note">
            면적·구성 및 평면 이미지는 실제 상품과 무관한 가상 설정입니다.
          </p>
        </Dialog>
      )}
      {modal === "gallery" && (
        <Dialog title={galleryItem.label} wide onClose={() => setModal(null)}>
          <img
            className="dialog-gallery"
            src={`./images/${galleryItem.image}`}
            alt={galleryItem.caption}
          />
          <p className="section-note">{galleryItem.caption} · AI 생성 이미지</p>
          <div className="dialog-gallery-controls">
            <button
              className="text-link"
              onClick={() =>
                setGalleryIndex((galleryIndex + 1) % gallery.length)
              }
            >
              다른 공간 둘러보기 <Icon name="arrow" />
            </button>
          </div>
        </Dialog>
      )}
      {modal === "notice" && (
        <Dialog title="샘플 사이트 안내" onClose={() => setModal(null)}>
          <div className="notice-copy">
            <p>
              온유 성수(ONYU SEONGSU)는 React로 제작한 오피스텔 분양 홍보용 샘플
              사이트의 가상 브랜드입니다.
            </p>
            <p>
              프로젝트 이름, 세대 수, 층수, 면적, 입지와 공간 구성은 모두 시연용
              설정입니다. 실제 부동산, 시행사 또는 분양 사업과 관계없습니다.
            </p>
            <p>
              조감도, 인테리어 및 평면도는 AI로 생성한 개념 이미지이며 실제
              설계나 시공 사양을 나타내지 않습니다. 입지 개념도 역시 실제 거리나
              사업지 위치를 나타내지 않습니다.
            </p>
            <p>
              로그인과 회원가입 기능이 없으며 방문 예약은 화면 체험만
              제공합니다. 입력한 정보는 서버로 전송하거나 브라우저 저장소에
              저장하지 않으며 창을 닫으면 사라집니다.
            </p>
          </div>
        </Dialog>
      )}
    </>
  );
}
