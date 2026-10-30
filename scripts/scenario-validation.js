/* TASK-004 structural checks only: these do NOT establish historical truth,
   curricular suitability, source quality, licensing rights or human approval.

   Content contract (plain bundled JavaScript objects):
   schemaVersion: 1, id, period, theme, title, objective, historicalScope, curriculum,
   introduction, dialogue[], decisions[1], consequences[3], history, sources[],
   reflection, review, optional assets[]. See tests for SYNTHETIC examples only.
   review = {status, contentVersion, approvalReference}; drafts use null for
   approvalReference. APPROVED_FOR_RELEASE also needs reviewer and reviewDate.
   Actual approval records must be checked by humans before release. */
(function (root) {
  "use strict";

  function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function hasText(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function isId(value) {
    return typeof value === "string" && /^[a-z][a-z0-9-]*$/.test(value);
  }

  function isDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) { return false; }
    var date = new Date(value + "T00:00:00Z");
    return !isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }

  function isLocalPath(value) {
    if (!hasText(value) || value !== value.trim()) { return false; }
    // A missing optional path is a warning; a supplied path must stay local.
    // Reject encoded traversal, drive letters, schemes and absolute paths.
    return !/[:\\%?#\u0000-\u001f]/.test(value) && value.charAt(0) !== "/" &&
      value.split("/").every(function (part) { return part !== ".." && part !== ""; });
  }

  function validate(content, slot) {
    var errors = [];
    var warnings = [];

    function fail(code, field) { errors.push({ code: code, field: field }); }
    function text(value, field) {
      if (!hasText(value)) { fail("REQUIRED_TEXT", field); }
    }
    function record(value, field) {
      if (!isRecord(value)) { fail("REQUIRED_OBJECT", field); return false; }
      return true;
    }
    function uniqueId(value, seen, field) {
      if (!isId(value)) { fail("INVALID_ID", field); return false; }
      if (seen.has(value)) { fail("DUPLICATE_ID", field); return false; }
      seen.add(value);
      return true;
    }

    if (!record(content, "scenario") || !isRecord(slot)) {
      if (!isRecord(slot)) { fail("UNKNOWN_SCENARIO", "id"); }
      return { valid: false, errors: errors, warnings: warnings };
    }
    if (content.schemaVersion !== 1) { fail("UNSUPPORTED_SCHEMA_VERSION", "schemaVersion"); }
    ["id", "period", "theme"].forEach(function (field) {
      if (content[field] !== slot[field]) { fail("SLOT_MISMATCH", field); }
    });
    ["title", "objective", "historicalScope", "introduction", "reflection"].forEach(function (field) {
      text(content[field], field);
    });

    if (record(content.curriculum, "curriculum")) {
      var curriculum = content.curriculum;
      if (!hasText(curriculum.reference) && !hasText(curriculum.supplementaryJustification)) {
        fail("CURRICULUM_REQUIRED", "curriculum");
      }
      ["reference", "supplementaryJustification"].forEach(function (field) {
        if (curriculum[field] !== undefined && !hasText(curriculum[field])) {
          fail("REQUIRED_TEXT", "curriculum." + field);
        }
      });
    }

    var assetIds = new Set();
    if (content.assets !== undefined && !Array.isArray(content.assets)) {
      fail("REQUIRED_ARRAY", "assets");
    }
    if (Array.isArray(content.assets)) {
      Array.from(content.assets).forEach(function (asset, index) {
        var field = "assets[" + index + "]";
        if (!record(asset, field)) { return; }
        uniqueId(asset.id, assetIds, field + ".id");
        if (typeof asset.alt !== "string") { fail("ALT_REQUIRED", field + ".alt"); }
        if (asset.path === undefined || asset.path === null || asset.path === "") {
          warnings.push({ code: "OPTIONAL_MEDIA_MISSING", field: field + ".path" });
        } else if (!isLocalPath(asset.path)) {
          fail("NONLOCAL_ASSET_PATH", field + ".path");
        }
        if (record(asset.credit, field + ".credit")) {
          ["creator", "source", "license"].forEach(function (key) {
            text(asset.credit[key], field + ".credit." + key);
          });
        }
      });
    }
    if (!Array.isArray(content.dialogue) || content.dialogue.length === 0) {
      fail("DIALOGUE_REQUIRED", "dialogue");
    } else {
      var dialogueIds = new Set();
      Array.from(content.dialogue).forEach(function (slide, index) {
        var field = "dialogue[" + index + "]";
        if (!record(slide, field)) { return; }
        uniqueId(slide.id, dialogueIds, field + ".id");
        text(slide.speaker, field + ".speaker");
        text(slide.text, field + ".text");
        // TASK-005: independent optional background/portrait references.
        ["assetId", "backgroundAssetId", "portraitAssetId"].forEach(function (key) {
          if (slide[key] === undefined || slide[key] === null) { return; }
          if (!isId(slide[key])) { fail("INVALID_ID", field + "." + key); }
          else if (!assetIds.has(slide[key])) {
            warnings.push({ code: "OPTIONAL_MEDIA_MISSING", field: field + "." + key });
          }
        });
      });
    }

    var choiceIds = new Set();
    if (!Array.isArray(content.decisions) || content.decisions.length !== 1) {
      fail("ONE_DECISION_REQUIRED", "decisions");
    } else if (record(content.decisions[0], "decisions[0]")) {
      var decision = content.decisions[0];
      if (!isId(decision.id)) { fail("INVALID_ID", "decisions[0].id"); }
      text(decision.prompt, "decisions[0].prompt");
      if (!Array.isArray(decision.choices) || decision.choices.length !== 3) {
        fail("THREE_CHOICES_REQUIRED", "decisions[0].choices");
      }
      if (Array.isArray(decision.choices)) {
        Array.from(decision.choices).forEach(function (choice, index) {
          var field = "decisions[0].choices[" + index + "]";
          if (!record(choice, field)) { return; }
          uniqueId(choice.id, choiceIds, field + ".id");
          text(choice.text, field + ".text");
        });
      }
    }
    var mappedChoices = new Set();
    var outcomeTexts = new Set();
    if (!Array.isArray(content.consequences) || content.consequences.length !== 3) {
      fail("THREE_CONSEQUENCES_REQUIRED", "consequences");
    }
    if (Array.isArray(content.consequences)) {
      Array.from(content.consequences).forEach(function (outcome, index) {
        var field = "consequences[" + index + "]";
        if (!record(outcome, field)) { return; }
        uniqueId(outcome.choiceId, mappedChoices, field + ".choiceId");
        if (!choiceIds.has(outcome.choiceId)) { fail("ORPHAN_CONSEQUENCE", field + ".choiceId"); }
        text(outcome.text, field + ".text");
        if (hasText(outcome.text)) {
          var normalized = outcome.text.trim().replace(/\s+/g, " ").toLowerCase();
          if (outcomeTexts.has(normalized)) { fail("DUPLICATE_CONSEQUENCE", field + ".text"); }
          outcomeTexts.add(normalized);
        }
        if (outcome.hypothetical !== true) { fail("HYPOTHETICAL_REQUIRED", field); }
      });
    }
    choiceIds.forEach(function (id) {
      if (!mappedChoices.has(id)) { fail("MISSING_CONSEQUENCE", "choice:" + id); }
    });

    var sourceIds = new Set();
    if (!Array.isArray(content.sources) || content.sources.length === 0) {
      fail("SOURCES_REQUIRED", "sources");
    } else {
      Array.from(content.sources).forEach(function (source, index) {
        var field = "sources[" + index + "]";
        if (!record(source, field)) { return; }
        uniqueId(source.id, sourceIds, field + ".id");
        ["title", "author", "date", "publisher", "locator"].forEach(function (key) {
          text(source[key], field + "." + key);
        });
        if (source.url !== undefined && (typeof source.url !== "string" || !/^https?:\/\/\S+$/.test(source.url))) {
          fail("INVALID_SOURCE_URL", field + ".url");
        }
      });
    }
    if (record(content.history, "history")) {
      text(content.history.text, "history.text");
      if (!Array.isArray(content.history.sourceIds) || content.history.sourceIds.length === 0) {
        fail("HISTORY_SOURCES_REQUIRED", "history.sourceIds");
      } else {
        var citedIds = new Set();
        Array.from(content.history.sourceIds).forEach(function (id) {
          uniqueId(id, citedIds, "history.sourceIds");
          if (!sourceIds.has(id)) { fail("UNKNOWN_SOURCE", "history.sourceIds"); }
        });
      }
    }

    if (record(content.review, "review")) {
      var review = content.review;
      if (["DRAFT", "NEEDS_REVIEW", "APPROVED_FOR_RELEASE"].indexOf(review.status) === -1) {
        fail("INVALID_REVIEW_STATE", "review.status");
      }
      text(review.contentVersion, "review.contentVersion");
      if (review.approvalReference !== null && !hasText(review.approvalReference)) {
        fail("APPROVAL_REFERENCE_REQUIRED", "review.approvalReference");
      }
      if (review.status === "APPROVED_FOR_RELEASE") {
        text(review.approvalReference, "review.approvalReference");
        text(review.reviewer, "review.reviewer");
        if (!isDate(review.reviewDate)) { fail("INVALID_REVIEW_DATE", "review.reviewDate"); }
      }
    }

    return { valid: errors.length === 0, errors: errors, warnings: warnings };
  }

  root.HistoryaScenarioValidation = Object.freeze({
    validate: validate, isRecord: isRecord, hasText: hasText, isDate: isDate, isLocalPath: isLocalPath
  });
})(window);
