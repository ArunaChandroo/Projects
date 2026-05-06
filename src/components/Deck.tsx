import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ComponentType } from 'react';
import {
  ModusWcButton,
  ModusWcThemeSwitcher,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import { Icon } from './Icon';

export interface DeckSlide {
  id: string;
  Component: ComponentType;
}

export interface DeckProps {
  slides: DeckSlide[];
  title: string;
}

export function Deck({ slides, title }: DeckProps) {
  const [index, setIndex] = useState(0);
  const total = slides.length;

  const goPrev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  const goNext = useCallback(() => {
    setIndex((i) => Math.min(total - 1, i + 1));
  }, [total]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        setIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        setIndex(total - 1);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [goNext, goPrev, total]);

  const Current = useMemo(() => slides[index].Component, [slides, index]);

  return (
    <div className="deck-root" title={title}>
      <main className="deck-stage">
        <div className="deck-stage-inner">
          <Current />
        </div>
      </main>

      <div className="deck-controls">
        <ModusWcButton
          aria-label="Previous slide"
          color="secondary"
          variant="outlined"
          shape="square"
          size="sm"
          disabled={index === 0}
          onButtonClick={goPrev}
        >
          <Icon name="chevron-left" size="sm" />
        </ModusWcButton>
        <ModusWcTypography
          customClass="deck-counter"
          hierarchy="p"
          size="sm"
          weight="semibold"
          label={`${index + 1} / ${total}`}
        />
        <ModusWcButton
          aria-label="Next slide"
          color="primary"
          variant="filled"
          shape="square"
          size="sm"
          disabled={index === total - 1}
          onButtonClick={goNext}
        >
          <Icon name="chevron-right" size="sm" />
        </ModusWcButton>
        <ModusWcThemeSwitcher />
      </div>
    </div>
  );
}
