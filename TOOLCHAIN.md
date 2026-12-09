# 本機 C++ 編譯器

GitHub 倉庫不包含 GCC 執行檔。GitHub Pages 的讀題、編輯與離線字典可直接使用；
編譯與執行需在 Windows 本機使用 Python 3 和以下工具鏈。

如果你已經有能使用的 CPE 資料夾，保留原本 `.toolchain/mingw64` 即可。
從 GitHub 取得專案的新電腦，則需將工具鏈解壓成：

```text
.toolchain/mingw64/bin/g++.exe
```

- 工具鏈：MinGW-w64 GCC 6.3.0 x86_64 POSIX SEH rev2
- 原始壓縮檔：`x86_64-6.3.0-release-posix-seh-rt_v5-rev2.7z`
- [MinGW-w64 原始下載目錄](https://sourceforge.net/projects/mingw-w64/files/Toolchains%20targetting%20Win64/Personal%20Builds/mingw-builds/6.3.0/threads-posix/seh/)
- SHA-256：`E93C3EEEB410EAD1AB04898693FE691F69A930D397455DE86313260C0AD1EAF0`

請保留工具鏈內的授權文件。配置完成後，雙擊 `啟動CPE練習.bat`，日常編譯不需要網路。
