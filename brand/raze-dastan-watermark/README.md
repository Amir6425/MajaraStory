# واترمارک یوتیوب — Raze.Dastan

| فایل | اندازه | کاربرد |
|---|---|---|
| `raze-dastan-watermark-youtube-150.png` | 150×150 | آپلود در یوتیوب (Branding → Video watermark) |
| `raze-dastan-watermark-600.png` | 600×600 | نسخه‌ی باکیفیت همون طرح |
| `raze-dastan-watermark-wide-1200x300.png` | 1200×300 | نسخه‌ی افقی برای گذاشتن روی خود ویدیو |

پس‌زمینه شفافه؛ طرح سفیده و یه سایه‌ی تیره‌ی نرم داره که روی هر تصویری خونده بشه.

**گذاشتن روی یوتیوب:** YouTube Studio → Customization → Branding → Video watermark → Upload
فایل ۱۵۰×۱۵۰ رو انتخاب کن. زمان نمایش: «End of video»، «Custom start time» یا «Entire video».
یوتیوب خودش واترمارک رو گوشه‌ی پایین-راست ویدیو می‌ذاره.

**گذاشتن روی خود ویدیو با ffmpeg** (نسخه‌ی افقی، عرض ۳۰۰، گوشه‌ی بالا-راست، ۷۰٪ شفافیت):
```
ffmpeg -i in.mp4 -i raze-dastan-watermark-wide-1200x300.png -filter_complex "[1]scale=300:-1,format=rgba,colorchannelmixer=aa=0.7[w];[0][w]overlay=W-w-40:40" -c:a copy out.mp4
```
