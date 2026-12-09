export const LEARNING_LEVELS=['Beginner','Medium','Hard'];
export function learningLevel(topic){
 if(topic.status==='needs_syllabus_expansion')return 'Outline';
 const n=Number(topic.chapterId.split('-')[1]);
 if(['advanced','graduate'].includes(topic.track))return 'Hard';
 if(topic.subjectId==='QNT')return n<=6?'Beginner':n>=20?'Hard':'Medium';
 if(topic.subjectId==='RSN')return n===1?'Beginner':n>=10?'Hard':'Medium';
 if(topic.subjectId==='ENG')return n===1?'Beginner':n===7?'Hard':'Medium';
 if(/basics|introduction|alphabet|number line|SI units/i.test(topic.title))return 'Beginner';
 return n===1&&['PHY','CHE','BIO','CMP','EXM','HIN','TEL'].includes(topic.subjectId)?'Beginner':'Medium';
}
export function learningStatus(state,id){const p=state.topics[id];return p?.mastered?'Mastered':p?.completed?'Finished':p?.started?'In progress':'Not started';}
export function learningVideoKey(topicId,videoId,start=0){return `${topicId}|${videoId}|${Math.max(0,Math.floor(Number(start)||0))}`;}
export function topicResources(data,topic){return data.resources.filter(r=>r.chapter===topic.chapterId).map(r=>{
 const section=r.topicSegments?.find(s=>s.topicId===topic.id);
 return {...r,start:section?.start||0,sectionLabel:section?.label||'',relation:section?'Topic section':'Chapter background',key:learningVideoKey(topic.id,r.videoId,section?.start||0),suggestedLevel:r.level>=3?'Hard':/revision|practice/i.test(r.stage)?'Medium':'Beginner'};
}).sort((a,b)=>Number(b.relation==='Topic section')-Number(a.relation==='Topic section'));}
export function setTopicFinished(state,id,finished,now=Date.now()){
 const p=state.topics[id]||{stages:[],evidence:[],mastered:false,reviewStep:0,due:null};
 return {...state,topics:{...state.topics,[id]:{...p,started:true,completed:Boolean(finished),completedAt:finished?now:null,...(!finished?{mastered:false,due:null}:{})}}};
}
export function setVideoFinished(state,resource,finished,now=Date.now()){
 return {...state,videoProgress:{...(state.videoProgress||{}),[resource.key]:{finished:Boolean(finished),at:now}}};
}
export function filterLearning(topics,state,{query='',subject='all',level='all',status='all',exam=null,videosOnly=false,data}={}){
 const q=query.trim().toLowerCase();return topics.filter(t=>{
 const statusValue=learningStatus(state,t.id);
 return (!q||`${t.title} ${t.id} ${t.subjectTitle} ${t.chapterTitle}`.toLowerCase().includes(q))&&(subject==='all'||t.subjectId===subject)&&(level==='all'||learningLevel(t)===level)&&(!exam||exam.recommended_subjects.includes(t.subjectId))&&(!videosOnly||topicResources(data,t).length>0)&&(status==='all'||status==='finished'&&['Finished','Mastered'].includes(statusValue)||status==='unfinished'&&!['Finished','Mastered'].includes(statusValue)||status==='started'&&statusValue==='In progress'||status==='new'&&statusValue==='Not started'||status==='saved'&&state.bookmarks.includes(t.id));
 });
}
export function examStudyDepth(exam){
 const name=exam?.exam||'';
 if(!name)return {title:'Build foundations first',text:'Choose one exam family, learn the basics, then add timed questions and the skills required for its posts.',levels:['Beginner','Medium']};
 if(/UPSC|Civil Services|Group I\b|Group 1\b|IFoS/.test(name))return {title:'Foundations → depth → answer writing',text:'Build school-level concepts, connect general studies, then add advanced analysis, descriptive answers and the relevant optional or specialist papers.',levels:LEARNING_LEVELS};
 if(/Bank|IBPS|SBI|RBI|SEBI|NABARD|IRDAI|PFRDA|IFSCA/i.test(name))return {title:'Accuracy → speed → complex sets',text:'Secure arithmetic, reasoning and English first. Add harder data interpretation, puzzles and the financial or specialist papers required by the exact post.',levels:LEARNING_LEVELS};
 if(/CGL|CPO|graduate/i.test(name))return {title:'Foundation → timed practice → harder sets',text:'Start with the common foundations, then deepen the relevant quantitative, reasoning, language and general-studies modules. Skill or physical stages depend on the post.',levels:LEARNING_LEVELS};
 return {title:'Beginner concepts → exam-style practice',text:'Start without a timer, practise standard question types, then use the current official papers. Add typing, shorthand or physical preparation where the post requires it.',levels:['Beginner','Medium']};
}
const CHAPTER_PREREQUISITES={
 'QNT-02':['QNT-01'],'QNT-03':['QNT-02'],'QNT-04':['QNT-02'],'QNT-05':['QNT-04'],'QNT-06':['QNT-04','QNT-05'],'QNT-07':['QNT-05'],'QNT-08':['QNT-06'],'QNT-09':['QNT-06'],'QNT-10':['QNT-05','QNT-07'],'QNT-11':['QNT-03','QNT-04'],'QNT-12':['QNT-04','QNT-05'],'QNT-13':['QNT-02','QNT-04'],'QNT-14':['QNT-13'],'QNT-15':['QNT-14'],'QNT-16':['QNT-14'],'QNT-18':['QNT-04'],'QNT-19':['QNT-06','QNT-07'],'QNT-20':['QNT-13','QNT-19'],'QNT-21':['QNT-08','QNT-11','QNT-12'],'QNT-22':['QNT-19','QNT-20'],
 'RSN-02':['RSN-01'],'RSN-03':['RSN-01'],'RSN-05':['RSN-01'],'RSN-06':['RSN-04','RSN-05'],'RSN-10':['RSN-06'],'RSN-11':['RSN-05','RSN-10'],'ENG-02':['ENG-01'],'ENG-03':['ENG-02'],'ENG-05':['ENG-01','ENG-04'],'ENG-06':['ENG-02','ENG-05'],'ENG-07':['ENG-03','ENG-05']
};
export function learningPrerequisites(topic,topics){return (CHAPTER_PREREQUISITES[topic.chapterId]||[]).map(id=>topics.find(t=>t.chapterId===id)).filter(Boolean);}
export function embedUrl(resource,origin){if(!/^[\w-]{11}$/.test(resource.videoId))throw Error('Invalid video ID');const url=new URL('https://www.youtube-nocookie.com/embed/'+resource.videoId);url.searchParams.set('start',String(Math.max(0,Math.floor(resource.start||0))));url.searchParams.set('playsinline','1');url.searchParams.set('rel','0');if(/^https?:\/\//.test(origin||''))url.searchParams.set('origin',origin);return url.href;}
