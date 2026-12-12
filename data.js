// Replace lesson data only after checking the AP SCERT 2026–27 official textbook.
const SUBJECTS = {
 Biology:{label:"Biological Science",desc:"Biological Science – AP SSC Class 10",branches:null,lessons:[]},
 Physics:{label:"Physical Science",desc:"Physical Science – AP SSC Class 10",branches:null,lessons:[]},
 Maths:{label:"Mathematics",desc:"Mathematics – AP SSC Class 10",branches:null,lessons:[]},
 Social:{label:"Social Studies",desc:"Choose a Social Studies branch",branches:{
  History:{lessons:[]},Geography:{lessons:[]},Civics:{lessons:[]},Economics:{lessons:[]}
 }}
};
// Add exact 2026–27 lesson titles and topics here after confirming them in the official portal.
// Example structure:
// SUBJECTS.Biology.lessons.push({title:"Exact chapter title",topics:["Topic 1","Topic 2"]});
const DAILY_QUESTIONS = [
 {lang:"English",q:'Choose the correct synonym of "brave".',opts:["Cowardly","Courageous","Careless","Quiet"],a:1},
 {lang:"Telugu",q:'"ఆనందం" అనే పదానికి సమానార్థక పదం ఏది?',opts:["దుఃఖం","సంతోషం","కోపం","భయం"],a:1},
 {lang:"Hindi",q:'"जल" का समानार्थी शब्द चुनिए।',opts:["अग्नि","पानी","वायु","धरती"],a:1},
 {lang:"English",q:'Choose the correctly spelled word.',opts:["Beautifull","Beutiful","Beautiful","Beautifal"],a:2},
 {lang:"Telugu",q:'"వెలుగు" అనే పదానికి వ్యతిరేక పదం ఏది?',opts:["కాంతి","ప్రకాశం","చీకటి","దీపం"],a:2},
 {lang:"Hindi",q:'"दिन" का विलोम शब्द क्या है?',opts:["सुबह","रात","समय","सूरज"],a:1}
];