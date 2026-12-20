// Keep previously shared portfolio and exercise bookmarks working.
const destinations = {
  "#about": "/experience/",
  "#experience": "/experience/",
  "#work-sample": "/work-samples/",
  "#work-samples-title": "/work-samples/",
  "#edd-case-lab": "/aml-with-sarah/",
  "#lab-heading": "/aml-with-sarah/",
  "#aml-case-exercises": "/aml-with-sarah/wire-review/",
  "#wire-title": "/aml-with-sarah/wire-review/",
  "#mexc-global-training-exercise": "/aml-with-sarah/mexc-global/",
  "#mexc-exercise-title": "/aml-with-sarah/mexc-global/"
};
function followBookmark() {
  const path = destinations[location.hash];
  if (path) location.replace(path + location.search);
}
window.addEventListener("hashchange", followBookmark);
followBookmark();
