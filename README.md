# MMM-NotionGroceries

A [MagicMirror²](https://magicmirror.builders/) module that shows the to-dos and list items of a Notion page. Headings on the page become small section titles, ticked to-dos are hidden.

## Install

```sh
cd ~/MagicMirror/modules
git clone https://github.com/Maryushi3/MMM-NotionGroceries
cd MMM-NotionGroceries
npm install
```

Create an internal integration at [notion.so/my-integrations](https://www.notion.so/my-integrations), share the page with it, and give its token to MagicMirror as the environment variable `NOTION_TOKEN`.

```js
{
	module: "MMM-NotionGroceries",
	position: "top_right",
	header: "Groceries",
	config: {
		pageId: "the 32 characters at the end of the page's link"
	}
},
```

Use the module several times to show several pages.

## Options

| Option | Default | Meaning |
|---|---|---|
| `pageId` | none, **required** | The Notion page. |
| `token` | none | Used instead of `NOTION_TOKEN`. MagicMirror sends `config.js` to every browser that may open the mirror, so the environment variable is safer. |
| `updateInterval` | `600000` | Milliseconds between updates. |
| `showChecked` | `false` | `true` also shows ticked to-dos, struck through. |
| `emptyText` | `""` | Shown when the page has nothing (left) to do. Give a list of texts and they take turns every hour. |

Only the first 100 blocks of the page are read.
