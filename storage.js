const STORE_KEY="sscStudyAI_2026_27_v1";
function freshState(){return {achievementCoins:0,streakCoins:0,currentStreak:0,bestStreak:0,lastActivityDate:null,milestoneClaimed:false,consistencyChampion:false,dailyHistory:[],quizHistory:[],completedTopics:[],chats:{}}}
function loadState(){try{return {...freshState(),...JSON.parse(localStorage.getItem(STORE_KEY)||"{}")}}catch{return freshState()}}
let state=loadState();
function saveState(){localStorage.setItem(STORE_KEY,JSON.stringify(state));refreshHomeStats()}
function localDateKey(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`}
function daysBetween(a,b){return Math.round((new Date(b+"T12:00:00")-new Date(a+"T12:00:00"))/86400000)}
function streakStatus(){const today=localDateKey();if(!state.lastActivityDate)return 0;const diff=daysBetween(state.lastActivityDate,today);if(diff===0)return state.currentStreak;if(diff===1)return state.currentStreak;return 0}
function recordDailyAttempt(){const today=localDateKey();if(state.dailyHistory.some(x=>x.date===today))return {ok:false,message:"Today's challenge already submitted."};
 if(state.lastActivityDate===today)return {ok:false,message:"Today's streak already counted."};
 if(!state.lastActivityDate){state.currentStreak=1}
 else {const gap=daysBetween(state.lastActivityDate,today);state.currentStreak=gap===1?state.currentStreak+1:1}
 state.lastActivityDate=today;state.bestStreak=Math.max(state.bestStreak,state.currentStreak);
 state.dailyHistory.unshift({date:today,streak:state.currentStreak});
 const milestone="2027-03-16";
 if(today===milestone && state.currentStreak>=1 && state.lastActivityDate===today && state.dailyHistory.length>=1 && !state.milestoneClaimed){
   // The app checks the full date range below before awarding the milestone.
   const start=new Date("2026-12-12T12:00:00"),end=new Date("2027-03-16T12:00:00");
   let full=true;for(let d=new Date(start);d<=end;d.setDate(d.getDate()+1)){if(!state.dailyHistory.some(x=>x.date===localDateKey(d))){full=false;break}}
   if(full){state.streakCoins+=250;state.milestoneClaimed=true;state.consistencyChampion=true}
 }
 saveState();return {ok:true,message:"Daily activity recorded! Your streak increased."}}
function awardQuizCoins(correctCount,lesson){const earned=Math.max(0,Math.min(5,correctCount))*10;state.achievementCoins+=earned;state.quizHistory.unshift({date:localDateKey(),lesson,correctCount,earned});saveState();return earned}
function refreshHomeStats(){const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v};set("homeAchCoins",state.achievementCoins);set("homeStreak",streakStatus()+" 🔥");set("homeStreakCoins",state.streakCoins)}
