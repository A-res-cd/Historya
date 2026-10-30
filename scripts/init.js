/* TASK-002: last classic script; required HTML elements exist above this line. */
(function () {
  "use strict";
  try {
    if (!window.HistoryaShell || typeof window.HistoryaShell.initialize !== "function") {
      throw new Error("Hindi na-load ang pangunahing HISTORYA script.");
    }
    if (!window.HistoryaNavigation || typeof window.HistoryaNavigation.initialize !== "function") {
      throw new Error("Hindi na-load ang HISTORYA menu.");
    }
    if (!window.HistoryaScenarioData || !window.HistoryaScenarios || !window.HistoryaScenarioValidation) {
      throw new Error("Hindi na-load ang talaan o pagsusuri ng mga kabanata.");
    }
    if (!window.HistoryaStory || typeof window.HistoryaStory.createController !== "function" ||
        typeof window.HistoryaStory.createView !== "function") {
      throw new Error("Hindi na-load ang panimula at usapan ng HISTORYA.");
    }
    var registry = window.HistoryaScenarios.createRegistry(
      window.HistoryaScenarioData.scenarios, window.HistoryaScenarioData.approvals
    );
    // Complete navigation setup before the shell hides the startup fallback.
    window.HistoryaNavigation.initialize(registry);
    window.HistoryaShell.initialize();
  } catch (error) {
    // Never remove the static HTML fallback when initialization fails.
    console.error("HISTORYA startup failed:", error);
  }
})();
