const relations = {
  Jednostki: ["Poprzednia jednostka", "Dalszy rozwój"],
  Budynki: ["Wymagany budynek", "Odblokowuje"],
};

export function catalogIndex(versions) {
  const index = Object.fromEntries(Object.entries(versions).map(([code,sections])=>
    [code, new Map(Object.entries(sections).flatMap(([section,rows])=>rows.map(r=>[r.id,{...r,section}])))])
  );
  // Compare IDs, not translated names or the asterisks used by some mods.
  if (versions.mp?.Jednostki?.length && versions.be?.Jednostki?.length && index.dn) {
    for (const card of index.dn.values()) {
      if (card.section==="Jednostki" && !index.mp.has(card.id) && !index.be.has(card.id)) {
        card.dnOnly = true;
      }
    }
  }
  for (const [code,sections] of Object.entries(versions)) {
    for (const map of sections.Mapy || []) {
      for (const point of map.markers || []) {
        const card = index[code].get(point.id);
        if (card) card.mapId = map.id;
      }
    }
    const groups = new Map();
    for (const unit of sections.Jednostki || []) {
      const key = unit.group+"|"+unit.name.toLocaleLowerCase("pl");
      if (!groups.has(key)) groups.set(key,[]);
      groups.get(key).push(index[code].get(unit.id));
    }
    for (const group of groups.values()) {
      if (group.length<2) continue;
      const ids = group.map(r=>r.id);
      for (const unit of group) {
        unit.variantIds = ids;
        const {Typ,Poziom,Atak} = unit.stats;
        const sameRole = group.some(r=>r!==unit && r.stats.Typ===Typ && r.stats.Poziom===Poziom);
        unit.variantLabel = Typ+" · Poz. "+Poziom+(sameRole ? " · "+Atak : "");
      }
    }
  }
  return index;
}

// Keep real IDs for links and trees. Only the filtered list shares a row between roles.
export function unitRows(rows, selected, bySubgroup=false) {
  if (rows[0]?.section!=="Jednostki") return rows;
  const result = new Map();
  for (const row of rows) {
    const id = row.variantIds?.[0] || row.id;
    const key = bySubgroup ? row.subgroup+"|"+id : id;
    if (!result.has(key) || selected===row.id) result.set(key,row);
  }
  return [...result.values()];
}

export function progression(card, index) {
  const keys = relations[card.section];
  if (!keys) return null;
  const [parent, children] = keys;
  const path = new Set([card.id]);
  let root = card;
  for (;;) {
    const previous = index.get(root.links[parent]?.[0]);
    if (previous?.section !== card.section || path.has(previous.id)) break;
    root = previous;
    path.add(root.id);
  }

  const nodes = [], edges = [], visited = new Set();
  let leaves = 0, depth = 0;
  function place(record, column) {
    visited.add(record.id);
    depth = Math.max(depth, column);
    const node = {record, column, active:path.has(record.id)};
    nodes.push(node);
    const branches = [];
    for (const id of record.links[children] || []) {
      const child = index.get(id);
      if (child?.section !== card.section || visited.has(id)) continue;
      const next = place(child, column+1);
      branches.push(next);
      edges.push({from:node, to:next, active:next.active});
    }
    // Each leaf gets a row. Its parent sits between the outermost children.
    node.row = branches.length ? (branches[0].row + branches.at(-1).row)/2 : leaves++;
    return node;
  }
  place(root,0);
  return nodes.length>1 ? {nodes, edges, leaves, depth} : null;
}
