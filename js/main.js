"use strict";

/* Active Virtual — enquiry, pricing toggle and navigation behaviour.
   No data is sent anywhere by this script: it composes a WhatsApp or
   email message in the visitor's own app, only when they tap send. */

var WHATSAPP_NUMBER = "2348134835633";
var CONTACT_EMAIL = "hello.activevirtual@gmail.com";

function buildEnquiryMessage(fields) {
  var lines = ["Hello Active Virtual, I would like to enquire about a video for my brand."];
  if (fields.name) lines.push("Name: " + fields.name);
  if (fields.brand) lines.push("Brand / company: " + fields.brand);
  if (fields.service) lines.push("Service: " + fields.service);
  if (fields.talent) lines.push("Preferred talent: " + fields.talent);
  if (fields.duration) lines.push("Video duration: " + fields.duration);
  if (fields.concept) lines.push("Cinematic concept type: " + fields.concept);
  if (fields.price) lines.push("Price shown on the website: " + fields.price);
  if (fields.details) lines.push("About the product / idea: " + fields.details);
  return lines.join("\n");
}

function whatsAppUrl(fields) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(buildEnquiryMessage(fields));
}

function emailUrl(fields) {
  var subject = "Active Virtual enquiry" + (fields.service ? " — " + fields.service : "");
  return "mailto:" + CONTACT_EMAIL +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(buildEnquiryMessage(fields));
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { buildEnquiryMessage: buildEnquiryMessage, whatsAppUrl: whatsAppUrl, emailUrl: emailUrl };
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () {
    var currency = "ngn";
    var selectedPrice = "";

    /* Mobile menu */
    var menuToggle = document.getElementById("menuToggle");
    var siteNav = document.getElementById("siteNav");
    if (menuToggle && siteNav) {
      menuToggle.addEventListener("click", function () {
        var open = siteNav.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(open));
      });
      siteNav.addEventListener("click", function (event) {
        if (event.target.tagName === "A") {
          siteNav.classList.remove("is-open");
          menuToggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    /* Currency toggle: fixed catalogue prices, NGN default */
    var ngnBtn = document.getElementById("currencyNgn");
    var usdBtn = document.getElementById("currencyUsd");
    function setCurrency(next) {
      currency = next;
      document.querySelectorAll("[data-ngn][data-usd]").forEach(function (el) {
        el.textContent = next === "usd" ? el.getAttribute("data-usd") : el.getAttribute("data-ngn");
      });
      ngnBtn.classList.toggle("is-active", next === "ngn");
      usdBtn.classList.toggle("is-active", next === "usd");
      ngnBtn.setAttribute("aria-pressed", String(next === "ngn"));
      usdBtn.setAttribute("aria-pressed", String(next === "usd"));
    }
    if (ngnBtn && usdBtn) {
      ngnBtn.addEventListener("click", function () { setCurrency("ngn"); });
      usdBtn.addEventListener("click", function () { setCurrency("usd"); });
    }

    /* Pricing tabs */
    var tabUgc = document.getElementById("tabUgc");
    var tabCinematic = document.getElementById("tabCinematic");
    var panelUgc = document.getElementById("panelUgc");
    var panelCinematic = document.getElementById("panelCinematic");
    function setTab(cinematic) {
      panelUgc.hidden = cinematic;
      panelCinematic.hidden = !cinematic;
      tabUgc.classList.toggle("is-active", !cinematic);
      tabCinematic.classList.toggle("is-active", cinematic);
      tabUgc.setAttribute("aria-pressed", String(!cinematic));
      tabCinematic.setAttribute("aria-pressed", String(cinematic));
    }
    if (tabUgc && tabCinematic) {
      tabUgc.addEventListener("click", function () { setTab(false); });
      tabCinematic.addEventListener("click", function () { setTab(true); });
    }

    /* Enquiry buttons carry their context into the form.
       Fields a button does not specify are reset, so a stale duration
       or concept from an earlier tap never leaks into a new enquiry. */
    var fieldService = document.getElementById("fieldService");
    var fieldTalent = document.getElementById("fieldTalent");
    var fieldDuration = document.getElementById("fieldDuration");
    var fieldConcept = document.getElementById("fieldConcept");
    var fieldDetails = document.getElementById("fieldDetails");

    function setSelect(select, value) {
      if (!select) return;
      select.value = "";
      if (!value) return;
      for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].value === value || select.options[i].text === value) {
          select.selectedIndex = i;
          return;
        }
      }
    }

    document.querySelectorAll(".enquire").forEach(function (button) {
      button.addEventListener("click", function () {
        setSelect(fieldService, button.getAttribute("data-service"));
        setSelect(fieldTalent, button.getAttribute("data-talent"));
        setSelect(fieldDuration, button.getAttribute("data-duration"));
        setSelect(fieldConcept, button.getAttribute("data-concept"));
        selectedPrice = currency === "usd"
          ? (button.getAttribute("data-price-usd") || "")
          : (button.getAttribute("data-price-ngn") || "");
        var summary = [];
        if (button.getAttribute("data-duration")) summary.push(button.getAttribute("data-duration"));
        if (button.getAttribute("data-service")) summary.push(button.getAttribute("data-service"));
        if (selectedPrice) summary.push("(" + selectedPrice + ")");
        if (summary.length && fieldDetails && !fieldDetails.value) {
          fieldDetails.value = "I am interested in: " + summary.join(" ") + ". ";
        }
        document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
      });
    });

    function collectFields() {
      return {
        name: document.getElementById("fieldName").value.trim(),
        brand: document.getElementById("fieldBrand").value.trim(),
        service: fieldService.value,
        talent: fieldTalent.value,
        duration: fieldDuration.value,
        concept: fieldConcept.value,
        price: selectedPrice,
        details: fieldDetails.value.trim()
      };
    }

    var sendWhatsApp = document.getElementById("sendWhatsApp");
    var sendEmail = document.getElementById("sendEmail");
    if (sendWhatsApp) {
      sendWhatsApp.addEventListener("click", function () {
        window.open(whatsAppUrl(collectFields()), "_blank", "noopener");
      });
    }
    if (sendEmail) {
      sendEmail.addEventListener("click", function () {
        window.location.href = emailUrl(collectFields());
      });
    }

    /* Moving headline: pause on touch as well as hover (CSS).
       Reduced-motion is handled in CSS (animation: none). */
    var marquee = document.getElementById("marquee");
    if (marquee) {
      marquee.addEventListener("touchstart", function () { marquee.classList.add("is-paused"); }, { passive: true });
      marquee.addEventListener("touchend", function () { marquee.classList.remove("is-paused"); }, { passive: true });
    }

    var year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
  });
}
