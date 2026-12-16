<script setup lang="ts">
import { onMounted, ref } from 'vue';

// Third-party iframe ad unit (468x60) served from bicea.org.
// The unit works through document.write: atOptions is a global, then the script
// writes its own iframe at parse time. A script appended to an already-loaded
// page has its document.write ignored, so the snippet is written into a fresh
// iframe document instead (same pattern as the original snippet, isolated).
const AD_KEY = 'c8bb24ad7a5e214d2d6aeec816786e5c';
const AD_SRC = 'https://bicea.org/22/' + AD_KEY;

const containerRef = ref<HTMLElement | null>(null);

onMounted(() => {
  const mount = containerRef.value;
  if (!mount) return;

  const frame = document.createElement('iframe');
  frame.title = 'Advertisement';
  frame.width = '468';
  frame.height = '60';
  frame.setAttribute('scrolling', 'no');
  frame.setAttribute('frameborder', '0');
  frame.style.border = '0';
  frame.style.display = 'block';
  mount.appendChild(frame);

  const doc = frame.contentWindow?.document;
  if (!doc) return;

  doc.open();
  doc.write(
    '<!doctype html><html><body style="margin:0">' +
      '<script>atOptions = {"key":"' + AD_KEY + '","format":"iframe","height":60,"width":468,"params":{}};<\/script>' +
      '<script data-cfasync="false" src="' + AD_SRC + '"><\/script>' +
      '</body></html>'
  );
  doc.close();
});
</script>

<template>
  <aside class="inline-ad" aria-label="Advertisement">
    <div ref="containerRef" class="inline-ad-slot" data-ad-network="bicea"></div>
  </aside>
</template>

<style scoped>
.inline-ad {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: center;
  padding-block: 0.75rem;
}

.inline-ad-slot {
  width: 468px;
  height: 60px;
  max-width: 100%;
  overflow: hidden;
}
</style>
