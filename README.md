# Google Search Extra Buttons

**English** | [繁體中文](README.zh-TW.md)

![Version](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Fsimonkq1%2FGoogle-Search-Extra-Buttons%2Fmaster%2FGoogle%2520Search%2520Extra%2520Buttons.user.js&search=%2F%2F%5Cs*%40version%5Cs%2B%28%5CS%2B%29&replace=%241&label=version&color=09675d)
![Tampermonkey](https://img.shields.io/badge/userscript-Tampermonkey-333333)
![Chrome and Firefox](https://img.shields.io/badge/browsers-Chrome%20%7C%20Firefox-2864b4)

Add a compact toolbar below the Google search box. Find a PDF, limit results to a favorite site, or search the past three days without opening Google's Tools menu.

**[Install Userscript](https://raw.githubusercontent.com/simonkq1/Google-Search-Extra-Buttons/master/Google%20Search%20Extra%20Buttons.user.js)** · [Installation instructions](#installation)

## Features

- Combine time, site, and file type filters using the text currently in the search box.
- Reuse your last time interval for each unit on regular Google Search.
- Toggle black-and-white results and choose image formats on Google Images.
- Match Google's light or dark theme and wrap the toolbar on narrow screens.
- Save preferences in Tampermonkey and use its automatic update checks.

## Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/) for Chrome or Firefox and enable it. If prompted, allow the extension to run userscripts.
2. Select **[Install Userscript](https://raw.githubusercontent.com/simonkq1/Google-Search-Extra-Buttons/master/Google%20Search%20Extra%20Buttons.user.js)** and review the script in Tampermonkey.
3. Choose **Install**, then open [Google Search](https://www.google.com/) or reload an existing search tab.

## Usage

Enter a query before choosing a filter. Click a shortcut to use its displayed value, or hover over it to see more choices. With a shortcut focused, press **↓** to open its menu and **Esc** to close it.

| Button | Action | Menu options |
| --- | --- | --- |
| **PDF** | Search for PDF files | Choose another format, such as DOC, XLS, or PPT. Select **More formats** for the full list. |
| **Site** | Open your site list | Pick a domain to limit the search to that site. |
| **1D** | Past 24 hours | 1–13 days |
| **1W** | Past week | 1–14 weeks |
| **1M** | Past month | 1–20 months |
| **1Y** | Past year | 1–15 years |
| **1H** | Past hour | 1–23 hours |
| **B/W** | Toggle black-and-white images | Choose an image format, such as SVG, JPG, or PNG. |

The table shows the full time ranges. **Shorter time menus** is on by default. On Google Images, **B/W** replaces **PDF**, the hourly shortcut is hidden, and the other time shortcuts use one day, week, month, or year.

### Examples

- **Find recent issues on GitHub.** Enter `Firefox rendering bug`, open **Site**, and select `github.com`. On the results page, hover over **1D** and choose three days. The shortcut now reads **3D**.
- **Find a PDF manual.** Enter `camera user manual` and click **PDF**. The search becomes `camera user manual filetype:pdf`.
- **Find monochrome photos.** Search for `Taipei skyline` on Google Images. Click **B/W** to show black-and-white results. Click it again to remove the color restriction.

To clear just one filter, choose **Any time**, **All sites**, or **All file types** from the corresponding menu.

## Settings

Click the sliders icon at the end of the toolbar. Choose **Save** to apply changes or **Restore defaults** to reset all preferences, including remembered time intervals.

| Setting | Behavior |
| --- | --- |
| **Language** | **Auto** follows the page language. Choose English, Traditional Chinese, Russian, French, German, Spanish, or English without hints. |
| **Sites** | Enter one site per line. The defaults are `reddit.com`, `x.com`, and `github.com`. Clear the list to hide **Site**. |
| **Shorter time menus** | Turn this off to show every interval in the table above. |
| **Button color** | Choose Mint (default), Blue, Purple, Pink, Red, Orange, Amber, Green, Sky Blue, or Gray. The swatch previews the selection. Choose **Save** to apply it. |
| **Show file type / B&W** | Show or hide the file type and image color shortcut. |

## Compatibility

Designed for desktop Chrome and Firefox with Tampermonkey. The toolbar appears on the Google and Google Images homepages and supported search results pages. Available filters can vary by search mode and Google layout.

## Updates

With automatic updates enabled, Tampermonkey checks the script on this repository's `master` branch for a newer version. To update manually, open the **[Install Userscript](https://raw.githubusercontent.com/simonkq1/Google-Search-Extra-Buttons/master/Google%20Search%20Extra%20Buttons.user.js)** link again and review the update in Tampermonkey.

## Credits

Based on Google Search Extra Buttons version `46.2022.9.9` by [spmbt](https://github.com/spmbt). This version is maintained by [simonkq1](https://github.com/simonkq1).
