Set WshShell = CreateObject("WScript.Shell")
' 1. الذهاب لمجلد المشروع
WshShell.CurrentDirectory = "C:\Users\Administrator\OneDrive\Desktop\dar-update-v4.1"
' 2. تشغيل السيرفر مخفي
WshShell.Run "npm run dev", 0
' 3. انتظار 3 ثواني
WScript.Sleep 3000
' 4. فتح المتصفح كـ تطبيق ملء الشاشة
WshShell.Run "cmd /c start brave --app=http://localhost:3000 --start-maximized", 0