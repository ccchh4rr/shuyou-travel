/* 原始景点只读；行程补充条目在每次生成时单独建表，列表和详情共用索引。 */
const SpotCatalog = (() => {
  const cache = new WeakMap();
  function cleanName(name) {
    return String(name || "").normalize("NFKC").replace(/[\u200B-\u200D\uFEFF]/g, "").trim();
  }
  function key(name) { return cleanName(name).replace(/\s+/g, ""); }
  function prepare(spot) {
    const n = cleanName(spot.n);
    return Object.freeze({
      ...spot, n,
      tags: Object.freeze([...new Set(spot.tags || [])]),
      img: spot.img || (typeof SPOT_IMAGES !== "undefined" && (SPOT_IMAGES[spot.n] || SPOT_IMAGES[n])) || ""
    });
  }
  function all(city) {
    if (cache.has(city)) return cache.get(city);
    const extras = [
      ...((typeof EXTRA_SPOTS !== "undefined" && EXTRA_SPOTS[city.n]) || []),
      ...((typeof EXTRA_SPOTS2 !== "undefined" && EXTRA_SPOTS2[city.n]) || [])
    ].map(e => ({ n: e[0], e: e[1], d: e[2], tags: e[3], price: e[4] }));
    const entries = new Map();
    [...city.spots, ...extras].forEach(spot => {
      const id = key(spot.n);
      if (!id) return;
      // 保持原有规则：后面的扩充资料优先，位置也以最后一次出现为准。
      entries.delete(id);
      entries.set(id, prepare(spot));
    });
    const list = Object.freeze([...entries.values()]);
    cache.set(city, list);
    return list;
  }
  function create(city) {
    const spots = [...all(city)];
    const indexes = new Map(spots.map((spot, index) => [key(spot.n), index]));
    return {
      spots,
      add(spot) {
        const id = key(spot.n);
        if (!id) return -1;
        if (indexes.has(id)) return indexes.get(id);
        const index = spots.length;
        spots.push(prepare(spot));
        indexes.set(id, index);
        return index;
      }
    };
  }
  return { key, all, create };
})();
