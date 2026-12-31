// =====================================================================
// show-on-page.js: already written for you, DON'T TOUCH.
// It copies everything you console.log() onto the receipt on the page,
// and shows errors in red. (By the end of this course you will understand every line.)
// =====================================================================
(function () {
  const waiting = [];
  let box = null;

  function format(value) {
    if (typeof value === "string") return value;
    if (typeof value === "object" && value !== null) {
      try { return JSON.stringify(value); } catch (e) { return String(value); }
    }
    return String(value);
  }

  function write(text, kind) {
    if (!box) { waiting.push([text, kind]); return; }
    const line = document.createElement("div");
    line.className = "line " + kind + (text.startsWith("=====") ? " stage" : "");
    line.textContent = text;
    box.appendChild(line);
  }

  const realLog = console.log;
  console.log = function (...values) {
    realLog.apply(console, values);
    write(values.map(format).join(" "), "log");
  };

  window.addEventListener("error", function (event) {
    if (event.message === "Script error.") {
      // Chrome hides error details when the page is opened by double-click (file://)
      write("❌ Your code crashed. Press F12 → Console to read the error (open with Live Server to see it here).", "error");
      return;
    }
    const file = (event.filename || "").split("/").pop() || "your code";
    write("❌ " + event.message + "  (" + file + " line " + event.lineno + ")", "error");
  });

  document.addEventListener("DOMContentLoaded", function () {
    box = document.getElementById("output");
    waiting.forEach(function (item) { write(item[0], item[1]); });
  });
})();
