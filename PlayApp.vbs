Set WshShell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")

' 1. الكود ده بيعرف مكان المجلد الحالي لوحده
CurrentDirectory = fso.GetParentFolderName(WScript.ScriptFullName)
WshShell.CurrentDirectory = CurrentDirectory

' 2. تشغيل السيرفر في الخلفية
WshShell.Run "npm run dev", 0

' 3. انتظار 3 ثواني
WScript.Sleep 3000

' 4. فتح الرابط
WshShell.Run "http://localhost:5173"