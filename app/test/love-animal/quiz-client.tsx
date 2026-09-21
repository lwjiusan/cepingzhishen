"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Download, RotateCcw, Sparkles } from "lucide-react";
import { Progress } from "@/components/ui/progress";

type Vector = [number, number, number, number];
type Question = { scene: string; text: string; multi: boolean; options: { text: string; value: Vector }[] };

const dimensions = ["亲密表达", "内在安全感", "自主边界", "沟通共情"];
const v = (a:number,b:number,c:number,d:number):Vector => [a,b,c,d];
const question = (scene:string,text:string,items:[string,Vector][],multi=false):Question => ({scene,text,multi,options:items.map(([text,value])=>({text,value}))});
const questions: Question[] = [
  question("消息变慢","当你发现喜欢的人回复消息突然变慢时，你通常会？",[["反复查看聊天框，猜测是不是自己做错了什么",v(4,1,1,2)],["先做自己的事，相信对方忙完会解释",v(3,5,5,4)],["自然地问一句近况，不让猜测继续发酵",v(4,4,3,5)],["也放慢回复速度，先观察后续态度",v(2,3,5,2)]]),
  question("发生争执","一次争执之后，你最接近哪种反应？",[["希望马上抱一抱，确认彼此还相爱",v(5,2,1,3)],["先独处冷静，再认真谈",v(3,4,5,4)],["直接梳理问题，找双方能接受的办法",v(3,5,4,5)],["表面说没事，等对方主动发现难过",v(2,2,3,1)]]),
  question("表达喜欢","你更习惯怎样让对方感受到爱？",[["经常说想念和喜欢，也会主动拥抱",v(5,4,2,4)],["默默记住细节，用行动照顾对方",v(3,5,4,3)],["准备有仪式感的小惊喜",v(5,3,3,4)],["只在独处时露出柔软黏人的一面",v(3,4,5,3)]]),
  question("周末安排","理想的恋爱周末更像哪一种？",[["从早到晚一起玩，分享所有开心瞬间",v(5,4,2,4)],["各自忙半天，再高质量约会",v(3,5,5,4)],["提前策划精致约会，留下纪念",v(5,4,3,4)],["舒服地宅在一起就很满足",v(4,5,4,3)]]),
  question("爱的证据","哪些瞬间最能让你确认“我正在被爱”？",[["及时回应我的情绪和消息",v(5,2,1,4)],["再忙也留专属陪伴时间",v(5,4,2,3)],["尊重我的独处和选择",v(2,5,5,4)],["愿意坦诚沟通，不让我猜",v(3,5,3,5)],["认真准备纪念日小惊喜",v(5,3,3,4)],["在我被质疑时坚定站我身边",v(4,5,4,3)]],true),
  question("公开关系","关于在朋友圈公开恋情，你更接近？",[["希望大方公开，喜欢被坚定选择",v(5,3,2,4)],["偶尔分享重要时刻，不直播全部生活",v(4,5,4,4)],["更喜欢低调，感情好不好不必展示",v(2,5,5,3)],["先确认双方想法，再决定方式",v(3,5,4,5)]]),
  question("纪念日落空","对方忘记了你很重视的纪念日，你会？",[["很难过，觉得没被放在心上",v(5,1,1,2)],["告诉对方我为何在意，也听解释",v(4,4,3,5)],["失落，但更看重长期行动",v(3,5,4,4)],["以后不再主动准备，看看对方会不会察觉",v(2,2,4,1)]]),
  question("生活低谷","自己状态很差时，你最可能怎样面对伴侣？",[["第一时间倾诉，希望被安慰",v(5,3,1,4)],["先自己处理，缓过来再说",v(2,4,5,3)],["说清需要倾听、陪伴还是帮助",v(4,5,4,5)],["装作没事，除非对方主动发现",v(2,2,4,1)]]),
  question("异性朋友","伴侣有一位很好的异性朋友，你会？",[["容易介意，希望主动减少来往",v(4,1,1,2)],["了解边界，合适就选择信任",v(3,5,4,5)],["先观察互动是否越界",v(2,3,5,3)],["说清不舒服，一起约定边界",v(4,4,4,5)]]),
  question("关系底线","哪些情况最容易让你对关系失望？",[["长期忽略我的感受",v(5,2,1,4)],["承诺很多却少落实",v(3,5,3,3)],["干涉生活、不尊重边界",v(2,4,5,3)],["遇矛盾就逃避冷战",v(3,3,3,5)],["关系缺少浪漫",v(5,3,3,4)],["重要选择不愿站在我身边",v(4,5,4,3)]],true),
  question("未来规划","恋爱一段时间后谈到未来，你通常会？",[["期待把对方写进计划",v(5,3,2,4)],["认真谈，也保留彼此成长节奏",v(4,5,5,5)],["先看当下，不喜欢太早承诺",v(2,4,5,3)],["先观察可靠性，再逐步透露",v(3,4,5,3)]]),
  question("需要空间","伴侣说想一个人待一会儿，你的第一反应是？",[["有点慌，担心关系变淡",v(4,1,1,2)],["尊重对方，约好晚些联系",v(3,5,5,5)],["先弄清原因，确认不是自己造成",v(4,2,2,4)],["也享受自己的时间",v(2,5,5,3)]]),
  question("意见不同","两个人对重要事情看法不同，你更可能？",[["先照顾对方感受，必要时退让",v(5,3,2,4)],["拆开需求，找可执行的折中方案",v(3,5,4,5)],["坚持核心原则，不因恋爱放弃判断",v(2,4,5,3)],["等情绪过去再表达",v(3,4,4,4)]]),
  question("被夸奖时","伴侣说“和你在一起很幸福”，你会？",[["马上回应爱意，想记下这一刻",v(5,4,2,4)],["表面淡定，心里开心很久",v(2,4,5,2)],["问具体喜欢什么，想更懂彼此",v(4,5,3,5)],["觉得行动更重要，但会温柔回应",v(3,5,4,3)]]),
  question("被看见","你最希望恋人真正看见哪些部分？",[["我热烈柔软，也愿意付出",v(5,3,2,4)],["我独立，也渴望被坚定选择",v(2,3,5,3)],["我有自己的世界和光",v(2,5,5,3)],["我能理解复杂情绪",v(4,5,3,5)],["我有浪漫想象，愿意经营",v(5,4,3,4)],["我安静深刻，需要同频",v(3,4,5,5)]],true),
  question("突然失约","伴侣临时取消期待已久的约会，你会？",[["很失落，需要对方认真安慰",v(5,2,1,3)],["先确认原因，合理就重新约",v(3,5,4,5)],["安排自己的行程，也观察后续行动",v(2,4,5,3)],["嘴上说没关系，心里降低期待",v(2,2,4,1)]]),
  question("甜蜜依赖","你怎么看恋爱中的“黏人”？",[["喜欢频繁联系，分享小事就是亲密",v(5,3,1,4)],["适度黏人可爱，双方也要有生活",v(4,5,4,5)],["享受低频但高质量的连接",v(2,5,5,4)],["真正信任后会比想象中更黏",v(4,4,4,3)]]),
  question("冷战时刻","如果两个人几小时没说话，你会？",[["主动示好，关系比输赢重要",v(5,4,2,4)],["提出谈一谈，不让问题过夜",v(4,5,3,5)],["等彼此冷静再开口",v(3,4,5,4)],["不会先联系，要看对方诚意",v(2,3,5,2)]]),
  question("爱情选择","你更向往哪种爱情？",[["热烈鲜活，有说不完的话",v(5,3,2,5)],["稳定可靠，知道对方会在",v(4,5,3,4)],["自由清醒，相爱也不失去人生",v(2,5,5,4)],["深刻稀有，有精神连接",v(3,4,5,5)]]),
  question("关系画像","请选出最像你的两句话，为测评收尾。",[["我喜欢就会让对方清楚知道",v(5,4,2,4)],["不轻易开始，认定后坚定",v(3,5,4,3)],["亲密也要尊重边界",v(2,5,5,4)],["把话说开是长久底气",v(3,5,3,5)],["我需要浪漫，心意值得被看见",v(5,3,3,4)],["吸引我的是思想和灵魂",v(3,4,5,5)]],true),
];

const results = [
  {name:"月光银渐层", subtitle:"有边界感的柔软爱人", quote:"我的爱不是对所有人开放，但被我选中的人会看到最柔软的一面。", target:v(55,68,84,52), pos:"0% 0%", summary:"你慢热独立，确认安全后才会显露很深的偏爱。", charm:"反差感和分寸感，让被你选择的人感到特别。", need:"尊重空间又持续回应的人。", blind:"不舒服时容易沉默，让对方猜测。", advice:["把“我需要时间”说出来。","每周表达一次具体的喜欢。","允许值得的人靠近你的过程。"]},
  {name:"太阳金毛", subtitle:"真诚热烈的情绪价值天花板", quote:"我从不让喜欢的人猜，因为真诚就是我最拿得出手的浪漫。", target:v(92,72,34,82), pos:"33.33% 0%", summary:"你的喜欢明亮直接，擅长把在乎变成看得见的回应。", charm:"温暖坦率，让平凡生活保持热度。", need:"能同等回应你热烈的人。", blind:"付出太多时容易悄悄委屈。", advice:["先分清自愿付出和交换回应。","失落时直接说需求。","保留自己的生活节奏。"]},
  {name:"清醒赤狐", subtitle:"聪明通透的关系观察家", quote:"我可以为爱心动，但不会为爱失去清醒。", target:v(58,64,78,68), pos:"66.66% 0%", summary:"你敏锐会观察，既能浪漫也能看见现实。", charm:"清醒又有洞察力。", need:"言行一致、经得起观察的人。", blind:"容易用试探代替确认。", advice:["区分事实和推测。","少一次试探，多一个问题。","在安全关系中放松一点。"]},
  {name:"极光北极狼", subtitle:"认定之后便站在你身边", quote:"我不轻易选择，但一旦认定，就会把你放进我的未来。", target:v(76,88,70,58), pos:"100% 0%", summary:"你看重忠诚与行动，重要时刻站得很稳。", charm:"可靠和守护感。", need:"愿意共建未来也尊重选择的人。", blind:"保护欲有时会越过边界。", advice:["先问对方想被倾听还是解决。","把保护变成支持。","也允许自己表达脆弱。"]},
  {name:"浪漫黑天鹅", subtitle:"把心意变成值得收藏的瞬间", quote:"我要的不是普通陪伴，而是一段值得被记住的爱情。", target:v(86,58,50,66), pos:"0% 100%", summary:"你相信仪式感是认真爱过的证据。", charm:"让关系拥有电影感。", need:"愿意回应浪漫又有行动力的人。", blind:"容易把表达差异理解为不够爱。", advice:["说清你重视的仪式。","记录可靠但不浪漫的爱。","接受爱情也有日常。"]},
  {name:"共情宽吻海豚", subtitle:"听得懂没有说出口的话", quote:"我最特别的能力，是听得懂你没有说出口的话。", target:v(80,76,48,96), pos:"33.33% 100%", summary:"你擅长捕捉情绪，也愿意修复关系。", charm:"让人真正被听见。", need:"愿意双向沟通的人。", blind:"可能承担了不属于你的情绪。", advice:["先确认自己的感受。","别替沉默的人完成沟通。","不必每次都由你修复。"]},
  {name:"高岭雪豹", subtitle:"独立清醒的深情者", quote:"我不是难以接近，只是不接受廉价的亲密。", target:v(42,82,96,44), pos:"66.66% 100%", summary:"你有强大自我世界和高选择标准，认定后很忠诚。", charm:"独立与稀缺感。", need:"不急于占有、能长期靠近的人。", blind:"习惯自己消化一切。", advice:["把“我能自己解决”换成求助。","需要空间时说明时间。","让值得的人看见过程。"]},
  {name:"灵魂渡鸦", subtitle:"寻找灵魂同类的深度爱人", quote:"我寻找的不是完美恋人，而是能读懂我灵魂的同类。", target:v(60,70,78,88), pos:"100% 100%", summary:"你追求思想、诚实和精神成长。", charm:"深度与独特洞察。", need:"好奇开放、有生活温度的人。", blind:"容易过度分析关系。", advice:["先核实，不把推测当事实。","也创造轻松的快乐。","把抽象期待说具体。"]},
];

function Logo() { return <Link href="/" className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#f0b5a5] text-[#351934]">✦</span><span className="editorial-serif tracking-[.16em]">测评之神</span></Link> }

export default function QuizClient() {
  const [step,setStep] = useState<"intro"|"quiz"|"result">("intro");
  const [index,setIndex] = useState(0);
  const [answers,setAnswers] = useState<number[][]>([]);
  const [warning,setWarning] = useState("");
  const scores = useMemo<Vector>(()=>{
    const totals:Vector=[0,0,0,0];
    answers.forEach((choices,i)=>choices?.forEach(choice=>questions[i]?.options[choice]?.value.forEach((n,k)=>totals[k]+=n/choices.length)));
    return totals.map(n=>Math.max(0,Math.min(100,Math.round(((n/questions.length)-1)*25)))) as Vector;
  },[answers]);
  const result = useMemo(()=>results.map(item=>({item,d:item.target.reduce((s,n,k)=>s+(n-scores[k])**2,0)})).sort((a,b)=>a.d-b.d)[0].item,[scores]);
  const match = useMemo(()=>Math.max(76,Math.min(98,Math.round(100-Math.sqrt(result.target.reduce((s,n,k)=>s+(n-scores[k])**2,0))/3))),[result,scores]);

  useEffect(()=>{
    const context=(document as Document & {modelContext?:{registerTool:(tool:unknown,options?:{signal?:AbortSignal})=>void|Promise<void>}}).modelContext;
    if(!context?.registerTool)return;
    const lifecycle=new AbortController();
    try {
      void Promise.resolve(context.registerTool({
        name:"answer_love_animal_question",
        title:"回答当前恋爱动物测评题",
        description:"为当前题选择一个选项；选项编号从0开始。",
        inputSchema:{type:"object",properties:{optionIndex:{type:"integer",minimum:0,maximum:5}},required:["optionIndex"],additionalProperties:false},
        annotations:{readOnlyHint:false,untrustedContentHint:false},
        execute(input:unknown){
          const optionIndex=(input as {optionIndex?:number})?.optionIndex;
          if(step!=="quiz")throw new Error("测评尚未进入答题状态");
          if(!Number.isInteger(optionIndex)||optionIndex!<0||optionIndex!>=questions[index].options.length)throw new Error("选项编号无效");
          choose(optionIndex!);
          return {question:index+1,selected:optionIndex};
        }
      },{signal:lifecycle.signal})).catch(()=>{});
    } catch {}
    return ()=>lifecycle.abort();
  },[step,index]);

  function choose(choice:number){
    const next=answers.map(a=>a?[...a]:a);
    const selected=next[index]??[];
    if(questions[index].multi){
      if(selected.includes(choice)) next[index]=selected.filter(i=>i!==choice);
      else if(selected.length<2) next[index]=[...selected,choice];
      else {setWarning("本题最多选择2项");return;}
    } else next[index]=[choice];
    setAnswers(next);setWarning("");
  }
  function next(){ if(!(answers[index]?.length)){setWarning("请先选择答案，再继续下一题");return;} if(index===questions.length-1){setStep("result");window.scrollTo(0,0)} else {setIndex(index+1);setWarning("");window.scrollTo(0,0)} }
  function back(){ if(index===0){setStep("intro")} else {setIndex(index-1);window.scrollTo(0,0)} }
  function restart(){setAnswers([]);setIndex(0);setStep("intro");window.scrollTo(0,0)}
  function download(){
    const canvas=document.createElement("canvas"); canvas.width=1080;canvas.height=1440; const c=canvas.getContext("2d"); if(!c)return;
    const g=c.createLinearGradient(0,0,1080,1440);g.addColorStop(0,"#241221");g.addColorStop(1,"#5a2d4d");c.fillStyle=g;c.fillRect(0,0,1080,1440);
    c.textAlign="center";c.fillStyle="#f0b5a5";c.font="32px serif";c.fillText("测评之神 · 恋爱动物图鉴",540,100);
    c.fillStyle="#fff8f1";c.font="bold 86px serif";c.fillText(result.name,540,250);c.font="34px serif";c.fillText(result.subtitle,540,320);
    c.fillStyle="#e7d4df";c.font="28px sans-serif";const line=`“${result.quote}”`;c.fillText(line.length>34?line.slice(0,34):line,540,420);if(line.length>34)c.fillText(line.slice(34),540,465);
    dimensions.forEach((d,i)=>{const y=640+i*130;c.textAlign="left";c.fillStyle="#d6c2cf";c.font="28px sans-serif";c.fillText(d,130,y);c.fillStyle="#ffffff25";c.fillRect(130,y+28,820,20);c.fillStyle="#f0b5a5";c.fillRect(130,y+28,820*scores[i]/100,20);c.textAlign="right";c.fillText(String(scores[i]),950,y)});
    c.textAlign="center";c.fillStyle="#f5e7ee";c.font="26px sans-serif";c.fillText("每一次回答，都更靠近真实的自己。",540,1300);
    const a=document.createElement("a");a.href=canvas.toDataURL("image/png");a.download=`测评之神-${result.name}.png`;a.click();
  }

  if(step==="intro") return (
    <main className="noise min-h-screen bg-[#21111f] text-white">
      <header className="mx-auto flex h-[72px] max-w-[1100px] items-center justify-between px-5 sm:px-8"><Logo/><Link href="/" className="text-sm text-[#cbb8c6]">返回首页</Link></header>
      <section className="mx-auto grid max-w-[1100px] gap-8 px-5 pb-12 pt-5 sm:px-8 md:grid-cols-[.9fr_1.1fr] md:items-center md:py-14">
        <div className="relative order-2 overflow-hidden rounded-[240px_240px_28px_28px] border border-[#efb7a4]/30 md:order-1">
          <div className="aspect-[3/4] bg-[url('/love-animals-poster.png')] bg-cover bg-center" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#21111f] px-7 pb-7 pt-24 text-center text-xs tracking-[.22em] text-[#d6bdcb]">八种恋爱人格 · 一种真实的你</div>
        </div>
        <div className="order-1 md:order-2 md:pl-10">
          <p className="text-xs font-semibold tracking-[.24em] text-[#eba995]">✦ LOVE ARCHETYPE</p>
          <h1 className="editorial-serif mt-5 text-[clamp(3rem,7vw,6rem)] leading-[.98]">测出藏在你心里的<br/><span className="text-[#efb39f]">恋爱动物</span></h1>
          <p className="mt-7 max-w-[520px] text-base leading-8 text-[#cfbec9]">你靠近爱、表达爱、保护自己的方式，藏着一只独特的动物。20个真实恋爱情境，找到属于你的那一种。</p>
          <div className="mt-8 grid grid-cols-3 gap-3 border-y border-white/10 py-5 text-center text-sm text-[#d8c8d2]"><span>20 道题</span><span className="border-x border-white/10">约 3 分钟</span><span>8 种结果</span></div>
          <button onClick={()=>setStep("quiz")} className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#efb39f] px-7 py-4 font-semibold text-[#301728] transition hover:bg-[#ffd1c1] sm:w-auto">开始测试 <ArrowRight className="h-4 w-4"/></button>
          <p className="mt-5 text-xs leading-6 text-[#8f7c8b]">有经历请回想最近一段恋爱；没有经历请按真实倾向作答。<br/>原创轻心理自评 · 非专业诊断</p>
        </div>
      </section>
      <section className="border-y border-white/10 bg-black/20 px-4 py-4"><div className="mx-auto flex max-w-[1180px] gap-3 overflow-x-auto [scrollbar-width:none]">{results.map(item=><div key={item.name} className="min-w-[132px] flex-1 text-center text-xs text-[#ead9e3]"><b className="font-medium">{item.name}</b><small className="mt-1 block text-[11px] leading-5 text-[#9e8a99]">{item.subtitle}</small></div>)}</div></section>
      <footer className="py-7 text-center text-xs text-[#806e80]">恋爱动物图鉴 · 原创自我探索工具，不替代专业心理评估</footer>
    </main>
  );

  if(step==="result") return (
    <main className="noise min-h-screen bg-[#f5f0ea]">
      <header className="border-b border-[#321b2a]/10"><div className="mx-auto flex h-[72px] max-w-[1120px] items-center justify-between px-5 sm:px-8"><Logo/><button onClick={()=>{setStep("quiz");setIndex(0)}} className="text-sm text-[#725f6c]">修改答案</button></div></header>
      <section className="mx-auto max-w-[1120px] px-5 py-8 sm:px-8 sm:py-14">
        <div className="grid overflow-hidden rounded-[30px] bg-[#271423] text-white soft-shadow md:grid-cols-[.92fr_1.08fr]">
          <div className="min-h-[480px] bg-[url('/love-animals-grid.png')] bg-[length:400%_200%]" style={{backgroundPosition:result.pos}} />
          <div className="p-7 sm:p-10 lg:p-12">
            <p className="text-xs tracking-[.24em] text-[#e7a994]">YOUR LOVE ANIMAL</p>
            <h1 className="editorial-serif mt-4 text-[clamp(3rem,6vw,5.4rem)] leading-none text-[#f3bcaa]">{result.name}</h1>
            <p className="editorial-serif mt-4 text-xl text-[#f7e9ef]">{result.subtitle}</p>
            <p className="mt-3 text-xs font-semibold tracking-[.16em] text-[#e7a994]">人格匹配度 {match}%</p>
            <blockquote className="my-7 border-y border-white/12 py-5 text-base leading-8 text-[#d8c5d1]">“{result.quote}”</blockquote>
            <p className="leading-8 text-[#ccb9c6]">{result.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3"><button onClick={download} className="inline-flex items-center gap-2 rounded-full bg-[#efb39f] px-5 py-3 font-semibold text-[#301728]"><Download className="h-4 w-4"/> 保存结果卡</button><button onClick={restart} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm"><RotateCcw className="h-4 w-4"/> 重新测试</button></div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.12fr_.88fr]">
          <article className="rounded-[26px] border border-[#321b2a]/10 bg-[#fffaf5] p-6 sm:p-8">
            <div className="mb-7 flex items-center gap-3"><Sparkles className="h-5 w-5 text-[#a7546b]"/><h2 className="editorial-serif text-2xl">你的关系能量</h2></div>
            <div className="space-y-6">{dimensions.map((d,i)=><div key={d}><div className="mb-2 flex justify-between text-sm"><span>{d}</span><b>{scores[i]}</b></div><div className="h-2 overflow-hidden rounded-full bg-[#e8deda]"><div className="h-full rounded-full bg-gradient-to-r from-[#8e4560] to-[#e49a88]" style={{width:`${scores[i]}%`}}/></div></div>)}</div>
          </article>
          <article className="rounded-[26px] bg-[#e9d6d0] p-6 sm:p-8"><p className="text-xs font-semibold tracking-[.2em] text-[#96546a]">你在爱里的样子</p><h2 className="editorial-serif mt-4 text-2xl leading-9">{result.charm}</h2><div className="mt-5 space-y-3 border-t border-[#321b2a]/10 pt-5 text-sm leading-7 text-[#62505c]"><p><b className="text-[#382331]">隐藏需求：</b>{result.need}</p><p><b className="text-[#382331]">关系盲点：</b>{result.blind}</p></div><div className="mt-6 border-t border-[#321b2a]/10 pt-6"><p className="mb-4 text-sm font-semibold">给{result.name}的恋爱建议</p><ol className="space-y-3 text-sm leading-7 text-[#62505c]">{result.advice.map((a,i)=><li key={a}><b className="mr-2 text-[#9a5268]">0{i+1}</b>{a}</li>)}</ol></div></article>
        </div>
        <div className="mt-6 rounded-[24px] border border-dashed border-[#7e6c76]/35 p-6 text-center"><p className="text-sm text-[#75656e]">更完整的关系盲区、理想伴侣与双人匹配报告</p><button disabled className="mt-3 rounded-full bg-[#ddd3ce] px-5 py-2.5 text-sm text-[#8a7c84]">深度报告 · 即将上线</button></div>
        <details className="mt-6 rounded-[20px] border border-[#321b2a]/10 bg-white/45 px-5 py-4 text-sm text-[#75656e]"><summary className="cursor-pointer font-semibold text-[#4d3947]">☾ 这份结果是怎么算出来的？</summary><p className="mt-4 leading-7">每个选项对应亲密表达、内在安全感、自主边界、沟通共情四项1—5分。多选题取所选项目平均分。完成20题后，系统将四项结果换算为0—100分，再与8种动物人格的固定特征坐标比较，距离最近者即为结果；修改答案后会重新计算，不使用随机数。</p></details>
      </section>
    </main>
  );

  const q=questions[index];
  return (
    <main className="noise min-h-screen bg-[#f5f0ea]">
      <header className="border-b border-[#321b2a]/10"><div className="mx-auto flex h-[72px] max-w-[900px] items-center justify-between px-5 sm:px-8"><Logo/><span className="text-sm text-[#7a6a73]">{String(index+1).padStart(2,"0")} / {questions.length}</span></div></header>
      <section className="mx-auto max-w-[900px] px-5 py-8 sm:px-8 sm:py-12">
        <Progress value={(index+1)/questions.length*100} className="h-1.5 bg-[#dfd5d0] [&>div]:bg-[#a7546b]" />
        <div className="mx-auto mt-10 max-w-[720px]">
          <p className="text-xs font-semibold tracking-[.22em] text-[#9e566c]">情境 {String(index+1).padStart(2,"0")} · {q.scene}</p>
          <h1 className="editorial-serif mt-4 text-[clamp(1.75rem,4vw,2.8rem)] leading-[1.45]">{q.text}</h1>
          <p className="mt-3 text-sm text-[#82727b]">{q.multi?"多选题 · 最多选择2项":"单选题 · 选择最接近真实反应的一项"}</p>
          <div className="mt-8 space-y-3">{q.options.map((opt,i)=>{const active=answers[index]?.includes(i);return <button key={opt.text} onClick={()=>choose(i)} className={`grid w-full grid-cols-[38px_1fr_24px] items-center gap-3 rounded-[18px] border p-4 text-left text-[15px] leading-7 transition sm:p-5 ${active?"border-[#a7546b] bg-[#fff7f1] shadow-lg shadow-[#6b3048]/10":"border-[#382231]/12 bg-white/45 hover:border-[#a7546b]/50 hover:bg-white/75"}`}><span className={`grid h-8 w-8 place-items-center rounded-full text-sm ${active?"bg-[#351934] text-white":"border border-[#392332]/15"}`}>{String.fromCharCode(65+i)}</span><span>{opt.text}</span><Check className={`h-4 w-4 text-[#a7546b] ${active?"opacity-100":"opacity-0"}`}/></button>})}</div>
          <p className={`mt-4 min-h-6 text-sm text-[#b53f59] ${warning?"opacity-100":"opacity-0"}`}>{warning}</p>
          <div className="mt-3 flex items-center justify-between"><button onClick={back} className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm text-[#6f5f69]"><ArrowLeft className="h-4 w-4"/> 上一题</button><button onClick={next} className="inline-flex items-center gap-2 rounded-full bg-[#351934] px-6 py-3.5 font-semibold text-white">{index===questions.length-1?"查看结果":"下一题"}<ArrowRight className="h-4 w-4"/></button></div>
        </div>
      </section>
    </main>
  );
}
