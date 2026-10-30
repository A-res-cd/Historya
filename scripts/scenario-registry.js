/* TASK-004: three approved TOPIC slots, not three approved stories.
   AVAILABLE means structurally complete with matching local review metadata.
   It is NOT proof of authentic human approval and does not enable gameplay.
   Humans must compare exact versions against signed review/source records. */
(function (root) {
  "use strict";

  var slots = Object.freeze([
    Object.freeze({ id: "spanish-polo", period: "spanish-colonial", theme: "Polo y Servicios" }),
    Object.freeze({ id: "american-education", period: "american-colonial", theme: "Education Under American Rule" }),
    Object.freeze({ id: "japanese-daily-life", period: "japanese-occupation", theme: "Daily Life During the Japanese Occupation" })
  ]);

  function createRegistry(scenarios, approvals) {
    var validation = root.HistoryaScenarioValidation;
    if (!validation || !Array.isArray(scenarios) || !Array.isArray(approvals)) {
      throw new Error("Hindi mabasa ang talaan ng mga kabanata.");
    }

    function getSlot(id) {
      return slots.find(function (slot) { return slot.id === id; });
    }

    function inspect(id) {
      var slot = getSlot(id);
      var result = { slot: slot || null, status: "INVALID", content: null, errors: [], warnings: [] };
      if (!slot) {
        result.errors.push({ code: "UNKNOWN_SCENARIO", field: "id" });
        return result;
      }
      // Recheck at every chapter entry, including changes made after startup.
      var matches = scenarios.filter(function (item) { return validation.isRecord(item) && item.id === id; });
      if (matches.length === 0) { result.status = "MISSING"; return result; }
      if (matches.length > 1) {
        result.errors.push({ code: "DUPLICATE_SCENARIO", field: "id" });
        return result;
      }
      var content = matches[0];
      var checked = validation.validate(content, slot);
      result.errors = checked.errors;
      result.warnings = checked.warnings;
      if (!checked.valid) { return result; }
      result.status = "AWAITING_APPROVAL";
      if (content.review.status !== "APPROVED_FOR_RELEASE") { return result; }

      var records = approvals.filter(function (entry) {
        return validation.isRecord(entry) && entry.scenarioId === id;
      });
      if (records.length === 0) { return result; }
      if (records.length !== 1) {
        result.status = "INVALID";
        result.errors.push({ code: "DUPLICATE_APPROVAL", field: "approvals" });
        return result;
      }
      var record = records[0];
      var fields = ["contentVersion", "approvalReference", "reviewer", "reviewDate"];
      if (!fields.every(function (field) {
        return validation.hasText(record[field]) && record[field] === content.review[field];
      }) || !validation.isDate(record.reviewDate)) {
        result.status = "INVALID";
        result.errors.push({ code: "APPROVAL_VERSION_MISMATCH", field: "review" });
        return result;
      }
      result.status = "AVAILABLE";
      result.content = content;
      return result;
    }

    function list() { return slots.map(function (slot) { return inspect(slot.id); }); }

    function issues() {
      var found = [];
      Array.from(scenarios).forEach(function (item) {
        if (!validation.isRecord(item) || !getSlot(item.id)) {
          found.push({ code: "UNKNOWN_SCENARIO", field: "id" });
        }
      });
      Array.from(approvals).forEach(function (item) {
        if (!validation.isRecord(item) || !getSlot(item.scenarioId)) {
          found.push({ code: "UNKNOWN_APPROVAL_SCENARIO", field: "approvals.scenarioId" });
        }
      });
      return found;
    }

    return Object.freeze({ get: inspect, list: list, issues: issues });
  }

  root.HistoryaScenarios = Object.freeze({ slots: slots, createRegistry: createRegistry });
})(window);
