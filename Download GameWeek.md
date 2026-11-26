# הורדת פידים — GameWeek

חלון קטן להורדת פידי Opta של הפרמייר ליג. בוחרים מחזור, לוחצים הורדה, ו־40 קבצי JSON נשמרים בתיקייה. בלי שרת ובלי `npm run dev`.

---

## הפעלה

**דאבל־קליק** על:

`C:\Work\CURSOR\FPL_Lab\Download GameWeek.bat`

נפתח חלון בשם **הורדת פידים**.

---

## מה עושים

1. בוחרים `GameWeek1` עד `GameWeek38`.
2. לוחצים **הורד**.
3. בשורת המצב מופיע להתקדם, למשל `12/40 · Arsenal FC`.
4. בסיום מופיע הנתיב שנשמר.

ההורדה רצה ברקע. אפשר להשאיר את החלון פתוח עד שהשורה מתחלפת בנתיב.

---

## לאן זה נשמר

```
C:\Work\CURSOR\FPL_Lab\data\GameWeek7\
  EXPECTED GOALS\     20 קבצים  seasonexpectedgoals - {קבוצה}.json
  SEASONSTATS\        20 קבצים  seasonstats - {קבוצה}.json
```

המספר בסוף שם התיקייה הוא המחזור שנבחר. 20 קבוצות, שני פידים לכל קבוצה.

אם התיקייה כבר קיימת, 40 הקבצים האלה נדרסים. שאר התיקיות ב־`data` לא נמחקות.

אם קבוצה נכשלת, ההורדה נעצרת. מה שכבר נשמר נשאר, ושורת המצב מראה את השגיאה.

---

## אם החלון לא נפתח

צריך Python עם החבילה `requests`. בדיקה חד־פעמית:

```powershell
cd C:\Work\CURSOR\FPL_Lab
python -c "import requests"
```

אם חסרה החבילה:

```powershell
pip install requests
```

ואז דאבל־קליק שוב על `Download GameWeek.bat`.
