(() => {
  const E = 'https://site-analytics.emoment006.workers.dev/i';
  if (E.includes('YOUR-WORKER')) return;

  if (/\.github\.io$/.test(location.hostname)) return;

  const q = new URLSearchParams(location.search);
  const viaRef = q.get('ref');
  if (viaRef !== null) {
    q.delete('ref');
    history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash);
  }

  const n = navigator, s = screen, c = n.connection || {};
  const v = Math.random().toString(36).slice(2) + Date.now().toString(36);
  const t = Date.now();

  const d = p => {
    const b = JSON.stringify(p);
    if (n.sendBeacon && n.sendBeacon(E, new Blob([b], { type: 'text/plain' }))) return;
    fetch(E, {
      method: 'POST',
      body: b,
      keepalive: true,
      headers: { 'Content-Type': 'text/plain' }
    }).catch(() => {});
  };

  d({
    kind: 'open', visitId: v,
    page: location.href,
    referrer: document.referrer || viaRef || '',
    language: n.language,
    languages: n.languages,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    screen: `${s.width}x${s.height}`,
    viewport: `${innerWidth}x${innerHeight}`,
    pixelRatio: devicePixelRatio,
    colorDepth: s.colorDepth,
    platform: n.userAgentData?.platform || n.platform,
    mobile: n.userAgentData?.mobile,
    cpuCores: n.hardwareConcurrency,
    memoryGB: n.deviceMemory,
    touchPoints: n.maxTouchPoints,
    connection: { type: c.effectiveType, downlinkMbps: c.downlink, rttMs: c.rtt, saveData: c.saveData },
    prefersDark: matchMedia('(prefers-color-scheme: dark)').matches,
    prefersReducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
    doNotTrack: n.doNotTrack
  });

  addEventListener('pagehide', () => d({ kind: 'close', visitId: v, seconds: Math.round((Date.now() - t) / 1000) }));
})();