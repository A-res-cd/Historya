/* Owner authorized Phase D TASK-005 only on 2026-10-29.
   Introduction/dialogue only. No decisions, completion, replay or persistence.
   Synthetic developer data must stay isolated in tests, never runtime content. */
(function (root) {
  "use strict";

  function createController(registry) {
    var chapterId = null;
    var screen = null;
    var dialogueIndex = null;
    var contentVersion = null;
    var revision = 0;

    function getState() {
      return { chapterId: chapterId, screen: screen, dialogueIndex: dialogueIndex,
        contentVersion: contentVersion, revision: revision };
    }

    function clear() {
      chapterId = null;
      screen = null;
      dialogueIndex = null;
      contentVersion = null;
      revision += 1;
    }

    function unavailable(entry) {
      clear();
      return { screen: "ERROR", entry: entry };
    }

    function read() {
      var entry = registry.get(chapterId);
      if (entry.status !== "AVAILABLE" || !entry.content) { return unavailable(entry); }
      // Never silently switch to another reviewed version during a playthrough.
      if (entry.content.review.contentVersion !== contentVersion) {
        return unavailable({ status: "INVALID" });
      }
      if ((screen === "DIALOGUE" || screen === "BOUNDARY") &&
          (!Number.isInteger(dialogueIndex) || dialogueIndex < 0 ||
          dialogueIndex >= entry.content.dialogue.length)) {
        return unavailable({ status: "INVALID" });
      }
      return { screen: screen, state: getState(), content: entry.content };
    }

    function enter(id) {
      clear();
      var entry = registry.get(id);
      if (entry.status !== "AVAILABLE" || !entry.content) { return unavailable(entry); }
      chapterId = id;
      screen = "INTRO";
      contentVersion = entry.content.review.contentVersion;
      return read();
    }

    function move(direction, expectedRevision) {
      // Ignore events belonging to an older rendered view or abandoned run.
      if (!chapterId || expectedRevision !== revision || ["next", "back"].indexOf(direction) === -1) {
        return null;
      }
      var view = read();
      if (view.screen === "ERROR") { return view; }

      if (screen === "INTRO") {
        if (direction === "back") {
          var previousChapter = chapterId;
          clear();
          return { screen: "CHAPTER_SELECT", chapterId: previousChapter };
        }
        screen = "DIALOGUE";
        dialogueIndex = 0;
      } else if (screen === "DIALOGUE") {
        if (direction === "back") {
          if (dialogueIndex === 0) { screen = "INTRO"; dialogueIndex = null; }
          else { dialogueIndex -= 1; }
        } else if (dialogueIndex < view.content.dialogue.length - 1) {
          dialogueIndex += 1;
        } else {
          // A development stop, NOT Decision or Chapter Complete.
          screen = "BOUNDARY";
        }
      } else if (screen === "BOUNDARY") {
        if (direction !== "back") { return null; }
        screen = "DIALOGUE";
      } else { return null; }
      revision += 1;
      return read();
    }

    return Object.freeze({ enter: enter, move: move, clear: clear, getState: getState });
  }

  function createView(doc) {
    var ids = ["intro-period", "intro-title", "intro-context", "intro-objective",
      "intro-objective-block", "dialogue-title", "dialogue-text", "dialogue-progress",
      "dialogue-background", "dialogue-portrait"];
    var elements = {};
    ids.forEach(function (id) {
      elements[id] = doc.getElementById(id);
      if (!elements[id]) { throw new Error("Kulang ang elemento ng panimula o usapan."); }
    });

    function media(container, assetId, assets, fallbackText) {
      // Fresh elements keep delayed image events attached to their own slide.
      var image = doc.createElement("img");
      var fallback = doc.createElement("p");
      image.hidden = true;
      fallback.className = "media-fallback";
      fallback.textContent = fallbackText;
      container.replaceChildren(image, fallback);
      var asset = (assets || []).find(function (item) { return item.id === assetId; });
      if (!asset || !root.HistoryaScenarioValidation.isLocalPath(asset.path)) { return; }
      image.alt = asset.alt;
      image.onload = function () { image.hidden = false; fallback.hidden = true; };
      image.onerror = function () {
        image.hidden = true;
        fallback.hidden = false;
        fallback.textContent = "Hindi maipakita ang larawan. Mababasa pa rin ang buong usapan.";
      };
      image.src = asset.path;
    }

    function render(view) {
      var content = view.content;
      var periods = {
        "spanish-colonial": "Panahon ng kolonyalismong Espanyol",
        "american-colonial": "Panahon ng kolonyalismong Amerikano",
        "japanese-occupation": "Panahon ng pananakop ng Hapon"
      };
      if (view.screen === "INTRO") {
        elements["intro-period"].textContent = periods[content.period];
        elements["intro-title"].textContent = content.title;
        elements["intro-context"].textContent = content.introduction;
        elements["intro-objective-block"].hidden = !content.objective;
        elements["intro-objective"].textContent = content.objective || "";
      } else if (view.screen === "DIALOGUE") {
        var slide = content.dialogue[view.state.dialogueIndex];
        elements["dialogue-title"].textContent = slide.speaker;
        elements["dialogue-text"].textContent = slide.text;
        elements["dialogue-progress"].textContent = "Bahagi " + (view.state.dialogueIndex + 1) +
          " ng " + content.dialogue.length;
        // assetId remains a compatible background reference from TASK-004.
        media(elements["dialogue-background"], slide.backgroundAssetId || slide.assetId,
          content.assets, "Walang larawan ng tagpuan. Nasa teksto ang usapan.");
        media(elements["dialogue-portrait"], slide.portraitAssetId,
          content.assets, "Walang larawan ng tauhan. Nakasaad ang pangalan ng nagsasalita.");
      }
      doc.querySelectorAll("[data-story-move]").forEach(function (button) {
        button.setAttribute("data-story-revision", String(view.state.revision));
      });
    }

    function clear() {
      ["intro-context", "intro-objective", "dialogue-text", "dialogue-title", "dialogue-progress"].forEach(function (id) {
        elements[id].textContent = "";
      });
      elements["dialogue-background"].replaceChildren();
      elements["dialogue-portrait"].replaceChildren();
      elements["intro-title"].textContent = "Panimula";
      elements["intro-period"].textContent = "";
    }

    return Object.freeze({ render: render, clear: clear });
  }

  root.HistoryaStory = Object.freeze({ createController: createController, createView: createView });
})(window);
