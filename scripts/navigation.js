/* Owner authorized Phase D TASK-003 only on 2026-10-27.
   TASK-004 adds registry notices; TASK-005 adds introduction/dialogue only. */
(function (root) {
  "use strict";

  var initialized = false;

  function initialize(registry) {
    if (initialized) { return; }

    var app = document.getElementById("historya-app");
    var screenIds = ["menu-screen", "chapters-screen", "instructions-screen",
      "credits-screen", "unavailable-screen", "intro-screen", "dialogue-screen", "boundary-screen"];
    var screens = screenIds.map(function (id) {
      var screen = document.getElementById(id);
      if (!screen || !screen.querySelector("h1[tabindex='-1']")) {
        throw new Error("Kulang ang pahina o pamagat ng HISTORYA menu.");
      }
      return screen;
    });
    var menuReturnId = "chapters-button";
    var chapterReturnId = null;
    var currentScreenId = "menu-screen";
    var message = document.getElementById("unavailable-message");
    if (!registry || typeof registry.get !== "function" || typeof registry.list !== "function" || !message) {
      throw new Error("Hindi mabasa ang talaan o mensahe ng mga kabanata.");
    }
    var story = root.HistoryaStory.createController(registry);
    var storyView = root.HistoryaStory.createView(document);

    function refreshChapterLabels() {
      registry.list().forEach(function (entry) {
        var button = document.getElementById(entry.slot.id + "-button");
        var label = button ? button.querySelector(".chapter-note") : null;
        if (!label) { throw new Error("Kulang ang kontrol ng kabanata."); }
        var labels = {
          MISSING: "Wala pang nilalaman",
          INVALID: "May kailangang ayusin sa nilalaman",
          AWAITING_APPROVAL: "Naghihintay ng pagsusuri at pag-apruba",
          AVAILABLE: "Panimula at usapan lamang sa bersiyong ito"
        };
        label.textContent = labels[entry.status];
      });
    }

    function showChapterNotice(entry) {
      var messages = {
        MISSING: "Wala pang kasamang nilalaman para sa kabanatang ito. Maaari kang bumalik at pumili ng ibang paksa.",
        INVALID: "May kulang o hindi tugmang datos sa kabanatang ito. Hindi muna ito mabubuksan. Maaari kang bumalik at pumili ng ibang paksa.",
        AWAITING_APPROVAL: "Naghihintay pa ng pagsusuri at pagtutugma sa tala ng pag-apruba ng guro ang nilalaman. Hindi muna ito mabubuksan."
      };
      message.textContent = messages[entry.status];
      showScreen("unavailable-screen");
    }

    function renderStory(view) {
      if (!view) { return; }
      if (view.screen === "ERROR") { showChapterNotice(view.entry); return; }
      if (view.screen === "CHAPTER_SELECT") {
        showScreen("chapters-screen", view.chapterId + "-button");
        return;
      }
      storyView.render(view);
      var destinations = { INTRO: "intro-screen", DIALOGUE: "dialogue-screen", BOUNDARY: "boundary-screen" };
      showScreen(destinations[view.screen]);
    }

    function showScreen(id, focusId) {
      var destination = document.getElementById(id);
      if (screens.indexOf(destination) === -1) { return; }
      if (["intro-screen", "dialogue-screen", "boundary-screen"].indexOf(id) === -1) {
        story.clear();
        storyView.clear();
      }
      if (id === "chapters-screen") { refreshChapterLabels(); }

      screens.forEach(function (screen) {
        screen.hidden = screen !== destination;
      });
      currentScreenId = id;

      var focusTarget = focusId ? document.getElementById(focusId) : null;
      if (!focusTarget || !destination.contains(focusTarget)) {
        focusTarget = destination.querySelector("h1");
      }
      // hidden removes old controls from keyboard and accessibility navigation.
      focusTarget.focus();
    }

    if (!app) { throw new Error("Hindi makita ang HISTORYA application."); }

    app.addEventListener("keydown", function (event) {
      // A held activation key must not skip multiple dialogue slides.
      if (event.repeat && (event.key === "Enter" || event.key === " ") &&
          event.target.closest("[data-story-move]")) { event.preventDefault(); }
    });

    app.addEventListener("click", function (event) {
      var button = event.target.closest("button");
      if (!button || !app.contains(button) || button.closest("[hidden]")) { return; }

      if (button.hasAttribute("data-scenario-id")) {
        chapterReturnId = button.id;
        renderStory(story.enter(button.getAttribute("data-scenario-id")));
      } else if (button.hasAttribute("data-story-move")) {
        if (event.detail > 1 || ["intro-screen", "dialogue-screen", "boundary-screen"].indexOf(currentScreenId) === -1) { return; }
        renderStory(story.move(button.getAttribute("data-story-move"), Number(button.getAttribute("data-story-revision"))));
      } else if (button.hasAttribute("data-story-chapters")) {
        showScreen("chapters-screen", chapterReturnId);
      } else if (button.hasAttribute("data-story-menu")) {
        showScreen("menu-screen");
      } else if (button.hasAttribute("data-open")) {
        var targetId = button.getAttribute("data-open");
        if (button.closest("#menu-screen")) { menuReturnId = button.id; }
        if (button.closest("#chapters-screen")) { chapterReturnId = button.id; }
        showScreen(targetId);
      } else if (button.hasAttribute("data-menu-return")) {
        showScreen("menu-screen", menuReturnId);
      } else if (button.hasAttribute("data-chapters-return")) {
        showScreen("chapters-screen", chapterReturnId);
      }
    });

    refreshChapterLabels();
    initialized = true;
  }

  root.HistoryaNavigation = Object.freeze({ initialize: initialize });
})(window);
