// Modern Web Guidance: Top-layer <dialog> exit fallback & closedby fallback

let supportsDisplayTransition: boolean | undefined;

export function canTransitionDisplay(): boolean {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (
    typeof window === 'undefined' ||
    !window.CSS?.supports?.('transition-behavior', 'allow-discrete') ||
    !document.body
  ) {
    return false;
  }

  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

export function supportsTopLayerExit(): boolean {
  return Boolean(
    typeof window !== 'undefined' &&
      window.CSS?.supports?.('overlay', 'auto') &&
      canTransitionDisplay()
  );
}

export async function closeTopLayer(dialog: HTMLDialogElement | null): Promise<void> {
  if (!dialog || !dialog.open) return;

  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise<void>((resolve) => window.setTimeout(resolve, 450)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }

  if (dialog.open) {
    dialog.close();
  }
}

export function attachClosedByFallback(
  dialog: HTMLDialogElement,
  onRequestClose: () => void
): () => void {
  if ('closedBy' in HTMLDialogElement.prototype) {
    return () => {};
  }

  const outside = (e: PointerEvent) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  let pressedOutside = false;
  const handleDown = (e: PointerEvent) => {
    pressedOutside = outside(e);
  };
  const handleUp = (e: PointerEvent) => {
    if (pressedOutside && outside(e)) {
      onRequestClose();
    }
    pressedOutside = false;
  };

  dialog.addEventListener('pointerdown', handleDown);
  dialog.addEventListener('pointerup', handleUp);

  return () => {
    dialog.removeEventListener('pointerdown', handleDown);
    dialog.removeEventListener('pointerup', handleUp);
  };
}
