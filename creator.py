import os
import tempfile
import webbrowser
from pathlib import Path
from html import escape

# =====================================
# VGBench Creator Printer
# Python + Chrome + HTML
# =====================================

CREATOR = "VGBench IO Project Leader"
PROJECT = "VGBench IO Project"
METHOD = "Bluetooth Printer"

html = f"""<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>作成者情報 - {escape(PROJECT)}</title>
<style>
    body {{
        font-family: Arial, "Meiryo", sans-serif;
        margin: 40px;
        color: #111;
    }}
    .card {{
        border: 2px solid #222;
        padding: 24px;
        max-width: 600px;
    }}
    h1 {{
        border-bottom: 2px solid #222;
        padding-bottom: 10px;
    }}
    .creator {{
        font-size: 28px;
        font-weight: bold;
    }}
    @media print {{
        .no-print {{ display: none; }}
    }}
</style>
</head>
<body>
    <div class="card">
        <h1>作成者情報</h1>
        <p>プロジェクト：{escape(PROJECT)}</p>
        <p>作成者：</p>
        <p class="creator">{escape(CREATOR)}</p>
        <p>印刷方式：{escape(METHOD)}</p>
        <p>作成日：2026-10-10</p>
        <hr>
        <p>Created by {escape(CREATOR)}</p>
    </div>

    <p class="no-print">
        印刷するには Ctrl + P を押してください。
    </p>
</body>
</html>
"""

output = Path(tempfile.gettempdir()) / "creator_print.html"
output.write_text(html, encoding="utf-8")

webbrowser.open(output.resolve().as_uri())

print("作成者情報を生成しました。")
print(f"作成者: {CREATOR}")
print(f"HTML: {output}")
print("Chromeで開いたら Ctrl + P で印刷してください。")
