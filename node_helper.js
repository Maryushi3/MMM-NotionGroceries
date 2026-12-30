const NodeHelper = require("node_helper");
const { Client } = require("@notionhq/client");

module.exports = NodeHelper.create({
  socketNotificationReceived: async function(notification, payload) {
    if (notification === "FETCH_NOTION_DATA") {
      const notion = new Client({ auth: payload.token || process.env.NOTION_TOKEN });
      try {
        const response = await notion.blocks.children.list({ block_id: payload.pageId });
        
        let categories = {};
        let currentCategory = "General"; 

        response.results.forEach(block => {
          const type = block.type;
          if (type.includes("heading")) {
            currentCategory = block[type].rich_text[0]?.plain_text || "General";
            categories[currentCategory] = [];
          } else if (["to_do", "bulleted_list_item", "numbered_list_item"].includes(type)) {
            const text = block[type].rich_text.map(part => part.plain_text).join("");
            const isChecked = type === "to_do" && block.to_do.checked;
            if (text && (payload.showChecked || !isChecked)) {
              const formattedText = isChecked ? `<del>${text}</del>` : text;
              if (!categories[currentCategory]) categories[currentCategory] = [];
              categories[currentCategory].push(formattedText);
            }
          }
        });

        // A heading with nothing left under it is not worth a line
        categories = Object.fromEntries(Object.entries(categories).filter(([, items]) => items.length));

        // Send back the data AND the pageId so the frontend knows who this is for
        this.sendSocketNotification("NOTION_DATA_READY", {
          pageId: payload.pageId,
          categories: categories
        });
      } catch (error) {
        console.error("Notion Error:", error);
      }
    }
  }
});

