Module.register("MMM-NotionGroceries", {
  defaults: {
    updateInterval: 600000,
    showChecked: false, // true also shows ticked to-dos, struck through
    emptyText: "", // shown when nothing is left on the page, a list of texts takes turns every hour
  },

  getStyles: function() { return ["MMM-NotionGroceries.css"]; },

  start: function() {
    this.notionData = null; // null until the first answer, so that loading does not look like an empty list
    this.sendSocketNotification("FETCH_NOTION_DATA", this.config);
    setInterval(() => {
      this.sendSocketNotification("FETCH_NOTION_DATA", this.config);
    }, this.config.updateInterval);
  },

  getDom: function() {
    const wrapper = document.createElement("div");
    wrapper.className = "notion-container";

    if (!this.notionData) return wrapper;

    const categories = Object.entries(this.notionData);
    const emptyTexts = [this.config.emptyText].flat().filter(Boolean);
    if (!categories.length && emptyTexts.length) {
      const empty = document.createElement("div");
      empty.className = "notion-empty small dimmed";
      empty.textContent = emptyTexts[Math.floor(Date.now() / 3600000) % emptyTexts.length];
      wrapper.appendChild(empty);
    }

    for (const [category, items] of categories) {
      const section = document.createElement("div");
      section.className = "notion-section";

      // Internal Notion Headings (H2s) as sub-headers
      if (category !== "General") {
        const h = document.createElement("div");
        h.className = "category-title xsmall dimmed"; // Using native MM classes
        h.innerHTML = category;
        section.appendChild(h);
      }

      const ul = document.createElement("ul");
      items.forEach(item => {
        const li = document.createElement("li");
        li.className = "small"; // Native MM small font class
        li.innerHTML = item;
        ul.appendChild(li);
      });
      section.appendChild(ul);
      wrapper.appendChild(section);
    }
    return wrapper;
  },

  socketNotificationReceived: function(notification, payload) {
    if (notification === "NOTION_DATA_READY" && payload.pageId === this.config.pageId) {
      this.notionData = payload.categories;
      this.updateDom();
    }
  }
});
