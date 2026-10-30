/* TASK-002: a single small namespace for the static application shell. */
(function (root) {
  "use strict";

  function initialize() {
    var app = document.getElementById("historya-app");
    var fallback = document.getElementById("startup-fallback");
    var heading = document.getElementById("historya-title");

    // Check all required elements BEFORE hiding the static failure message.
    if (!app || !fallback || !heading) {
      throw new Error("Kulang ang kinakailangang elemento ng HISTORYA shell.");
    }

    // Show the shell and move keyboard focus to its heading.
    app.hidden = false;
    heading.focus({ preventScroll: true });
    // This is the final step: a failed startup still has a visible fallback.
    fallback.hidden = true;
  }

  root.HistoryaShell = Object.freeze({ initialize: initialize });
})(window);
