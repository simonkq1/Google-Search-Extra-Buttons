# Google Search Extra Buttons

[English](README.md) | **繁體中文**

![版本](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Fsimonkq1%2FGoogle-Search-Extra-Buttons%2Fmaster%2FGoogle%2520Search%2520Extra%2520Buttons.user.js&search=%2F%2F%5Cs*%40version%5Cs%2B%28%5CS%2B%29&replace=%241&label=version&color=09675d)
![Tampermonkey](https://img.shields.io/badge/userscript-Tampermonkey-333333)
![Chrome 與 Firefox](https://img.shields.io/badge/browsers-Chrome%20%7C%20Firefox-2864b4)

在 Google 搜尋框下方加入一排快捷按鈕。想找 PDF、只搜尋常用網站，或查看過去三天的結果，都能直接操作，省去開啟 Google「工具」選單的步驟。

**[安裝使用者腳本](https://raw.githubusercontent.com/simonkq1/Google-Search-Extra-Buttons/master/Google%20Search%20Extra%20Buttons.user.js)** · [安裝說明](#安裝方式)

## 功能特色

- 使用搜尋框中目前的關鍵字，同時套用時間、網站和檔案類型篩選條件。
- 在一般 Google 搜尋中，分別記住每個時間單位上次選用的數值。
- 在 Google 圖片搜尋中切換黑白篩選，或指定圖片格式。
- 配合 Google 的淺色或深色主題顯示，視窗較窄時按鈕會自動換行。
- 透過 Tampermonkey 儲存偏好設定並自動檢查更新。

## 安裝方式

1. 在 Chrome 或 Firefox 安裝並啟用 [Tampermonkey](https://www.tampermonkey.net/)。若瀏覽器顯示權限提示，請允許擴充功能執行使用者腳本。
2. 點選「**[安裝使用者腳本](https://raw.githubusercontent.com/simonkq1/Google-Search-Extra-Buttons/master/Google%20Search%20Extra%20Buttons.user.js)**」，在 Tampermonkey 中檢視腳本內容。
3. 點選「**安裝**」，接著開啟 [Google 搜尋](https://www.google.com/)，或重新整理已開啟的搜尋分頁。

## 使用方式

先輸入關鍵字，再選擇篩選條件。點選快捷按鈕即可套用按鈕上顯示的值，將滑鼠游標移到按鈕上則可查看更多選項。使用鍵盤時，將焦點移到按鈕後，按 **↓** 開啟選單，按 **Esc** 關閉。

| 按鈕 | 功能 | 選單選項 |
| --- | --- | --- |
| **PDF** | 搜尋 PDF 檔案 | 可改選 DOC、XLS、PPT 等格式。點選「**更多格式**」可查看完整清單。 |
| **Site** | 開啟網站清單 | 選擇網域，將搜尋範圍限定在該網站。 |
| **1D** | 過去 24 小時 | 1–13 天 |
| **1W** | 過去 1 週 | 1–14 週 |
| **1M** | 過去 1 個月 | 1–20 個月 |
| **1Y** | 過去 1 年 | 1–15 年 |
| **1H** | 過去 1 小時 | 1–23 小時 |
| **B/W** | 切換黑白圖片篩選 | 可選擇 SVG、JPG、PNG 等圖片格式。 |

上表列出完整的時間範圍。腳本預設開啟「**精簡時間選項**」，因此部分數值會隱藏。在 Google 圖片搜尋中，**B/W** 會取代 **PDF**，工具列會隱藏 **1H**，其餘時間按鈕僅提供過去 1 天、1 週、1 個月或 1 年的選項。

### 操作範例

- **查找 GitHub 上最近的問題回報。** 輸入 `Firefox rendering bug`，開啟 **Site** 並選擇 `github.com`。在搜尋結果頁將滑鼠游標移到 **1D** 上，選擇「過去 3 天」。按鈕會變成 **3D**，下次可直接點選。
- **搜尋 PDF 版說明書。** 輸入 `相機使用說明書`，點選 **PDF**，搜尋內容就會變成 `相機使用說明書 filetype:pdf`。
- **尋找黑白照片。** 在 Google 圖片搜尋輸入 `台北天際線`，點選 **B/W** 即可只顯示黑白圖片。再點一次即可取消顏色限制。

若只想取消其中一項篩選條件，請在對應的選單中選擇「**不限時間**」、「**所有網站**」或「**不限檔案類型**」。

## 設定選項

點選工具列末端的滑桿圖示開啟設定。點選「**儲存**」套用變更，或點選「**還原預設值**」重設所有偏好設定，包括先前記住的時間範圍。

| 設定 | 說明 |
| --- | --- |
| **介面語言** | 選擇 **Auto** 可跟隨網頁語言。也可選擇英文、繁體中文、俄文、法文、德文、西班牙文，或不顯示提示的英文介面。 |
| **網站清單（每行一個）** | 每行輸入一個網站。預設為 `reddit.com`、`x.com` 和 `github.com`。清空清單即可隱藏 **Site** 按鈕。 |
| **精簡時間選項** | 關閉後即可選用上表範圍內的所有數值。 |
| **按鈕顏色** | 可選擇薄荷色（預設）、藍色、紫色、粉紅色、紅色、橘色、琥珀色、綠色、天藍色或灰色。選單旁的色塊會預覽所選顏色，按「**儲存**」後套用。 |
| **顯示檔案類型／黑白按鈕** | 顯示或隱藏一般搜尋的 **PDF** 按鈕與圖片搜尋的 **B/W** 按鈕。 |

## 相容性

本腳本適用於已安裝 Tampermonkey 的桌面版 Chrome 和 Firefox。工具列會顯示在 Google 搜尋首頁、Google 圖片搜尋首頁及支援的搜尋結果頁。可用的篩選條件會隨搜尋模式和 Google 頁面配置而異。

## 更新方式

啟用自動更新後，Tampermonkey 會檢查本專案 `master` 分支上的腳本是否有新版本。若要手動更新，請再次點選「**[安裝使用者腳本](https://raw.githubusercontent.com/simonkq1/Google-Search-Extra-Buttons/master/Google%20Search%20Extra%20Buttons.user.js)**」，並在 Tampermonkey 中檢視更新內容。

## 原作者與維護者

本版本以 [spmbt](https://github.com/spmbt) 開發的 Google Search Extra Buttons `46.2022.9.9` 版為基礎，目前由 [simonkq1](https://github.com/simonkq1) 維護。
