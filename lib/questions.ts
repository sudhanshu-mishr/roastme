export type Tag='list'|'night'|'delay'|'done'|'think'|'scroll'|'advice'|'chaos'|'tabs'|'snack'|'alarm'|'plan';
export type Answer={text:string;tag:Tag};
const q=(title:string, subtitle:string, options:[string,Tag][])=>({title,subtitle,options:options.map(([text,tag])=>({text,tag}))});
export const questions=[
q('How productive are you?','Be honest. We already know.',[['I make to-do lists and ignore them','list'],["I'm productive at 3 AM",'night'],['I procrastinate professionally','delay'],['I actually get things done','done']]),
q("What's your biggest talent?",'A truly competitive field.',[['Overthinking everything','think'],['Wasting perfectly good time','scroll'],['Giving advice I never follow','advice'],['Making questionable decisions','chaos']]),
q('How many tabs are open?','Your browser has filed a complaint.',[['One, obviously','done'],['All of them','tabs'],['Research for later','plan'],['I forgot what I opened','chaos']]),
q('Your alarm rings. Now what?','The daily boss fight.',[['Five more minutes','alarm'],['Already awake','done'],['Set another alarm','plan'],['Never went to sleep','night']]),
q('What is your study strategy?','Academic theatre begins.',[['Make a beautiful timetable','list'],['Start tomorrow','delay'],['Watch tutorials endlessly','tabs'],['Actually study','done']]),
q('What happens during a break?','Define temporary.',[['One short video','scroll'],['A snack expedition','snack'],['A three-hour detour','chaos'],['Back on time','done']]),
q('How do you pick a movie?','The selection is the movie.',[['Compare every review','think'],['Scroll until bedtime','scroll'],['Make a shortlist','list'],['Pick the first one','chaos']]),
q('Your weekend plan?','Ambition meets furniture.',[['Schedule every hour','plan'],['Sleep through the alarm','alarm'],['Start a new project','chaos'],['Finish an old project','done']]),
q('How do you handle a deadline?','A suspense thriller.',[['Early submission','done'],['Midnight sprint','night'],['Wait for panic','delay'],['Reorganise my notes','list']]),
q('Your favourite browser activity?','The internet remembers.',[['Open another tab','tabs'],['Watch endless clips','scroll'],['Research a tiny decision','think'],['Find recipes','snack']]),
q('A friend asks for tips.','The expert has arrived.',[['Give a full lecture','advice'],['Make a spreadsheet','plan'],['Ask seventeen questions','think'],['Send a useful answer','done']]),
q('What is your desk like?','An archaeological site?',[['Perfectly organised','done'],['Covered in lists','list'],['Snack headquarters','snack'],['Creative chaos','chaos']]),
q('When do ideas arrive?','Timing is everything.',[['At midnight','night'],['During a task I avoid','delay'],['While watching clips','scroll'],['During scheduled work','plan']]),
q('How do you choose lunch?','A major executive decision.',[['Compare every option','think'],['Whatever snack is nearby','snack'],['Plan it yesterday','plan'],['Random choice','chaos']]),
q('Your notes app contains…','A museum of intentions.',[['Unfinished lists','list'],['Advice for everyone','advice'],['Project ideas','plan'],['Completed tasks','done']]),
q('What happens to bookmarks?','Digital storage archaeology.',[['Never opened again','tabs'],['Read tomorrow','delay'],['Sorted by topic','list'],['Used immediately','done']]),
q('Your ideal morning?','Reality may disagree.',[['Snooze marathon','alarm'],['Breakfast first','snack'],['Plan the entire day','plan'],['Morning? I work at night','night']]),
q('How do you solve a tiny problem?','No pressure whatsoever.',[['Open ten tutorials','tabs'],['Debate every outcome','think'],['Tell others how to solve it','advice'],['Try something random','chaos']]),
q('What derails your focus?','The plot thickens.',[['Notifications','scroll'],['Snack breaks','snack'],['New ideas','chaos'],['Nothing, actually','done']]),
q('Your relationship with tomorrow?','A recurring appointment.',[['Everything starts then','delay'],['Already scheduled','plan'],['I will snooze it','alarm'],['I give motivational speeches about it','advice']])];
