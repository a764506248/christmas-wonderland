<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';

const props = defineProps<{
  slotId: string;
  adSlot?: string;
}>();

const DEFAULT_AD_CLIENT = 'ca-pub-7364989598245798';
const DEFAULT_AD_SLOT = '3524709702';

const adClient =
  (import.meta.env.VITE_ADSENSE_CLIENT as string | undefined) || DEFAULT_AD_CLIENT;
const resolvedSlot =
  props.adSlot || (import.meta.env.VITE_ADSENSE_SLOT_TOP as string | undefined) || DEFAULT_AD_SLOT;
const isConfigured = Boolean(adClient && adClient.startsWith('ca-pub-') && resolvedSlot);
const adContainerRef = ref<HTMLElement | null>(null);
const insRef = ref<HTMLElement | null>(null);
// An unfilled AdSense unit still occupies its reserved height (a ~280px blank
// box), so the whole shell is hidden until the unit reports "filled".
const shellVisible = ref(true);
let adObserver: MutationObserver | null = null;
let adFallbackTimer = 0;

onMounted(() => {
  if (!isConfigured || typeof window === 'undefined') return;

  const scriptId = 'adsense-js-sdk';
  if (!document.getElementById(scriptId)) {
    const script = document.createElement('script');
    script.id = scriptId;
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
      adClient!
    )}`;
    document.head.appendChild(script);
  }

  try {
    const w = window as unknown as { adsbygoogle?: unknown[] };
    w.adsbygoogle = w.adsbygoogle || [];
    w.adsbygoogle.push({});
  } catch {
    // AdSense push ignored when blocked or uninitialized
  }

  const insEl = insRef.value;
  if (!insEl) return;

  const sync = (status: string | null) => {
    if (status === 'filled') shellVisible.value = true;
    else if (status === 'unfilled') shellVisible.value = false;
  };

  adObserver = new MutationObserver(() => sync(insEl.getAttribute('data-ad-status')));
  adObserver.observe(insEl, { attributes: true, attributeFilter: ['data-ad-status'] });
  sync(insEl.getAttribute('data-ad-status'));

  // No verdict at all (script blocked, slow network): never leave a blank box.
  adFallbackTimer = window.setTimeout(() => {
    if (insEl.getAttribute('data-ad-status') !== 'filled') shellVisible.value = false;
  }, 6000);
});

onBeforeUnmount(() => {
  adObserver?.disconnect();
  window.clearTimeout(adFallbackTimer);
});
</script>

<template>
  <aside v-show="shellVisible" class="ad-shell" :aria-label="`Advertisement ${slotId}`">
    <div class="container">
      <div ref="adContainerRef" class="ad-card">
        <span class="ad-badge">SPONSORED · ADVERTISEMENT</span>
        <ins
          v-if="isConfigured"
          ref="insRef"
          class="adsbygoogle ad-unit"
          style="display: block"
          :data-ad-client="adClient"
          :data-ad-slot="resolvedSlot"
          data-ad-format="auto"
          data-full-width-responsive="true"
        ></ins>
        <div v-else class="ad-placeholder">
          <strong>Google AdSense Slot Ready ({{ slotId }})</strong>
          <span>Set <code>VITE_ADSENSE_CLIENT</code> &amp; slot ID in <code>.env</code> to activate live ads.</span>
        </div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.ad-shell {
  position: relative;
  z-index: 2;
  padding-block: 0.75rem;
}

.ad-card {
  min-height: 104px;
  padding: 0.75rem 1.1rem;
  border-radius: 18px;
  background: rgba(255, 246, 229, 0.06);
  border: 1px dashed rgba(255, 246, 229, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  text-align: center;
}

.ad-badge {
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: rgba(255, 246, 229, 0.52);
}

.ad-unit {
  width: 100%;
  min-height: 90px;
}

.ad-placeholder {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  font-size: 0.8rem;
  color: rgba(255, 246, 229, 0.7);
}

.ad-placeholder strong {
  color: var(--accent-gold);
}

.ad-placeholder code {
  background: rgba(255, 255, 255, 0.1);
  padding: 0.08rem 0.35rem;
  border-radius: 6px;
}
</style>
