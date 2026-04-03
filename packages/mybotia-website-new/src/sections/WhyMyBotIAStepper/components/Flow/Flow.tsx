'use client';

import { SyncScrollProgressFromContainerEffect } from '@/sections/WhyMyBotIAStepper/effect-components/SyncScrollProgressFromContainerEffect';
import type { WhyMyBotIAStepperDataType } from '@/sections/WhyMyBotIAStepper/types';
import { useRef, useState } from 'react';
import { Content } from '../Content/Content';
import { Root } from '../Root/Root';
import { Visual } from '../Visual/Visual';

type FlowProps = WhyMyBotIAStepperDataType;

export function Flow({ body, heading, illustration }: FlowProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollContainerRef = useRef<HTMLElement>(null);

  const stepCount = body.length;
  const globalProgress = scrollProgress * (stepCount - 1);
  const activeStepIndex = Math.min(
    stepCount - 1,
    Math.max(0, Math.floor(globalProgress)),
  );

  return (
    <Root scrollContainerRef={scrollContainerRef}>
      <SyncScrollProgressFromContainerEffect
        onScrollProgress={setScrollProgress}
        scrollContainerRef={scrollContainerRef}
      />
      <Content
        activeStepIndex={activeStepIndex}
        body={body}
        heading={heading}
        scrollProgress={scrollProgress}
      />
      <Visual illustration={illustration} />
    </Root>
  );
}
