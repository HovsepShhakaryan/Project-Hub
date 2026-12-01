'use strict';
const webpush=require('web-push');
const {VAPID_PUBLIC_KEY,VAPID_PRIVATE_KEY,VAPID_SUBJECT,PUSH_SUBSCRIPTIONS,REMINDER_KIND}=process.env;
if(!VAPID_PUBLIC_KEY||!VAPID_PRIVATE_KEY||!VAPID_SUBJECT||!PUSH_SUBSCRIPTIONS){console.error('Missing notification secrets. See README.');process.exit(1);}
webpush.setVapidDetails(VAPID_SUBJECT,VAPID_PUBLIC_KEY,VAPID_PRIVATE_KEY);
const date=new Date(Date.now()+4*3600000), idx=(date.getUTCDay()+6)%7;
const plan=[['Shop Manager','Shop Manager marketing'],['Promptframe Studio','YouTube channels 1–2'],['TuneDrop','TikTok accounts 1–3'],['Loommio','Promptframe Studio marketing'],['Swipe Book','YouTube channels 3–4'],['Joy Drive','Udemy Courses'],['Shop Manager / rotating project','Weekly review or rest']];
const kind=REMINDER_KIND||'test';let body=kind==='morning'?`10:00–12:00: ${plan[idx][0]}. Open Project Hub and start your timer.`:kind==='evening'?`23:00–01:00: ${plan[idx][1]}. Remember to log your work.`:kind==='weekly'?'Review last week’s hours and copy your weekly report to ChatGPT.':'Your Project Hub remote push notification is working.';
let subs=JSON.parse(PUSH_SUBSCRIPTIONS);if(!Array.isArray(subs))subs=[subs];
(async()=>{let failures=0;for(const sub of subs){try{await webpush.sendNotification(sub,JSON.stringify({title:'Project Hub',body,tag:'hub-'+kind}),{TTL:3600});console.log('Notification sent.');}catch(e){failures++;console.error('Push failed, HTTP status:',e.statusCode||'unknown','— remove expired subscriptions (404/410) and re-subscribe if necessary.');}}if(failures)process.exitCode=1;})();
