import { Dialog } from "@base-ui/react/dialog";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Link2,
  Pause,
  Play,
  X
} from "lucide-react";
import { useEffect, useState } from "react";
import { CATEGORY_MAP } from "../data/categories";
import { buildShareUrl } from "../lib/filter";
import type { PrincipleItem } from "../types/atlas";
import { IllustrationStage } from "./IllustrationStage";

interface PrincipleModalProps {
  item: PrincipleItem | null;
  currentIndex: number;
  totalVisible: number;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
}

export function PrincipleModal({
  item,
  currentIndex,
  totalVisible,
  onClose,
  onNavigate
}: PrincipleModalProps) {
  const [paused, setPaused] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPaused(false);
    setCopied(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onNavigate(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onNavigate(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onNavigate]);

  const handleCopyLink = async () => {
    if (!item) return;
    const shareUrl = buildShareUrl(item.id);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const category = item ? CATEGORY_MAP[item.categoryId] : null;

  return (
    <Dialog.Root
      open={Boolean(item)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="da-dialog-backdrop" />
        <Dialog.Popup className="da-dialog-popup">
          {item && category && (
            <div>
              {/* Top utility strip */}
              <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--panel-strong)] px-4 py-3 backdrop-blur-md sm:px-6">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="ds-section-label text-[12px] text-[var(--ink)]">
                    {item.code}
                  </span>
                  <span
                    className={`inline-flex shrink-0 items-center rounded-[var(--radius-sm)] px-2 py-0.5 text-[11.5px] font-medium leading-none ds-macaron-${category.accent}`}
                  >
                    {category.name}
                  </span>
                  {totalVisible > 1 && currentIndex >= 0 && (
                    <span className="ds-section-label hidden text-[11.5px] sm:inline">
                      {currentIndex + 1} / {totalVisible}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onNavigate(-1)}
                    disabled={totalVisible <= 1}
                    aria-label="上一个原则（左方向键）"
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line)] text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft size={14} strokeWidth={1.6} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate(1)}
                    disabled={totalVisible <= 1}
                    aria-label="下一个原则（右方向键）"
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line)] text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronRight size={14} strokeWidth={1.6} />
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    aria-label="复制当前原则分享链接"
                    className="ds-btn-ghost h-7"
                    data-variant="bordered"
                  >
                    {copied ? (
                      <>
                        <Check size={13} strokeWidth={1.6} />
                        <span>已复制</span>
                      </>
                    ) : (
                      <>
                        <Link2 size={13} strokeWidth={1.6} />
                        <span className="hidden sm:inline">分享</span>
                      </>
                    )}
                  </button>
                  <Dialog.Close
                    aria-label="关闭详情弹窗（Esc）"
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line)] text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
                  >
                    <X size={14} strokeWidth={1.6} />
                  </Dialog.Close>
                </div>
              </div>

              {/* Enlarged animated vint-draw stage */}
              <div className="relative border-b border-[var(--line)]">
                <IllustrationStage
                  principleId={item.id}
                  title={item.name}
                  forceActive
                  userPaused={paused}
                  className="mx-auto max-h-[340px]"
                />
                <button
                  type="button"
                  onClick={() => setPaused((prev) => !prev)}
                  aria-label={paused ? "继续播放动效" : "暂停动效"}
                  className="ds-btn-ghost absolute right-3 bottom-3 bg-[var(--panel-strong)] backdrop-blur-sm"
                  data-variant="bordered"
                >
                  {paused ? (
                    <>
                      <Play size={12} strokeWidth={1.6} />
                      <span>播放</span>
                    </>
                  ) : (
                    <>
                      <Pause size={12} strokeWidth={1.6} />
                      <span>暂停</span>
                    </>
                  )}
                </button>
              </div>

              {/* Header title & essence */}
              <div className="px-5 py-5 sm:px-6">
                <Dialog.Title className="m-0 text-[20px] font-medium leading-[1.3] tracking-[-0.015em] text-[var(--ink)]">
                  {item.name}
                </Dialog.Title>
                <p className="ds-section-label mt-1 text-[12.5px]">{item.englishName}</p>
                <Dialog.Description className="mt-3 mb-0 text-[15px] leading-[1.7] text-[var(--ink)]">
                  <span className="ds-marker-inline">{item.tagline}</span>
                </Dialog.Description>
              </div>

              {/* Section 01: Mechanism */}
              <div className="border-t border-[var(--line)] px-5 py-4 sm:px-6">
                <h3 className="m-0 flex items-center gap-2 text-[13.5px] font-medium text-[var(--ink)]">
                  <span className="ds-section-label text-[12px]">01</span>
                  <span>核心原理解析</span>
                </h3>
                <p className="mt-2 mb-0 text-[14px] leading-[1.8] text-[var(--body)]">
                  {item.mechanism}
                </p>
              </div>

              {/* Section 02: Good vs Bad & Real Scenario */}
              <div className="border-t border-[var(--line)] px-5 py-4 sm:px-6">
                <h3 className="m-0 flex items-center gap-2 text-[13.5px] font-medium text-[var(--ink)]">
                  <span className="ds-section-label text-[12px]">02</span>
                  <span>正反例与落地场景</span>
                </h3>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-[var(--radius-md)] px-3.5 py-3 ds-macaron-emerald">
                    <div className="text-[12px] font-medium">推荐做法</div>
                    <p className="mt-1 mb-0 text-[13.5px] leading-[1.65] text-[var(--ink)]">
                      {item.example.good}
                    </p>
                  </div>
                  <div className="rounded-[var(--radius-md)] px-3.5 py-3 ds-macaron-rose">
                    <div className="text-[12px] font-medium">反面案例</div>
                    <p className="mt-1 mb-0 text-[13.5px] leading-[1.65] text-[var(--ink)]">
                      {item.example.bad}
                    </p>
                  </div>
                </div>

                <p className="mt-3 mb-0 text-[13.5px] leading-[1.7] text-[var(--body)]">
                  <span className="font-medium text-[var(--ink)]">典型场景：</span>
                  {item.example.scenario}
                </p>
              </div>

              {/* Section 03: Pitfalls & Boundaries */}
              <div className="border-t border-[var(--line)] px-5 py-4 sm:px-6">
                <h3 className="m-0 flex items-center gap-2 text-[13.5px] font-medium text-[var(--ink)]">
                  <span className="ds-section-label text-[12px]">03</span>
                  <span>常见误区与边界条件</span>
                </h3>
                <ul className="mt-2.5 mb-0 space-y-1.5 pl-4 text-[13.5px] leading-[1.7] text-[var(--body)]">
                  {item.pitfalls.map((pitfall, idx) => (
                    <li key={idx}>{pitfall}</li>
                  ))}
                </ul>
              </div>

              {/* Section 04: Authoritative References */}
              <div className="border-t border-[var(--line)] px-5 py-4 sm:px-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="m-0 flex items-center gap-2 text-[13.5px] font-medium text-[var(--ink)]">
                    <span className="ds-section-label text-[12px]">04</span>
                    <span>权威参考文章</span>
                  </h3>
                  <span className="ds-section-label text-[11px]">
                    ← / → 切换 · Esc 关闭
                  </span>
                </div>
                <ul className="mt-3 mb-0 list-none space-y-2.5 p-0">
                  {item.references.map((ref) => (
                    <li key={ref.url} className="text-[13.5px] leading-[1.6]">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noreferrer"
                          className="ds-link ds-link-external"
                        >
                          {ref.title}
                        </a>
                        <span className="ds-section-label text-[11px]">{ref.source}</span>
                      </div>
                      <p className="mt-0.5 mb-0 text-[12.5px] text-[var(--muted)]">
                        {ref.note}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
