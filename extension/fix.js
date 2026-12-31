// Language box fix and more translations.
(() => {
  globalThis.discordILExtra = Object.assign(globalThis.discordILExtra || {}, {"Streaming Now":"משדרים עכשיו","Stream just started. Get in here!":"השידור התחיל. בואו!","Watch Stream":"צפייה בשידור","DTLS Connecting":"יוצר חיבור מאובטח","Set a channel status":"הגדרת סטטוס לערוץ","Don't show again":"לא להציג שוב","Don't ask again":"לא לשאול שוב","Video Details":"פרטי וידאו","Video Connected":"הווידאו מחובר","This channel is full.":"הערוץ הזה מלא.","Channel is full":"הערוץ מלא","You do not have permission to speak in this channel.":"אין לך הרשאה לדבר בערוץ הזה.","You sure?":"להמשיך?","This is the beginning of this server.":"זו תחילת השרת.","Push to Talk Required":"נדרשת לחיצה לדיבור","Don’t switch":"לא להחליף","Switch to Push to Talk":"מעבר ללחיצה לדיבור","View Reactions":"הצגת תגובות","Remind Me":"תזכורת","Private Profile":"פרופיל פרטי","View Profile Picture":"צפייה בתמונת הפרופיל","sent you a friend request.":"שלח/ה לך בקשת חברות.","Loading Note":"טוען הערה","No Mutual Friends":"אין חברים משותפים","Click to preview":"לחצו לתצוגה מקדימה","There are no spam requests. Here's Wumpus for now.":"אין בקשות ספאם. בינתיים, הנה Wumpus.","Report Server":"דיווח על השרת","Copy Server Info":"העתקת פרטי השרת","Suppress Highlights":"השתקת הדגשות","Mute New Events":"השתקת אירועים חדשים","Mobile Push Notifications":"התראות לנייד","Copy Server Icon Image Link":"העתקת קישור לסמל השרת","Copy Server Banner Image Link":"העתקת קישור לבאנר השרת","Are you sure you want to leave":"לעזוב את","access to your microphone":"גישה למיקרופון","in order to be able to observe input sensitivity.":"כדי לבדוק את רגישות הקלט.","Reduces background noise from your mic. Powered by":"מפחית רעשי רקע מהמיקרופון. בטכנולוגיית","Push to Talk (Limited)":"לחיצה לדיבור (מוגבל)","Advanced Voice Activity":"זיהוי קול מתקדם","Pops up preview modal every time you turn on video":"מציג תצוגה מקדימה בכל הפעלה של הווידאו","User Join":"משתמש הצטרף","User Leave":"משתמש עזב","User Moved":"משתמש הועבר","Outgoing Ring":"צלצול יוצא","Open in Theater":"פתיחה במצב תיאטרון","First in Folder":"ראשון בתיקייה","Last in Folder":"אחרון בתיקייה","PTT Activate":"הפעלת לחיצה לדיבור","PTT Deactivate":"סיום לחיצה לדיבור"});
  // The language box is a text field: its value changes without DOM events, so check before each paint.
  let on = true;
  const load = async () => { on = (await chrome.storage.local.get({ discordILEnabled: true })).discordILEnabled; };
  chrome.storage.onChanged.addListener(load);
  load();
  const inputs = document.getElementsByTagName("input");
  (function frame() {
    for (const input of inputs) {
      if (on && input.value === "English, US") { input.discordil = true; input.value = "עברית"; }
      else if (!on && input.discordil && input.value === "עברית") input.value = "English, US";
    }
    requestAnimationFrame(frame);
  })();
})();
