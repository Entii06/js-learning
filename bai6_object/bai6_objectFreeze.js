const deepFreeze = (obj) => {
  for (const value of Object.values(obj)) {
    if (typeof value === "object" && value !== null) {
      deepFreeze(value);
    }
  }
  return Object.freeze(obj);
};

const settings = deepFreeze({
  theme: "dark",
  editor: { fontSize: 14, tabs: { size: 2 } },
});

settings.editor.tabs.size = 8;
console.log(settings.editor.tabs.size);
