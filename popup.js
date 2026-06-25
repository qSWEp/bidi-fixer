const DEFAULTS = { enabled: true, fixInputs: true, fixPageText: false };
const ids = ["enabled", "fixInputs", "fixPageText"];
const el = (id) => document.getElementById(id);

function refreshDependents(enabled) {
  document.querySelectorAll("[data-dep]").forEach((row) => {
    row.classList.toggle("disabled", !enabled);
  });
}

// تحميل الحالة المخزّنة
chrome.storage.sync.get(DEFAULTS, (s) => {
  ids.forEach((id) => (el(id).checked = !!s[id]));
  refreshDependents(s.enabled);
});

// حفظ عند أي تغيير
ids.forEach((id) => {
  el(id).addEventListener("change", () => {
    const val = el(id).checked;
    chrome.storage.sync.set({ [id]: val });
    if (id === "enabled") refreshDependents(val);
  });
});
