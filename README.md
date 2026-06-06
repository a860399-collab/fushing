# 福盛科技網站 GitHub Pages 專案

這個資料夾是福盛科技網站的 GitHub Pages 版本來源。

## 主要檔案

- `index.html` - 中文首頁
- `en.html` - 英文頁面
- `assets/` - 網站圖片與素材
- `sitemap.xml` - sitemap
- `.nojekyll` - 讓 GitHub Pages 直接部署靜態檔案
- `tests/pages-check.ps1` - 本機檢查腳本

## 本機檢查

在這個資料夾執行：

```powershell
powershell -ExecutionPolicy Bypass -File tests\pages-check.ps1
```

## GitHub Pages 設定

1. 將此資料夾推送到 GitHub repository 的 `main` 分支。
2. 到 GitHub repository 的 **Settings > Pages**。
3. Source 選 **Deploy from a branch**。
4. Branch 選 **main**，資料夾選 **/root**。
5. 儲存後等待 GitHub Pages 發布。

發布後網址通常會是：

```text
https://<github-user>.github.io/<repository-name>/
```

如果 repository 名稱是 `<github-user>.github.io`，網址會是：

```text
https://<github-user>.github.io/
```
