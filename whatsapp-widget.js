/*!
 * whatsapp-widget.js v1.0.0
 * A dependency-free, embeddable "WhatsApp Enquiry" floating button + pre-chat
 * popup for any website. Drop in a single <script> tag — no build step,
 * no framework required.
 *
 * Repo:    https://github.com/<your-username>/whatsapp-enquiry-widget
 * License: MIT
 */
(function (global) {
  "use strict";

  var DEFAULTS = {
    phone: "",                 // required: full number with country code, digits only, e.g. "919953223647"
    name: "Chat with us",      // display name in the popup header
    avatarUrl: "",             // optional circular avatar image in the popup header
    greeting: "Hi there! 👋 How can we help you today?",
    message: "Hi, I have a question.", // pre-filled text sent to WhatsApp on click
    position: "right",         // "right" | "left"
    color: "#25D366",          // button + accent color
    showPopup: true,           // show the pre-chat greeting bubble automatically
    popupDelay: 2500,          // ms before the greeting bubble auto-opens (0 disables auto-open)
    departments: [],           // optional: [{label:"Sales", phone:"91...", message:"..."}, ...]
    zIndex: 999999
  };

  function qs(sel, ctx) { return (ctx || document).querySelector(sel); }

  function buildWaLink(phone, message) {
    var base = "https://wa.me/" + encodeURIComponent(phone);
    return message ? base + "?text=" + encodeURIComponent(message) : base;
  }

  function injectStyles(cfg) {
    if (qs("#waw-styles")) return;
    var side = cfg.position === "left" ? "left" : "right";
    var css = [
      ".waw-fab{position:fixed;" + side + ":24px;bottom:24px;width:58px;height:58px;",
      "border-radius:50%;background:" + cfg.color + ";display:flex;align-items:center;",
      "justify-content:center;box-shadow:0 10px 24px rgba(0,0,0,.25);cursor:pointer;",
      "border:none;z-index:" + cfg.zIndex + ";transition:transform .2s ease}",
      ".waw-fab:hover{transform:scale(1.08)}",
      ".waw-fab svg{width:30px;height:30px}",
      "@media (prefers-reduced-motion: reduce){.waw-fab{transition:none}.waw-fab:hover{transform:none}}",
      ".waw-pulse{animation:waw-pulse 1.8s ease-out 3}",
      "@keyframes waw-pulse{0%{box-shadow:0 0 0 0 rgba(37,211,102,.55)}100%{box-shadow:0 0 0 18px rgba(37,211,102,0)}}",
      ".waw-popup{position:fixed;" + side + ":24px;bottom:94px;width:290px;max-width:calc(100vw - 48px);",
      "background:#fff;border-radius:16px;box-shadow:0 14px 36px rgba(0,0,0,.2);overflow:hidden;",
      "font-family:-apple-system,Segoe UI,Roboto,Inter,sans-serif;z-index:" + cfg.zIndex + ";",
      "opacity:0;transform:translateY(12px);pointer-events:none;transition:opacity .25s ease,transform .25s ease}",
      ".waw-popup.waw-open{opacity:1;transform:translateY(0);pointer-events:auto}",
      ".waw-popup-head{background:" + cfg.color + ";color:#fff;padding:14px 16px;display:flex;",
      "align-items:center;gap:10px;position:relative}",
      ".waw-popup-head img{width:34px;height:34px;border-radius:50%;object-fit:cover;background:#fff}",
      ".waw-popup-head strong{font-size:14px}",
      ".waw-popup-head span{display:block;font-size:11px;opacity:.85}",
      ".waw-close{position:absolute;top:8px;right:10px;background:none;border:none;color:#fff;",
      "font-size:18px;cursor:pointer;line-height:1;opacity:.85}",
      ".waw-close:hover{opacity:1}",
      ".waw-popup-body{padding:14px 16px;background:#ECE5DD}",
      ".waw-bubble{background:#fff;border-radius:10px;padding:10px 12px;font-size:13px;",
      "color:#222;line-height:1.4;box-shadow:0 1px 1px rgba(0,0,0,.08)}",
      ".waw-dept{display:block;width:100%;text-align:left;background:#fff;border:1px solid #ddd;",
      "border-radius:10px;padding:10px 12px;margin-top:8px;font-size:13px;cursor:pointer;",
      "transition:background .15s}",
      ".waw-dept:hover{background:#f5f5f5}",
      ".waw-cta{display:block;width:100%;margin-top:12px;background:" + cfg.color + ";color:#fff;",
      "border:none;border-radius:24px;padding:10px 14px;font-size:13px;font-weight:600;",
      "cursor:pointer;text-align:center;text-decoration:none}",
      "@media (max-width:420px){.waw-popup{right:12px;left:12px;width:auto}}"
    ].join("");
    var style = document.createElement("style");
    style.id = "waw-styles";
    style.textContent = css;
    document.head.appendChild(style);
  }

  var WA_ICON = '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5.1-1.3A10 10 0 1012 2zm5.8 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.6-.6-2.8-1.2-4.6-4-4.8-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.4.7-.4h.5c.2 0 .4 0 .6.4.2.5.7 1.8.8 1.9.1.2.1.3 0 .5-.1.2-.1.3-.3.5l-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1.2-.2.7-.8.9-1.1.2-.3.4-.2.6-.1l1.7.8c.2.1.4.2.4.4.1.2.1.8-.1 1.4z"/></svg>';

  function render(cfg) {
    injectStyles(cfg);

    var fab = document.createElement("button");
    fab.className = "waw-fab waw-pulse";
    fab.setAttribute("aria-label", "Chat on WhatsApp");
    fab.innerHTML = WA_ICON;

    var popup = document.createElement("div");
    popup.className = "waw-popup";
    popup.setAttribute("role", "dialog");
    popup.setAttribute("aria-label", cfg.name);

    var deptHtml = "";
    if (cfg.departments && cfg.departments.length) {
      cfg.departments.forEach(function (d, i) {
        deptHtml +=
          '<button class="waw-dept" data-idx="' + i + '">' +
          (d.label || "Chat") +
          "</button>";
      });
    }

    popup.innerHTML =
      '<div class="waw-popup-head">' +
      (cfg.avatarUrl ? '<img src="' + cfg.avatarUrl + '" alt="">' : "") +
      "<div><strong>" + cfg.name + "</strong><span>Typically replies within minutes</span></div>" +
      '<button class="waw-close" aria-label="Close">&times;</button>' +
      "</div>" +
      '<div class="waw-popup-body">' +
      '<div class="waw-bubble">' + cfg.greeting + "</div>" +
      deptHtml +
      (cfg.departments && cfg.departments.length
        ? ""
        : '<a class="waw-cta" target="_blank" rel="noopener" href="' +
          buildWaLink(cfg.phone, cfg.message) +
          '">Start Chat</a>') +
      "</div>";

    document.body.appendChild(fab);
    document.body.appendChild(popup);

    function open() { popup.classList.add("waw-open"); }
    function close() { popup.classList.remove("waw-open"); }
    function toggle() { popup.classList.toggle("waw-open"); }

    fab.addEventListener("click", function () {
      if (cfg.showPopup) { toggle(); }
      else { window.open(buildWaLink(cfg.phone, cfg.message), "_blank", "noopener"); }
    });

    popup.querySelector(".waw-close").addEventListener("click", close);

    popup.querySelectorAll(".waw-dept").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var d = cfg.departments[parseInt(btn.getAttribute("data-idx"), 10)];
        window.open(buildWaLink(d.phone || cfg.phone, d.message || cfg.message), "_blank", "noopener");
      });
    });

    if (cfg.showPopup && cfg.popupDelay >= 0) {
      setTimeout(open, cfg.popupDelay);
    }

    setTimeout(function () { fab.classList.remove("waw-pulse"); }, 6000);

    return { open: open, close: close, toggle: toggle, el: { fab: fab, popup: popup } };
  }

  function init(userConfig) {
    var cfg = Object.assign({}, DEFAULTS, userConfig || {});
    if (!cfg.phone) {
      console.warn("[whatsapp-widget] A phone number is required (cfg.phone). Widget not rendered.");
      return null;
    }
    if (document.body) return render(cfg);
    var instance = null;
    document.addEventListener("DOMContentLoaded", function () { instance = render(cfg); });
    return { get: function () { return instance; } };
  }

  function autoInitFromScriptTag() {
    var script = document.currentScript;
    if (!script || !script.dataset || !script.dataset.phone) return;
    var ds = script.dataset;
    init({
      phone: ds.phone,
      name: ds.name,
      avatarUrl: ds.avatar,
      greeting: ds.greeting,
      message: ds.message,
      position: ds.position,
      color: ds.color,
      showPopup: ds.showPopup !== "false",
      popupDelay: ds.delay ? parseInt(ds.delay, 10) : DEFAULTS.popupDelay
    });
  }

  global.WhatsAppWidget = { init: init, DEFAULTS: DEFAULTS };
  autoInitFromScriptTag();
})(typeof window !== "undefined" ? window : this);
