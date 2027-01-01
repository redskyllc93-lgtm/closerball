// ============================================================
// CloserBall affiliate links — edit this one file to update
// every page on the site.
//
// HOW TO ACTIVATE A LINK:
// Paste your personal tracking link between the quotes after
// affiliateUrl, e.g. affiliateUrl: "https://example.com/?ref=123"
//
// While affiliateUrl is empty, visitors get the normal public
// link in fallbackUrl and no commission is earned.
// Once it is filled in, the site automatically marks the link
// as sponsored and shows an affiliate disclosure.
// ============================================================

const AFFILIATES = {
  draftTools: {
    name: "FantasyPros",
    description: "Consensus rankings, projections, and draft tools for every position.",
    button: "Visit FantasyPros",
    affiliateUrl: "", // <-- paste your FantasyPros affiliate link here
    fallbackUrl: "https://www.fantasypros.com/mlb/",
    disclosure: ""
  },
  research: {
    name: "RotoBaller",
    description: "Rankings, player news, and waiver wire advice for the whole season.",
    button: "Visit RotoBaller",
    affiliateUrl: "", // <-- paste your RotoBaller affiliate link here
    fallbackUrl: "https://www.rotoballer.com/category/mlb",
    disclosure: ""
  },
  draftSoftware: {
    name: "Fantasy Draft Tools",
    description: "Excel-based draft software for auction and snake drafts, with projections that include holds.",
    button: "See the software",
    affiliateUrl: "https://www.e-junkie.com/ecom/gb.php?cl=116394&c=ib&aff=438336", // <-- paste your Fantasy Draft Tools affiliate link here
    fallbackUrl: "https://www.fantasydrafttools.com/",
    disclosure: ""
  },
  fanGear: {
    name: "Fanatics",
    description: "Jerseys, hats, and gear for your favorite MLB team.",
    button: "Shop MLB gear",
    affiliateUrl: "", // <-- paste your Fanatics affiliate link here
    fallbackUrl: "https://www.fanatics.com/mlb",
    disclosure: ""
  }
  // To add another partner (for example Amazon), copy a block above
  // and give it a new key. Use "disclosure" for any wording a
  // partner requires.
};

// ---------------- No need to edit below this line ----------------
(function () {
  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  document.querySelectorAll("[data-affiliates]").forEach(function (box) {
    const keys = box.getAttribute("data-affiliates").split(",").map(function (k) { return k.trim(); });
    const items = keys.map(function (k) { return AFFILIATES[k]; }).filter(function (a) {
      return a && (a.affiliateUrl || a.fallbackUrl);
    });
    if (!items.length) return;

    const section = el("section", "affiliate-box");
    section.setAttribute("aria-label", "Recommended resources");
    section.appendChild(el("h3", "affiliate-title", box.getAttribute("data-title") || "Recommended Resources"));

    const paid = items.filter(function (a) { return a.affiliateUrl; });
    if (paid.length) {
      const extra = paid.map(function (a) { return a.disclosure; }).filter(Boolean).join(" ");
      section.appendChild(el("p", "affiliate-disclosure",
        "Disclosure: Links marked \"Affiliate link\" may earn CloserBall a commission at no extra cost to you. " + extra));
    }

    const grid = el("div", "affiliate-grid");
    items.forEach(function (a) {
      const isPaid = Boolean(a.affiliateUrl);
      const card = el("div", "affiliate-card");
      if (isPaid) card.appendChild(el("span", "affiliate-tag", "Affiliate link"));
      card.appendChild(el("strong", "", a.name));
      card.appendChild(el("p", "", a.description));
      const link = el("a", "affiliate-btn", a.button);
      link.href = isPaid ? a.affiliateUrl : a.fallbackUrl;
      link.target = "_blank";
      link.rel = isPaid ? "sponsored nofollow noopener" : "noopener";
      card.appendChild(link);
      grid.appendChild(card);
    });

    section.appendChild(grid);
    box.appendChild(section);
  });
})();
