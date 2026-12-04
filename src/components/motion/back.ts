type NavWindow = Window & {
  navigation?: {
    currentEntry?: { index: number } | null;
    entries: () => { url: string | null }[];
  };
};

/**
 * Tombol Kembali di halaman yang dibuka dari dalam situs (maket, membatik): mundur di riwayat tab bila halaman
 * sebelumnya milik situs ini, selain itu ke `fallback`.
 *
 * Pindah halaman lewat `router.push` tidak mengganti `document.referrer`, jadi referrer saja salah membaca asal tamu
 * (debugging 4 Des: Today → membatik → Kembali mendarat di film Hari 3). Entri sebelumnya di Navigation API dibaca
 * dulu; browser tanpa API itu jatuh ke referrer.
 */
export function goBackOr(fallback: string, push: (href: string) => void) {
  const nav = (window as NavWindow).navigation;
  const prev = nav?.currentEntry ? nav.entries()[nav.currentEntry.index - 1]?.url : null;
  const source = prev || document.referrer;
  let local = false;
  try {
    local = !!source && new URL(source).origin === location.origin;
  } catch {}
  if (local && history.length > 1) history.back();
  else push(fallback);
}
