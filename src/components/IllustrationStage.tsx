import { useRef } from "react";
import { useInView, usePageVisible } from "../lib/useInView";
import { renderPrincipleIllustration } from "./illustrations";

interface IllustrationStageProps {
  principleId: string;
  title: string;
  forceActive?: boolean;
  userPaused?: boolean;
  className?: string;
}

export function IllustrationStage({
  principleId,
  title,
  forceActive = false,
  userPaused = false,
  className = ""
}: IllustrationStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, "160px");
  const pageVisible = usePageVisible();

  const isPaused = userPaused || !pageVisible || (!forceActive && !inView);

  return (
    <div
      ref={containerRef}
      data-paused={isPaused ? "true" : "false"}
      className={`da-stage aspect-[16/10] w-full overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 320 200"
        role="img"
        aria-label={`${title} 动态原理示意图`}
        className="da-svg"
      >
        {renderPrincipleIllustration(principleId)}
      </svg>
    </div>
  );
}
