// Eski önizlemenin #/yazilar/ozet gibi bağlantılarını kalıcı adreslere taşır.
(() => { const { ana, eski } = JSON.parse(document.getElementById('eski').textContent); const h = decodeURIComponent(location.hash.replace(/^#\/?/, '')).replace(/\/$/, ''); location.replace(Object.hasOwn(eski, h) ? eski[h] : ana); })();
