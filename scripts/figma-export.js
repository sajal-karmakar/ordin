// Re-export tokens from the Ordin Figma file.
// How: in Figma, open Ordin Design System > Plugins > Development > Open console,
// paste this whole file, press Enter. It downloads nothing; it prints JSON.
// Copy each printed block into the matching file in tokens/, then run `npm run tokens`.
(async () => {
  const cols = await figma.variables.getLocalVariableCollectionsAsync();
  const all = await figma.variables.getLocalVariablesAsync();
  const byId = Object.fromEntries(all.map((v) => [v.id, v]));
  const hex = (c) => '#' + [c.r, c.g, c.b].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('') +
    (c.a !== undefined && c.a < 1 ? Math.round(c.a * 255).toString(16).padStart(2, '0') : '');
  const put = (tree, path, leaf) => { const p = path.split('/'); let d = tree; p.slice(0, -1).forEach((k) => (d = d[k] ??= {})); d[p.at(-1)] = leaf; };
  for (const c of cols) {
    for (const m of c.modes) {
      const tree = {};
      for (const id of c.variableIds) {
        const v = byId[id]; if (!v) continue;
        const x = v.valuesByMode[m.modeId];
        const value = x?.type === 'VARIABLE_ALIAS' ? `{${byId[x.id].name.replace(/\//g, '.')}}` : v.resolvedType === 'COLOR' ? hex(x) : x;
        put(tree, v.name, { $type: v.resolvedType === 'COLOR' ? 'color' : 'number', $value: value, ...(v.description ? { $description: v.description } : {}) });
      }
      console.log(`===== ${c.name}${c.modes.length > 1 ? ' · ' + m.name : ''} =====\n` + JSON.stringify(tree, null, 2));
    }
  }
})();
