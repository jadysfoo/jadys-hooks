const topics=[["写推文", "Writing on X"], ["产品摄影", "Product photos"], ["英语口语", "Spoken English"], ["GitHub 项目筛选", "GitHub project discovery"], ["AI 修图", "AI retouching"], ["视频剪辑", "Video editing"], ["自由职业", "Freelancing"], ["美食拍摄", "Food styling"], ["求职简历", "Résumés"], ["独立开发", "Indie development"], ["演示设计", "Presentations"], ["亲子学习", "Learning at home"], ["图片压缩", "Image compression"], ["旅行规划", "Travel planning"], ["课堂教学", "Teaching"], ["邮件沟通", "Email"], ["作品集设计", "portfolio design"], ["家庭收纳", "Organization"], ["读书笔记", "Reading"], ["播客制作", "Podcasting"], ["电商文案", "Product copy"], ["数据图表", "Charts"], ["项目管理", "Project planning"], ["博客写作", "blogging"], ["手机摄影", "Phone photography"]];
const hooks=[
 {
  "id": 1,
  "category": 0,
  "topic": 3,
  "pattern": [
   "还在{G}？试试{C}。",
   "Still trying to {G}? Try this instead. {C}."
  ],
  "example": {
   "C": [
    "让 Muse 按用途订阅新项目",
    "set up project alerts in Muse"
   ],
   "G": [
    "每天刷 GitHub 趋势榜找项目",
    "browse the trending page every day"
   ]
  }
 },
 {
  "id": 2,
  "category": 0,
  "topic": 1,
  "pattern": [
   "{B}？下次{A}，先试试这一招。",
   "{B}? Try this the next time you {A}."
  ],
  "example": {
   "A": [
    "给香水拍白底图",
    "shoot perfume on white"
   ],
   "B": [
    "瓶身的反光挡住了商标",
    "glare hides the label"
   ]
  }
 },
 {
  "id": 3,
  "category": 0,
  "topic": 2,
  "pattern": [
   "明明想{D}，怎么又卡在了这一步？",
   "Trying to {D} but getting stuck here again?"
  ],
  "example": {
   "D": [
    "用英语问清衣服的尺码",
    "ask for the right size in English"
   ]
  }
 },
 {
  "id": 4,
  "category": 0,
  "topic": 0,
  "pattern": [
   "每次{A}，最头疼的都是同一个问题。{B}。",
   "Every time you {A}, the same thing happens. {B}."
  ],
  "example": {
   "A": [
    "写一条推文",
    "write a post on X"
   ],
   "B": [
    "读者看完第一句就划走了",
    "readers scroll past the first line"
   ]
  }
 },
 {
  "id": 5,
  "category": 0,
  "topic": 4,
  "pattern": [
   "{B}？先别急着{G}。",
   "{B}? Don’t rush to {G}."
  ],
  "example": {
   "B": [
    "修完连包装上的字都变了",
    "the packaging text keeps changing"
   ],
   "G": [
    "让 AI 重画整张图",
    "ask AI to redraw the entire image"
   ]
  }
 },
 {
  "id": 6,
  "category": 0,
  "topic": 5,
  "pattern": [
   "只知道{G}，为什么很难{D}？",
   "Why is it so hard to {D} if all you do is {G}?"
  ],
  "example": {
   "D": [
    "在前三秒交代看点",
    "show the highlight in three seconds"
   ],
   "G": [
    "剪一段店门口的空镜",
    "start with an empty storefront"
   ]
  }
 },
 {
  "id": 7,
  "category": 0,
  "topic": 6,
  "pattern": [
   "{B}？我会先做一件事。{C}。",
   "{B}? Here’s my first move. {C}."
  ],
  "example": {
   "B": [
    "客户看完报价就没回音了",
    "clients go quiet after seeing the quote"
   ],
   "C": [
    "按交付内容拆开报价",
    "itemize the deliverables"
   ]
  }
 },
 {
  "id": 8,
  "category": 0,
  "topic": 7,
  "pattern": [
   "想{D}，却总不知道从哪下手？",
   "Want to {D} but unsure where to start?"
  ],
  "example": {
   "D": [
    "让人一眼看清这碗里有什么",
    "show what comes in the bowl at a glance"
   ]
  }
 },
 {
  "id": 9,
  "category": 0,
  "topic": 8,
  "pattern": [
   "花了半天时间{A}，结果呢？{B}。",
   "Half a day to {A}, and what happens? {B}."
  ],
  "example": {
   "A": [
    "写项目经历",
    "write about past projects"
   ],
   "B": [
    "招聘方看不出你做了什么",
    "recruiters cannot tell what you did"
   ]
  }
 },
 {
  "id": 10,
  "category": 0,
  "topic": 9,
  "pattern": [
   "最让人泄气的，莫过于{B}。下一次可以这样改。",
   "It’s frustrating when {B}. Here’s what to change next time."
  ],
  "example": {
   "B": [
    "功能越加越多却迟迟发不了版",
    "features pile up and launch slips away"
   ]
  }
 },
 {
  "id": 11,
  "category": 0,
  "topic": 10,
  "pattern": [
   "{B}？看看你是不是习惯了{G}。",
   "{B}? Do you usually {G}?"
  ],
  "example": {
   "B": [
    "观众看完一页还不知道重点",
    "the audience misses the point"
   ],
   "G": [
    "把表格整页贴上去",
    "paste in an entire spreadsheet"
   ]
  }
 },
 {
  "id": 12,
  "category": 0,
  "topic": 11,
  "pattern": [
   "新手第一次{A}，很容易卡在这里。",
   "The tricky part when you {A} for the first time."
  ],
  "example": {
   "A": [
    "陪孩子练口算",
    "practice mental math with your child"
   ]
  }
 },
 {
  "id": 13,
  "category": 0,
  "topic": 12,
  "pattern": [
   "{B}。如果你也碰到过，先做这个小测试。",
   "{B}. If that sounds familiar, try this quick test."
  ],
  "example": {
   "B": [
    "网页上的小图看起来很糊",
    "the thumbnails look blurry"
   ]
  }
 },
 {
  "id": 14,
  "category": 0,
  "topic": 13,
  "pattern": [
   "有没有办法{D}？",
   "Is there an easier way to {D}?"
  ],
  "example": {
   "D": [
    "少走回头路",
    "avoid doubling back"
   ]
  }
 },
 {
  "id": 15,
  "category": 0,
  "topic": 14,
  "pattern": [
   "{B}？比起从头再来，我更建议{C}。",
   "{B}? Before starting over, try one change. {C}."
  ],
  "example": {
   "B": [
    "学生跟着会做，换张图就卡住了",
    "students get stuck with a different photo"
   ],
   "C": [
    "让学生自己讲一遍选工具的理由",
    "ask students to explain their tool choice"
   ]
  }
 },
 {
  "id": 16,
  "category": 0,
  "topic": 15,
  "pattern": [
   "{A}时最怕什么？忙了一圈，{B}。",
   "The worst part when you {A}? After all that effort, {B}."
  ],
  "example": {
   "A": [
    "写合作邮件",
    "write a partnership email"
   ],
   "B": [
    "对方不知道该回复什么",
    "the recipient is unsure how to respond"
   ]
  }
 },
 {
  "id": 17,
  "category": 0,
  "topic": 16,
  "pattern": [
   "一直在{G}，还是没法{D}？",
   "Do you always {G} and still struggle to {D}?"
  ],
  "example": {
   "D": [
    "展示自己解决问题的能力",
    "show how you solve problems"
   ],
   "G": [
    "按时间顺序罗列作品",
    "list projects chronologically"
   ]
  }
 },
 {
  "id": 18,
  "category": 0,
  "topic": 17,
  "pattern": [
   "如果{B}，问题可能出在第一步。",
   "If {B}, the trouble may start with step one."
  ],
  "example": {
   "B": [
    "常用的调料总是找不到",
    "the spices you need are never in reach"
   ]
  }
 },
 {
  "id": 19,
  "category": 0,
  "topic": 18,
  "pattern": [
   "每次都要重新{A}？留一份{F}备用。",
   "Do you {A} from scratch every time? Keep this {F} handy."
  ],
  "example": {
   "A": [
    "整理读书笔记",
    "take reading notes"
   ],
   "F": [
    "章节复盘卡",
    "chapter review card"
   ]
  }
 },
 {
  "id": 20,
  "category": 0,
  "topic": 19,
  "pattern": [
   "{B}。换成你，会先改哪里？",
   "{B}. What would you change first?"
  ],
  "example": {
   "B": [
    "嘉宾回答的都是套话",
    "guests give rehearsed answers"
   ]
  }
 },
 {
  "id": 21,
  "category": 0,
  "topic": 20,
  "pattern": [
   "到底要怎么写，才能{D}？",
   "How many more attempts will it take to {D}?"
  ],
  "example": {
   "D": [
    "帮顾客判断是否适合自己",
    "help customers decide if it fits their needs"
   ]
  }
 },
 {
  "id": 22,
  "category": 0,
  "topic": 21,
  "pattern": [
   "如果你也觉得{A}太费劲，先把这一步拆开。",
   "If you struggle to {A}, break this step down first."
  ],
  "example": {
   "A": [
    "做销售图表",
    "make a sales chart"
   ]
  }
 },
 {
  "id": 23,
  "category": 0,
  "topic": 22,
  "pattern": [
   "你遇到过这种情况吗？{B}。",
   "Does this happen to you? {B}."
  ],
  "example": {
   "B": [
    "散会后没人知道下一步做什么",
    "nobody knows what to do after the meeting"
   ]
  }
 },
 {
  "id": 24,
  "category": 0,
  "topic": 23,
  "pattern": [
   "想{D}，却没人告诉你该先做什么？",
   "Want to {D} but no one’s told you what to do first?"
  ],
  "example": {
   "D": [
    "让新手顺利跑通示例",
    "help beginners run the example"
   ]
  }
 },
 {
  "id": 25,
  "category": 0,
  "topic": 24,
  "pattern": [
   "{B}？你可能只差这一个动作。",
   "When {B}, one small adjustment might help."
  ],
  "example": {
   "B": [
    "灯牌上的字白成了一片",
    "the lettering on signs is blown out"
   ]
  }
 },
 {
  "id": 26,
  "category": 1,
  "topic": 4,
  "pattern": [
   "从{B}到{D}，我只改了一个步骤。",
   "One change helped me {D} when {B}."
  ],
  "example": {
   "B": [
    "包装文字被改掉",
    "AI kept changing the text"
   ],
   "D": [
    "保留原来的包装细节",
    "keep the original packaging intact"
   ]
  }
 },
 {
  "id": 27,
  "category": 1,
  "topic": 3,
  "pattern": [
   "怎样才能{D}？先给你看成品。",
   "How do you {D}? Let’s look at the finished version first."
  ],
  "example": {
   "D": [
    "及时发现适合自己的工具",
    "spot useful tools as they appear"
   ]
  }
 },
 {
  "id": 28,
  "category": 1,
  "topic": 5,
  "pattern": [
   "从不会{A}到能独立完成，中间要练什么？",
   "What does it take to {A} on your own?"
  ],
  "example": {
   "A": [
    "剪一条探店视频",
    "edit a restaurant video"
   ]
  }
 },
 {
  "id": 29,
  "category": 1,
  "topic": 6,
  "pattern": [
   "能不能只改一个地方就{D}？看这组对照。",
   "Can one change help you {D}? Compare these two versions."
  ],
  "example": {
   "D": [
    "让客户看懂每一笔费用",
    "show clients what each fee covers"
   ]
  }
 },
 {
  "id": 30,
  "category": 1,
  "topic": 7,
  "pattern": [
   "我想{D}。这是我会交付的版本。",
   "My goal was to {D}. Here’s the version I’d deliver."
  ],
  "example": {
   "D": [
    "让人一眼看清这碗里有什么",
    "show what comes in the bowl at a glance"
   ]
  }
 },
 {
  "id": 31,
  "category": 1,
  "topic": 8,
  "pattern": [
   "要{D}，我会按这个顺序做。",
   "Here’s the order I’d follow to {D}."
  ],
  "example": {
   "D": [
    "讲清自己的贡献",
    "show your contribution"
   ]
  }
 },
 {
  "id": 32,
  "category": 1,
  "topic": 9,
  "pattern": [
   "先看最终效果，再倒推怎么{A}。",
   "Start with the result and work backward to learn how to {A}."
  ],
  "example": {
   "A": [
    "开发第一款工具",
    "build a first product"
   ]
  }
 },
 {
  "id": 33,
  "category": 1,
  "topic": 10,
  "pattern": [
   "{D}，具体做到什么程度才算合格？",
   "What counts as good enough when you want to {D}?"
  ],
  "example": {
   "D": [
    "让人看懂一页数据",
    "make a page of data easy to grasp"
   ]
  }
 },
 {
  "id": 34,
  "category": 1,
  "topic": 11,
  "pattern": [
   "这是我理想中的{E}，下面一步步还原。",
   "This is my ideal {E}. Let’s build it step by step."
  ],
  "example": {
   "E": [
    "口算练习",
    "math drill"
   ]
  }
 },
 {
  "id": 35,
  "category": 1,
  "topic": 12,
  "pattern": [
   "如果只看一个结果，我希望能{D}。",
   "If I could pick one outcome, I’d want to {D}."
  ],
  "example": {
   "D": [
    "让缩略图保留细节",
    "keep thumbnails sharp"
   ]
  }
 },
 {
  "id": 36,
  "category": 1,
  "topic": 13,
  "pattern": [
   "怎样用一份{F}帮你{D}？",
   "How can a {F} help you {D}?"
  ],
  "example": {
   "D": [
    "少走回头路",
    "avoid doubling back"
   ],
   "F": [
    "两日游路线表",
    "two-day itinerary template"
   ]
  }
 },
 {
  "id": 37,
  "category": 1,
  "topic": 14,
  "pattern": [
   "把{E}改到能直接用，需要几步？",
   "How many edits does it take to get a usable {E}?"
  ],
  "example": {
   "E": [
    "课堂练习",
    "class exercise"
   ]
  }
 },
 {
  "id": 38,
  "category": 1,
  "topic": 15,
  "pattern": [
   "想{D}？关键，藏在这个细节里。",
   "One small detail can help you {D}."
  ],
  "example": {
   "D": [
    "让对方一句话就能回复",
    "make a one-line reply possible"
   ]
  }
 },
 {
  "id": 39,
  "category": 1,
  "topic": 16,
  "pattern": [
   "把目标定成“{D}”，你会怎么安排第一步？",
   "If the goal is to {D}, what comes first?"
  ],
  "example": {
   "D": [
    "展示自己解决问题的能力",
    "show how you solve problems"
   ]
  }
 },
 {
  "id": 40,
  "category": 1,
  "topic": 17,
  "pattern": [
   "做完这次练习，看看自己能否{D}。",
   "Try this exercise and see if you can {D}."
  ],
  "example": {
   "D": [
    "伸手就拿到常用的调料",
    "keep everyday spices within reach"
   ]
  }
 },
 {
  "id": 41,
  "category": 1,
  "topic": 18,
  "pattern": [
   "我用两版{E}演示这次修改的效果。",
   "Two versions of the same {E} show what changed."
  ],
  "example": {
   "E": [
    "读书笔记",
    "reading note"
   ]
  }
 },
 {
  "id": 42,
  "category": 1,
  "topic": 19,
  "pattern": [
   "想知道怎样{D}？我把过程拆成了三步。",
   "Here are three steps you can take to {D}."
  ],
  "example": {
   "D": [
    "聊出有细节的故事",
    "draw out a vivid story"
   ]
  }
 },
 {
  "id": 43,
  "category": 1,
  "topic": 20,
  "pattern": [
   "这是修改后的{E}。最明显的变化在哪里？",
   "Here’s the revised {E}. What jumps out at you?"
  ],
  "example": {
   "E": [
    "商品详情页",
    "product page"
   ]
  }
 },
 {
  "id": 44,
  "category": 1,
  "topic": 21,
  "pattern": [
   "先定验收标准，再动手{A}。我的标准是能{D}。",
   "Before you {A}, define success. My test is whether I can {D}."
  ],
  "example": {
   "A": [
    "做销售图表",
    "make a sales chart"
   ],
   "D": [
    "让人一眼看到趋势变化",
    "make the trend easy to spot"
   ]
  }
 },
 {
  "id": 45,
  "category": 1,
  "topic": 22,
  "pattern": [
   "如果今天要交出一份{E}，我会这样做。",
   "If I had to deliver a {E} today, here’s my approach."
  ],
  "example": {
   "E": [
    "会议纪要",
    "meeting summary"
   ]
  }
 },
 {
  "id": 46,
  "category": 1,
  "topic": 23,
  "pattern": [
   "你能从这两个版本里看出我怎样{D}吗？",
   "Can you tell which changes helped me {D}?"
  ],
  "example": {
   "D": [
    "让新手顺利跑通示例",
    "help beginners run the example"
   ]
  }
 },
 {
  "id": 47,
  "category": 1,
  "topic": 24,
  "pattern": [
   "从初稿到成品，我给{E}做了哪些调整？",
   "What changed between the first draft and the final {E}?"
  ],
  "example": {
   "E": [
    "夜景照片",
    "night shot"
   ]
  }
 },
 {
  "id": 48,
  "category": 1,
  "topic": 0,
  "pattern": [
   "为了{D}，哪些步骤值得保留？",
   "Which steps would you keep to {D}?"
  ],
  "example": {
   "D": [
    "让人愿意读第二句",
    "get people to read the next line"
   ]
  }
 },
 {
  "id": 49,
  "category": 1,
  "topic": 1,
  "pattern": [
   "这次只练一个目标。试着{D}。",
   "One goal for this exercise. Try to {D}."
  ],
  "example": {
   "D": [
    "拍清瓶身上的小字",
    "make the fine print legible"
   ]
  }
 },
 {
  "id": 50,
  "category": 1,
  "topic": 2,
  "pattern": [
   "给你看一组前后对照，看看怎样才能{D}。",
   "See how to {D} in this before-and-after comparison."
  ],
  "example": {
   "D": [
    "用英语问清衣服的尺码",
    "ask for the right size in English"
   ]
  }
 },
 {
  "id": 51,
  "category": 2,
  "topic": 5,
  "pattern": [
   "{N} 个{T}技巧，帮你{D}。",
   "{N} tips for {T} to help you {D}."
  ],
  "example": {
   "D": [
    "把看点放在前三秒",
    "get to the point in three seconds"
   ],
   "N": [
    "3",
    "3"
   ],
   "T": [
    "视频剪辑",
    "Video editing"
   ]
  }
 },
 {
  "id": 52,
  "category": 2,
  "topic": 7,
  "pattern": [
   "第一次{A}前，先问自己{N}个问题。",
   "{N} questions to ask before you {A} for the first time."
  ],
  "example": {
   "A": [
    "给米线拍菜单照",
    "shoot a noodle dish for a menu"
   ],
   "N": [
    "4",
    "4"
   ]
  }
 },
 {
  "id": 53,
  "category": 2,
  "topic": 8,
  "pattern": [
   "一份{F}，帮你检查{N}个容易漏掉的细节。",
   "A {F} for checking {N} details that are easy to miss."
  ],
  "example": {
   "F": [
    "简历改写对照表",
    "résumé rewrite guide"
   ],
   "N": [
    "5",
    "5"
   ]
  }
 },
 {
  "id": 54,
  "category": 2,
  "topic": 9,
  "pattern": [
   "关于{T}，我希望早点知道的{N}件事。",
   "{N} things I wish I’d known sooner about {T}."
  ],
  "example": {
   "N": [
    "3",
    "3"
   ],
   "T": [
    "独立开发",
    "Indie development"
   ]
  }
 },
 {
  "id": 55,
  "category": 2,
  "topic": 10,
  "pattern": [
   "想学会{A}？先做这{N}个小练习。",
   "Want to learn to {A}? Start with these {N} exercises."
  ],
  "example": {
   "A": [
    "做汇报幻灯片",
    "make a slide deck"
   ],
   "N": [
    "4",
    "4"
   ]
  }
 },
 {
  "id": 56,
  "category": 2,
  "topic": 11,
  "pattern": [
   "把{E}放在一边，先过一遍这{N}条标准。",
   "Before you review your {E}, check these {N} criteria."
  ],
  "example": {
   "E": [
    "口算练习",
    "math drill"
   ],
   "N": [
    "5",
    "5"
   ]
  }
 },
 {
  "id": 57,
  "category": 2,
  "topic": 12,
  "pattern": [
   "{N}种常见做法，哪种更适合你？聊聊{T}。",
   "{N} approaches to {T}. Which suits you best?"
  ],
  "example": {
   "N": [
    "3",
    "3"
   ],
   "T": [
    "图片压缩",
    "Image compression"
   ]
  }
 },
 {
  "id": 58,
  "category": 2,
  "topic": 13,
  "pattern": [
   "为了{D}，我会把时间花在这{N}件事上。",
   "Here are {N} things I’d prioritize to {D}."
  ],
  "example": {
   "D": [
    "少走回头路",
    "avoid doubling back"
   ],
   "N": [
    "4",
    "4"
   ]
  }
 },
 {
  "id": 59,
  "category": 2,
  "topic": 14,
  "pattern": [
   "关注{T}的朋友，试试这{N}个免费资源。",
   "Working on {T}? Try these {N} free resources."
  ],
  "example": {
   "N": [
    "5",
    "5"
   ],
   "T": [
    "课堂教学",
    "Teaching"
   ]
  }
 },
 {
  "id": 60,
  "category": 2,
  "topic": 15,
  "pattern": [
   "只讲{N}个例子，带你看懂{T}。",
   "A guide to {T} in just {N} examples."
  ],
  "example": {
   "N": [
    "3",
    "3"
   ],
   "T": [
    "邮件沟通",
    "Email"
   ]
  }
 },
 {
  "id": 61,
  "category": 2,
  "topic": 16,
  "pattern": [
   "关于{T}，新手问得最多的{N}个问题和答案。",
   "{N} common beginner questions about {T}, answered."
  ],
  "example": {
   "N": [
    "4",
    "4"
   ],
   "T": [
    "作品集设计",
    "portfolio design"
   ]
  }
 },
 {
  "id": 62,
  "category": 2,
  "topic": 17,
  "pattern": [
   "下次{A}时，可以删掉的{N}个多余步骤。",
   "{N} steps you can skip next time you {A}."
  ],
  "example": {
   "A": [
    "整理厨房",
    "organize the kitchen"
   ],
   "N": [
    "5",
    "5"
   ]
  }
 },
 {
  "id": 63,
  "category": 2,
  "topic": 18,
  "pattern": [
   "挑一条今天就试。这里有{N}个办法帮你{D}。",
   "Pick one to try today. Here are {N} ways to {D}."
  ],
  "example": {
   "D": [
    "用自己的话讲清一章内容",
    "explain a chapter in your own words"
   ],
   "N": [
    "3",
    "3"
   ]
  }
 },
 {
  "id": 64,
  "category": 2,
  "topic": 19,
  "pattern": [
   "我会用这{N}个问题判断一份{E}好不好用。",
   "{N} questions I’d use to assess a {E}."
  ],
  "example": {
   "E": [
    "播客提纲",
    "podcast outline"
   ],
   "N": [
    "4",
    "4"
   ]
  }
 },
 {
  "id": 65,
  "category": 2,
  "topic": 20,
  "pattern": [
   "关于{T}，这{N}条建议各有一个例外。",
   "{N} tips for {T}, each with an exception."
  ],
  "example": {
   "N": [
    "5",
    "5"
   ],
   "T": [
    "电商文案",
    "Product copy"
   ]
  }
 },
 {
  "id": 66,
  "category": 2,
  "topic": 21,
  "pattern": [
   "从准备到收尾，{N}步教你{A}。",
   "How to {A} in {N} steps, from prep to wrap-up."
  ],
  "example": {
   "A": [
    "做销售图表",
    "make a sales chart"
   ],
   "N": [
    "3",
    "3"
   ]
  }
 },
 {
  "id": 67,
  "category": 2,
  "topic": 22,
  "pattern": [
   "{N}个版本的{E}，你更喜欢哪一个？",
   "{N} versions of the same {E}. Which would you pick?"
  ],
  "example": {
   "E": [
    "会议纪要",
    "meeting summary"
   ],
   "N": [
    "4",
    "4"
   ]
  }
 },
 {
  "id": 68,
  "category": 2,
  "topic": 23,
  "pattern": [
   "想{D}，最容易忽略这{N}个动作。",
   "Trying to {D}? Beginners often miss these {N} steps."
  ],
  "example": {
   "D": [
    "让新手顺利跑通示例",
    "help beginners run the example"
   ],
   "N": [
    "5",
    "5"
   ]
  }
 },
 {
  "id": 69,
  "category": 2,
  "topic": 24,
  "pattern": [
   "把{T}讲给朋友听，我只会讲这{N}点。",
   "If a friend asked about {T}, I’d cover these {N} points."
  ],
  "example": {
   "N": [
    "3",
    "3"
   ],
   "T": [
    "手机摄影",
    "Phone photography"
   ]
  }
 },
 {
  "id": 70,
  "category": 2,
  "topic": 0,
  "pattern": [
   "如何{A}？这里有{N}种不同时间预算下的做法。",
   "How to {A} on {N} different budgets."
  ],
  "example": {
   "A": [
    "写一条推文",
    "write a post on X"
   ],
   "N": [
    "4",
    "4"
   ]
  }
 },
 {
  "id": 71,
  "category": 2,
  "topic": 1,
  "pattern": [
   "{N}个值得收藏的{T}案例，附逐个拆解。",
   "{N} examples of {T} worth saving, each explained."
  ],
  "example": {
   "N": [
    "5",
    "5"
   ],
   "T": [
    "产品摄影",
    "Product photos"
   ]
  }
 },
 {
  "id": 72,
  "category": 2,
  "topic": 2,
  "pattern": [
   "这{N}个信号说明你的{E}该调整了。",
   "{N} signs your {E} could use an edit."
  ],
  "example": {
   "E": [
    "购物对话",
    "shopping dialogue"
   ],
   "N": [
    "3",
    "3"
   ]
  }
 },
 {
  "id": 73,
  "category": 2,
  "topic": 3,
  "pattern": [
   "如果重新研究{T}，第一周我会做这{N}件事。",
   "Starting over with {T}? Here are {N} things I’d do in week one."
  ],
  "example": {
   "N": [
    "4",
    "4"
   ],
   "T": [
    "GitHub 项目筛选",
    "GitHub project discovery"
   ]
  }
 },
 {
  "id": 74,
  "category": 2,
  "topic": 4,
  "pattern": [
   "关于怎样{D}，我整理了{N}个能直接照做的建议。",
   "{N} practical tips you can follow to {D}."
  ],
  "example": {
   "D": [
    "保留原来的包装细节",
    "keep the original packaging intact"
   ],
   "N": [
    "5",
    "5"
   ]
  }
 },
 {
  "id": 75,
  "category": 2,
  "topic": 6,
  "pattern": [
   "{N}个关于{T}的误区，最后一个尤其容易漏。",
   "{N} myths about {T}. The last one is easy to miss."
  ],
  "example": {
   "N": [
    "3",
    "3"
   ],
   "T": [
    "自由职业",
    "Freelancing"
   ]
  }
 },
 {
  "id": 76,
  "category": 3,
  "topic": 9,
  "pattern": [
   "想{D}，我反而建议先别{G}。",
   "Want to {D}? Hold off on the urge to {G}."
  ],
  "example": {
   "D": [
    "把第一版交给用户试用",
    "get the first version into users’ hands"
   ],
   "G": [
    "做一整套后台",
    "build a full admin panel first"
   ]
  }
 },
 {
  "id": 77,
  "category": 3,
  "topic": 10,
  "pattern": [
   "{G}看似合理，什么时候反而会帮倒忙？",
   "It seems sensible to {G}. When does it backfire?"
  ],
  "example": {
   "G": [
    "把表格整页贴上去",
    "paste in an entire spreadsheet"
   ]
  }
 },
 {
  "id": 78,
  "category": 3,
  "topic": 11,
  "pattern": [
   "我对{T}有个不同看法。先试着少布置一点任务。",
   "My take on {T}? Try assigning less work."
  ],
  "example": {
   "T": [
    "亲子学习",
    "Learning at home"
   ]
  }
 },
 {
  "id": 79,
  "category": 3,
  "topic": 12,
  "pattern": [
   "如果{B}，多花时间就一定有用吗？",
   "If {B}, will more time really help?"
  ],
  "example": {
   "B": [
    "网页上的小图看起来很糊",
    "the thumbnails look blurry"
   ]
  }
 },
 {
  "id": 80,
  "category": 3,
  "topic": 13,
  "pattern": [
   "关于{T}，我不太认同这句“越多越好”。",
   "Why I question “more is better” when it comes to {T}."
  ],
  "example": {
   "T": [
    "旅行规划",
    "Travel planning"
   ]
  }
 },
 {
  "id": 81,
  "category": 3,
  "topic": 14,
  "pattern": [
   "有时为了{D}，你得先放弃一个习惯。",
   "Sometimes you need to drop a habit to {D}."
  ],
  "example": {
   "D": [
    "让学生独立修完一张新图",
    "help students edit a new image independently"
   ]
  }
 },
 {
  "id": 82,
  "category": 3,
  "topic": 15,
  "pattern": [
   "比起学会更多技巧，我会先练习{C}。",
   "Before learning more tricks, I’d practice one thing. {C}."
  ],
  "example": {
   "C": [
    "在结尾留一个明确的问题",
    "end with one specific question"
   ]
  }
 },
 {
  "id": 83,
  "category": 3,
  "topic": 16,
  "pattern": [
   "{A}，真的需要从准备工具开始吗？",
   "Do you really need new tools to {A}?"
  ],
  "example": {
   "A": [
    "整理设计作品集",
    "put together a design portfolio"
   ]
  }
 },
 {
  "id": 84,
  "category": 3,
  "topic": 17,
  "pattern": [
   "我会把“{G}”放到最后，理由很简单。",
   "I’d wait until the very end to {G}. Here’s why."
  ],
  "example": {
   "G": [
    "买一堆收纳盒",
    "buy a pile of bins first"
   ]
  }
 },
 {
  "id": 85,
  "category": 3,
  "topic": 18,
  "pattern": [
   "一份好的{E}，有时候看起来很普通。",
   "A great {E} can look surprisingly ordinary."
  ],
  "example": {
   "E": [
    "读书笔记",
    "reading note"
   ]
  }
 },
 {
  "id": 86,
  "category": 3,
  "topic": 19,
  "pattern": [
   "想学{T}，先找一个失败案例。",
   "Want to learn about {T}? Start with a failed attempt."
  ],
  "example": {
   "T": [
    "播客制作",
    "Podcasting"
   ]
  }
 },
 {
  "id": 87,
  "category": 3,
  "topic": 20,
  "pattern": [
   "如果只能给{T}新手一条建议，我会说，慢一点。",
   "My one tip for beginners in {T}? Slow down."
  ],
  "example": {
   "T": [
    "电商文案",
    "Product copy"
   ]
  }
 },
 {
  "id": 88,
  "category": 3,
  "topic": 21,
  "pattern": [
   "为什么我不建议每次都{G}？",
   "Why wouldn’t I always {G}?"
  ],
  "example": {
   "G": [
    "给每条线配上亮色",
    "give every line a bright color"
   ]
  }
 },
 {
  "id": 89,
  "category": 3,
  "topic": 22,
  "pattern": [
   "做减法也能{D}吗？我们试一次。",
   "Can doing less help you {D}? Let’s test it."
  ],
  "example": {
   "D": [
    "让每个人带着具体任务离开",
    "give everyone a clear next step"
   ]
  }
 },
 {
  "id": 90,
  "category": 3,
  "topic": 23,
  "pattern": [
   "{B}。也许你该改的是顺序。",
   "{B}. Maybe the order is what needs fixing."
  ],
  "example": {
   "B": [
    "读者在第一步就遇到了报错",
    "readers hit an error on step one"
   ]
  }
 },
 {
  "id": 91,
  "category": 3,
  "topic": 24,
  "pattern": [
   "{E}看起来越专业，就一定越好用吗？",
   "Does a more polished {E} always work better?"
  ],
  "example": {
   "E": [
    "夜景照片",
    "night shot"
   ]
  }
 },
 {
  "id": 92,
  "category": 3,
  "topic": 0,
  "pattern": [
   "这条关于{T}的常见建议，我只同意一半。",
   "I only half agree with this popular advice about {T}."
  ],
  "example": {
   "T": [
    "写推文",
    "Writing on X"
   ]
  }
 },
 {
  "id": 93,
  "category": 3,
  "topic": 1,
  "pattern": [
   "有一种情况，我宁愿重新{A}。",
   "There’s one case where I’d rather start over and {A} again."
  ],
  "example": {
   "A": [
    "给香水拍白底图",
    "shoot perfume on white"
   ]
  }
 },
 {
  "id": 94,
  "category": 3,
  "topic": 2,
  "pattern": [
   "{D}，未必需要更贵的工具。",
   "You may not need expensive tools to {D}."
  ],
  "example": {
   "D": [
    "用英语问清衣服的尺码",
    "ask for the right size in English"
   ]
  }
 },
 {
  "id": 95,
  "category": 3,
  "topic": 3,
  "pattern": [
   "如果今天才开始学{T}，我会先跳过入门教程。",
   "If I started learning about {T} today, I’d skip the tutorial at first."
  ],
  "example": {
   "T": [
    "GitHub 项目筛选",
    "GitHub project discovery"
   ]
  }
 },
 {
  "id": 96,
  "category": 3,
  "topic": 4,
  "pattern": [
   "为什么我宁可先{C}，也不急着{G}？",
   "Why would I rather {C} than rush to {G}?"
  ],
  "example": {
   "C": [
    "圈出不能改的区域",
    "mark the areas to preserve first"
   ],
   "G": [
    "让 AI 重画整张图",
    "ask AI to redraw the entire image"
   ]
  }
 },
 {
  "id": 97,
  "category": 3,
  "topic": 5,
  "pattern": [
   "关于{T}，经验有时也会让人看漏问题。",
   "How experience with {T} can create a blind spot."
  ],
  "example": {
   "T": [
    "视频剪辑",
    "Video editing"
   ]
  }
 },
 {
  "id": 98,
  "category": 3,
  "topic": 6,
  "pattern": [
   "你可以不同意，但我会先让新手自己试着{A}。",
   "You might disagree, but I’d let beginners {A} once on their own."
  ],
  "example": {
   "A": [
    "给客户报摄影费",
    "quote a photo shoot"
   ]
  }
 },
 {
  "id": 99,
  "category": 3,
  "topic": 7,
  "pattern": [
   "最值得改的，可能恰好是{E}里你最满意的部分。",
   "Your favorite part of the {E} might need the most work."
  ],
  "example": {
   "E": [
    "菜单照片",
    "menu photo"
   ]
  }
 },
 {
  "id": 100,
  "category": 3,
  "topic": 8,
  "pattern": [
   "想{D}？先给自己加一个限制试试。",
   "Want to {D}? Try adding one constraint."
  ],
  "example": {
   "D": [
    "讲清自己的贡献",
    "show your contribution"
   ]
  }
 },
 {
  "id": 101,
  "category": 4,
  "topic": 1,
  "pattern": [
   "同样是{A}，为什么一个{H}，另一个却{I}？",
   "Two people {A}. Why does one {H} while the other {I}?"
  ],
  "example": {
   "A": [
    "给香水拍白底图",
    "shoot perfume on white"
   ],
   "H": [
    "拍得像广告",
    "get a polished ad"
   ],
   "I": [
    "拍得像二手商品",
    "get a resale listing"
   ]
  }
 },
 {
  "id": 102,
  "category": 4,
  "topic": 13,
  "pattern": [
   "左边和右边的{E}，只差一个细节。",
   "The {E} on the left differs from the one on the right in one detail."
  ],
  "example": {
   "E": [
    "周末行程",
    "weekend itinerary"
   ]
  }
 },
 {
  "id": 103,
  "category": 4,
  "topic": 14,
  "pattern": [
   "先{G}和先{C}，差别在哪里？",
   "What changes if you {G} first versus {C} first?"
  ],
  "example": {
   "C": [
    "让学生自己讲一遍选工具的理由",
    "ask students to explain their tool choice"
   ],
   "G": [
    "让大家照着点菜单",
    "have everyone repeat the same clicks"
   ]
  }
 },
 {
  "id": 104,
  "category": 4,
  "topic": 15,
  "pattern": [
   "新手和老手看同一份{E}，先看的地方一样吗？",
   "What do a beginner and an expert notice first about the same {E}?"
  ],
  "example": {
   "E": [
    "合作邮件",
    "partnership email"
   ]
  }
 },
 {
  "id": 105,
  "category": 4,
  "topic": 16,
  "pattern": [
   "过去我习惯{G}，现在我会{C}。",
   "I used to {G}. Now I {C}."
  ],
  "example": {
   "C": [
    "把最相关的项目放在首页",
    "lead with the most relevant project"
   ],
   "G": [
    "按时间顺序罗列作品",
    "list projects chronologically"
   ]
  }
 },
 {
  "id": 106,
  "category": 4,
  "topic": 17,
  "pattern": [
   "给你两种{E}，你愿意留下哪版？",
   "Two versions of a {E}. Which would you keep?"
  ],
  "example": {
   "E": [
    "厨房收纳方案",
    "kitchen storage plan"
   ]
  }
 },
 {
  "id": 107,
  "category": 4,
  "topic": 18,
  "pattern": [
   "同一本书，两种{T}，哪种更方便回顾？",
   "One book, two approaches to {T}. Which makes review easier?"
  ],
  "example": {
   "T": [
    "读书笔记",
    "Reading"
   ]
  }
 },
 {
  "id": 108,
  "category": 4,
  "topic": 19,
  "pattern": [
   "一个人做和两个人合作，怎么{A}更顺手？",
   "Is it easier to {A} alone or with a partner?"
  ],
  "example": {
   "A": [
    "录一期访谈",
    "record an interview"
   ]
  }
 },
 {
  "id": 109,
  "category": 4,
  "topic": 20,
  "pattern": [
   "{A}，花十分钟和花一小时分别能做到哪一步？",
   "How far can you get in ten minutes versus an hour when you {A}?"
  ],
  "example": {
   "A": [
    "写商品详情页",
    "write a product page"
   ]
  }
 },
 {
  "id": 110,
  "category": 4,
  "topic": 21,
  "pattern": [
   "两种做法都能{D}，哪种更好上手？",
   "Two ways to {D}. Which one is easier to learn?"
  ],
  "example": {
   "D": [
    "让人一眼看到趋势变化",
    "make the trend easy to spot"
   ]
  }
 },
 {
  "id": 111,
  "category": 4,
  "topic": 22,
  "pattern": [
   "同一份{E}，修改前后的差别有多大？",
   "Take a look at the same {E} before and after editing."
  ],
  "example": {
   "E": [
    "会议纪要",
    "meeting summary"
   ]
  }
 },
 {
  "id": 112,
  "category": 4,
  "topic": 23,
  "pattern": [
   "按教程做和自己摸索，哪种更适合练习{T}？",
   "Following a tutorial or experimenting on your own? Two ways to learn about {T}."
  ],
  "example": {
   "T": [
    "博客写作",
    "blogging"
   ]
  }
 },
 {
  "id": 113,
  "category": 4,
  "topic": 24,
  "pattern": [
   "如果你想{D}，会选省时间的方案还是省钱的方案？",
   "Would you spend time or money to {D}?"
  ],
  "example": {
   "D": [
    "保留霓虹灯的颜色",
    "keep the neon colors intact"
   ]
  }
 },
 {
  "id": 114,
  "category": 4,
  "topic": 0,
  "pattern": [
   "我把{E}的精简版和完整版放在了一起。",
   "I put the short and full versions of the {E} side by side."
  ],
  "example": {
   "E": [
    "推文开头",
    "opening line"
   ]
  }
 },
 {
  "id": 115,
  "category": 4,
  "topic": 12,
  "pattern": [
   "同样的预算，两种完全不同的{T}思路。",
   "One budget, two very different approaches to {T}."
  ],
  "example": {
   "T": [
    "图片压缩",
    "Image compression"
   ]
  }
 },
 {
  "id": 116,
  "category": 4,
  "topic": 2,
  "pattern": [
   "有人先{G}，有人先{C}。你呢？",
   "Some people {G} first. Others {C}. What about you?"
  ],
  "example": {
   "C": [
    "用同一个句型轮流换词",
    "swap words in a single sentence pattern"
   ],
   "G": [
    "逐字背课文",
    "memorize a whole dialogue"
   ]
  }
 },
 {
  "id": 117,
  "category": 4,
  "topic": 3,
  "pattern": [
   "把{E}分别给同行和客户看，反馈会差多少？",
   "How would a peer and a client react to the same {E}?"
  ],
  "example": {
   "E": [
    "GitHub 收藏夹",
    "GitHub collection"
   ]
  }
 },
 {
  "id": 118,
  "category": 4,
  "topic": 4,
  "pattern": [
   "第一次{A}和第十次，哪些习惯变了？",
   "What changes between the first and tenth time you {A}?"
  ],
  "example": {
   "A": [
    "用 AI 修产品图",
    "retouch products with AI"
   ]
  }
 },
 {
  "id": 119,
  "category": 4,
  "topic": 5,
  "pattern": [
   "目标都是{D}，两种方法却从不同地方开始。",
   "Two ways to {D} with completely different starting points."
  ],
  "example": {
   "D": [
    "在前三秒交代看点",
    "show the highlight in three seconds"
   ]
  }
 },
 {
  "id": 120,
  "category": 4,
  "topic": 6,
  "pattern": [
   "好的{E}和勉强能用的，差在最后哪一步？",
   "Which final step turns an acceptable {E} into a great one?"
  ],
  "example": {
   "E": [
    "拍摄报价单",
    "photo estimate"
   ]
  }
 },
 {
  "id": 121,
  "category": 4,
  "topic": 7,
  "pattern": [
   "同样要{A}，有准备和没准备差在哪儿？",
   "How much does preparation matter when you {A}?"
  ],
  "example": {
   "A": [
    "给米线拍菜单照",
    "shoot a noodle dish for a menu"
   ]
  }
 },
 {
  "id": 122,
  "category": 4,
  "topic": 8,
  "pattern": [
   "一边照旧，一边只改一个动作。看看能不能{D}。",
   "One version stays the same. Can a single change in the other help us {D}?"
  ],
  "example": {
   "D": [
    "讲清自己的贡献",
    "show your contribution"
   ]
  }
 },
 {
  "id": 123,
  "category": 4,
  "topic": 9,
  "pattern": [
   "把两份{E}并排放，问题一下就明显了。",
   "Put the two versions of the {E} together and the problem stands out."
  ],
  "example": {
   "E": [
    "产品原型",
    "product prototype"
   ]
  }
 },
 {
  "id": 124,
  "category": 4,
  "topic": 10,
  "pattern": [
   "用同一套标准看这两版{E}，你会怎么打分？",
   "Using the same criteria, how would you rate these two versions of the {E}?"
  ],
  "example": {
   "E": [
    "汇报幻灯片",
    "presentation slide"
   ]
  }
 },
 {
  "id": 125,
  "category": 4,
  "topic": 11,
  "pattern": [
   "{G}，真的比逐题分析更容易{D}吗？",
   "If you {G}, does that make it any easier to {D}?"
  ],
  "example": {
   "D": [
    "找出孩子卡住的那一步",
    "pinpoint the tricky step"
   ],
   "G": [
    "重复刷整页练习",
    "repeat the whole worksheet"
   ]
  }
 },
 {
  "id": 126,
  "category": 5,
  "topic": 7,
  "pattern": [
   "只拍{N}碗{E}，为什么要花一整天？",
   "Why does it take a full day to photograph {N} bowls of {E}?"
  ],
  "example": {
   "E": [
    "米线",
    "rice noodles"
   ],
   "N": [
    "12",
    "12"
   ]
  }
 },
 {
  "id": 127,
  "category": 5,
  "topic": 16,
  "pattern": [
   "如果把{E}交给一个外行，他会先注意到什么？",
   "Show a newcomer your {E}. What will they notice first?"
  ],
  "example": {
   "E": [
    "作品集首页",
    "portfolio cover"
   ]
  }
 },
 {
  "id": 128,
  "category": 5,
  "topic": 17,
  "pattern": [
   "为什么每次一到关键时刻，{B}？",
   "Why is it that {B} right when it matters?"
  ],
  "example": {
   "B": [
    "常用的调料总是找不到",
    "the spices you need are never in reach"
   ]
  }
 },
 {
  "id": 129,
  "category": 5,
  "topic": 18,
  "pattern": [
   "猜猜我把{E}里哪一部分删掉了？",
   "Can you guess what I removed from the {E}?"
  ],
  "example": {
   "E": [
    "读书笔记",
    "reading note"
   ]
  }
 },
 {
  "id": 130,
  "category": 5,
  "topic": 19,
  "pattern": [
   "假如只有一部手机，你会怎么{A}？",
   "How would you {A} with just a phone?"
  ],
  "example": {
   "A": [
    "录一期访谈",
    "record an interview"
   ]
  }
 },
 {
  "id": 131,
  "category": 5,
  "topic": 20,
  "pattern": [
   "我想做个实验。连续一周，每天都{C}，会怎样？",
   "An experiment for the week. What happens if you only practice one move? {C}."
  ],
  "example": {
   "C": [
    "把参数换成日常使用场景",
    "translate specs into everyday situations"
   ]
  }
 },
 {
  "id": 132,
  "category": 5,
  "topic": 21,
  "pattern": [
   "如果把制作{T}的常规步骤倒过来，会发生什么？",
   "What if we reversed the usual steps in {T}?"
  ],
  "example": {
   "T": [
    "数据图表",
    "Charts"
   ]
  }
 },
 {
  "id": 133,
  "category": 5,
  "topic": 22,
  "pattern": [
   "有个细节能看出你是不是第一次{A}。猜得到吗？",
   "Can you spot the one detail that gives away a first attempt to {A}?"
  ],
  "example": {
   "A": [
    "开项目周会",
    "run a weekly check-in"
   ]
  }
 },
 {
  "id": 134,
  "category": 5,
  "topic": 23,
  "pattern": [
   "{B}。你猜我会先检查哪里？",
   "{B}. Can you guess what I’d check first?"
  ],
  "example": {
   "B": [
    "读者在第一步就遇到了报错",
    "readers hit an error on step one"
   ]
  }
 },
 {
  "id": 135,
  "category": 5,
  "topic": 24,
  "pattern": [
   "如果明天不能再{G}，你会怎么做？",
   "Imagine you can no longer {G}. What would you try instead?"
  ],
  "example": {
   "G": [
    "一味提亮暗部",
    "brighten every shadow"
   ]
  }
 },
 {
  "id": 136,
  "category": 5,
  "topic": 0,
  "pattern": [
   "给你十秒钟，能找出这段{E}的问题吗？",
   "Can you spot the issue in this {E} in ten seconds?"
  ],
  "example": {
   "E": [
    "推文开头",
    "opening line"
   ]
  }
 },
 {
  "id": 137,
  "category": 5,
  "topic": 1,
  "pattern": [
   "{A}的过程中，哪一步最容易被高估？",
   "Which step gets too much credit when you {A}?"
  ],
  "example": {
   "A": [
    "给香水拍白底图",
    "shoot perfume on white"
   ]
  }
 },
 {
  "id": 138,
  "category": 5,
  "topic": 2,
  "pattern": [
   "同样一份{E}，换个顺序会怎样？",
   "What happens if we rearrange the same {E}?"
  ],
  "example": {
   "E": [
    "购物对话",
    "shopping dialogue"
   ]
  }
 },
 {
  "id": 139,
  "category": 5,
  "topic": 3,
  "pattern": [
   "为了{D}，你会先向谁请教？",
   "Who would you ask first if you wanted to {D}?"
  ],
  "example": {
   "D": [
    "及时发现适合自己的工具",
    "spot useful tools as they appear"
   ]
  }
 },
 {
  "id": 140,
  "category": 5,
  "topic": 4,
  "pattern": [
   "只看开头，你能猜到这次{T}的结果吗？",
   "Can you predict the outcome of this {T} experiment from the first step?"
  ],
  "example": {
   "T": [
    "AI 修图",
    "AI retouching"
   ]
  }
 },
 {
  "id": 141,
  "category": 5,
  "topic": 5,
  "pattern": [
   "有个关于{T}的问题，我一直想试试看。",
   "There’s one question about {T} I’ve been wanting to test."
  ],
  "example": {
   "T": [
    "视频剪辑",
    "Video editing"
   ]
  }
 },
 {
  "id": 142,
  "category": 5,
  "topic": 6,
  "pattern": [
   "如果只能留一条规则帮助你{D}，你会留哪条？",
   "If you kept one rule to help you {D}, which would it be?"
  ],
  "example": {
   "D": [
    "让客户看懂每一笔费用",
    "show clients what each fee covers"
   ]
  }
 },
 {
  "id": 143,
  "category": 5,
  "topic": 15,
  "pattern": [
   "为什么我会把一份{F}放在手边？",
   "Why do I keep an {F} within reach?"
  ],
  "example": {
   "F": [
    "合作邀约范本",
    "outreach template"
   ]
  }
 },
 {
  "id": 144,
  "category": 5,
  "topic": 8,
  "pattern": [
   "能不能跳过最麻烦的步骤，照样{D}？",
   "Can you skip the hardest step and still {D}?"
  ],
  "example": {
   "D": [
    "讲清自己的贡献",
    "show your contribution"
   ]
  }
 },
 {
  "id": 145,
  "category": 5,
  "topic": 9,
  "pattern": [
   "给{E}做一次盲测，你觉得谁会选对？",
   "Who would pick the winning {E} in a blind test?"
  ],
  "example": {
   "E": [
    "产品原型",
    "product prototype"
   ]
  }
 },
 {
  "id": 146,
  "category": 5,
  "topic": 10,
  "pattern": [
   "如果换成第一次接触{T}的人来提问，会问什么？",
   "What would someone brand new to {T} ask?"
  ],
  "example": {
   "T": [
    "演示设计",
    "Presentations"
   ]
  }
 },
 {
  "id": 147,
  "category": 5,
  "topic": 11,
  "pattern": [
   "假设没人提醒你，你会想起来{C}吗？",
   "Without a reminder, would you remember to {C}?"
  ],
  "example": {
   "C": [
    "把错题按原因分组",
    "group mistakes by cause"
   ]
  }
 },
 {
  "id": 148,
  "category": 5,
  "topic": 12,
  "pattern": [
   "{B}。这个问题最早是在哪一步出现的？",
   "{B}. How early in the process did it go wrong?"
  ],
  "example": {
   "B": [
    "网页上的小图看起来很糊",
    "the thumbnails look blurry"
   ]
  }
 },
 {
  "id": 149,
  "category": 5,
  "topic": 13,
  "pattern": [
   "学着自己{A}，最难的是什么？",
   "What’s the hardest part of learning to {A}?"
  ],
  "example": {
   "A": [
    "安排周末旅行",
    "plan a weekend trip"
   ]
  }
 },
 {
  "id": 150,
  "category": 5,
  "topic": 14,
  "pattern": [
   "只看最终的{E}，你能还原制作过程吗？",
   "Can you reconstruct the process just by looking at the finished {E}?"
  ],
  "example": {
   "E": [
    "课堂练习",
    "class exercise"
   ]
  }
 },
 {
  "id": 151,
  "category": 6,
  "topic": 18,
  "pattern": [
   "第一次{A}？从这个小动作开始。{C}。",
   "First time trying to {A}? Start small. {C}."
  ],
  "example": {
   "A": [
    "整理读书笔记",
    "take reading notes"
   ],
   "C": [
    "合上书写一句自己的理解",
    "close the book and write a takeaway"
   ]
  }
 },
 {
  "id": 152,
  "category": 6,
  "topic": 19,
  "pattern": [
   "手边没有专业设备，也可以试着{D}。",
   "No professional gear handy? You can still try to {D}."
  ],
  "example": {
   "D": [
    "聊出有细节的故事",
    "draw out a vivid story"
   ]
  }
 },
 {
  "id": 153,
  "category": 6,
  "topic": 20,
  "pattern": [
   "就算只会最基础的操作，也能这样{A}。",
   "Know just the basics? Here’s a way to {A}."
  ],
  "example": {
   "A": [
    "写商品详情页",
    "write a product page"
   ]
  }
 },
 {
  "id": 154,
  "category": 6,
  "topic": 21,
  "pattern": [
   "想试试做{T}？这份入门练习只需要十分钟。",
   "Curious about {T}? Try this ten-minute starter exercise."
  ],
  "example": {
   "T": [
    "数据图表",
    "Charts"
   ]
  }
 },
 {
  "id": 155,
  "category": 6,
  "topic": 22,
  "pattern": [
   "哪怕你第一次带团队，也可以试试这样{A}。",
   "Leading a team for the first time? Here’s one way to {A}."
  ],
  "example": {
   "A": [
    "开项目周会",
    "run a weekly check-in"
   ]
  }
 },
 {
  "id": 156,
  "category": 6,
  "topic": 23,
  "pattern": [
   "零基础学{T}，今天只练一个动作。",
   "New to {T}? Practice just one move today."
  ],
  "example": {
   "T": [
    "博客写作",
    "blogging"
   ]
  }
 },
 {
  "id": 157,
  "category": 6,
  "topic": 24,
  "pattern": [
   "如果你不知道怎么{A}，先照着这个例子走一遍。",
   "Unsure how to {A}? Walk through this example first."
  ],
  "example": {
   "A": [
    "用手机拍夜景",
    "take night photos on a phone"
   ]
  }
 },
 {
  "id": 158,
  "category": 6,
  "topic": 0,
  "pattern": [
   "想{D}？先从自己手头的材料开始。",
   "Want to {D}? Start with what you have on hand."
  ],
  "example": {
   "D": [
    "让人愿意读第二句",
    "get people to read the next line"
   ]
  }
 },
 {
  "id": 159,
  "category": 6,
  "topic": 1,
  "pattern": [
   "没做过{E}？这里有一个能直接修改的例子。",
   "Never made a {E}? Here’s an example you can adapt."
  ],
  "example": {
   "E": [
    "香水产品图",
    "perfume shot"
   ]
  }
 },
 {
  "id": 160,
  "category": 6,
  "topic": 2,
  "pattern": [
   "不必等到准备齐全才{A}。第一步可以很小。",
   "You don’t need a perfect setup to {A}. Here’s a small first step."
  ],
  "example": {
   "A": [
    "练习英语口语",
    "practice speaking English"
   ]
  }
 },
 {
  "id": 161,
  "category": 6,
  "topic": 3,
  "pattern": [
   "给完全没接触过{T}的人，一份从零开始的练习。",
   "A first exercise for anyone completely new to {T}."
  ],
  "example": {
   "T": [
    "GitHub 项目筛选",
    "GitHub project discovery"
   ]
  }
 },
 {
  "id": 162,
  "category": 6,
  "topic": 4,
  "pattern": [
   "不用背术语，也能弄懂怎么{D}。",
   "Learn how to {D} without memorizing jargon."
  ],
  "example": {
   "D": [
    "保留原来的包装细节",
    "keep the original packaging intact"
   ]
  }
 },
 {
  "id": 163,
  "category": 6,
  "topic": 5,
  "pattern": [
   "如果你觉得{A}太难，先完成一个简化版。",
   "If it feels hard to {A}, try this simpler version."
  ],
  "example": {
   "A": [
    "剪一条探店视频",
    "edit a restaurant video"
   ]
  }
 },
 {
  "id": 164,
  "category": 6,
  "topic": 6,
  "pattern": [
   "不想下载新软件？试试这样{D}。",
   "Prefer not to install another app? Try this way to {D}."
  ],
  "example": {
   "D": [
    "让客户看懂每一笔费用",
    "show clients what each fee covers"
   ]
  }
 },
 {
  "id": 165,
  "category": 6,
  "topic": 7,
  "pattern": [
   "只用现成的{F}，带你走完第一遍。",
   "Follow along for your first attempt with this ready-made {F}."
  ],
  "example": {
   "F": [
    "摆盘示意图",
    "plating diagram"
   ]
  }
 },
 {
  "id": 166,
  "category": 6,
  "topic": 8,
  "pattern": [
   "没经验也能检查自己的{E}。只用回答这两个问题。",
   "Two questions to check your {E}, even as a beginner."
  ],
  "example": {
   "E": [
    "项目描述",
    "project description"
   ]
  }
 },
 {
  "id": 167,
  "category": 6,
  "topic": 9,
  "pattern": [
   "没时间系统学{T}？先看这一个例子。",
   "No time for a course on {T}? Start with this example."
  ],
  "example": {
   "T": [
    "独立开发",
    "Indie development"
   ]
  }
 },
 {
  "id": 168,
  "category": 6,
  "topic": 10,
  "pattern": [
   "想学{A}，先模仿一个看得懂的片段。",
   "To learn how to {A}, copy one small step you understand."
  ],
  "example": {
   "A": [
    "做汇报幻灯片",
    "make a slide deck"
   ]
  }
 },
 {
  "id": 169,
  "category": 6,
  "topic": 11,
  "pattern": [
   "把{A}拆成三件小事，今天先做第一件。",
   "Three small steps to {A}. Just do the first one today."
  ],
  "example": {
   "A": [
    "陪孩子练口算",
    "practice mental math with your child"
   ]
  }
 },
 {
  "id": 170,
  "category": 6,
  "topic": 12,
  "pattern": [
   "教你用最熟悉的方法，试着{D}。",
   "Use a familiar method to {D}."
  ],
  "example": {
   "D": [
    "让缩略图保留细节",
    "keep thumbnails sharp"
   ]
  }
 },
 {
  "id": 171,
  "category": 6,
  "topic": 13,
  "pattern": [
   "不用花钱买课，先用这道题测试一下你的{T}基础。",
   "Before paying for a course, test your grasp of {T} with this exercise."
  ],
  "example": {
   "T": [
    "旅行规划",
    "Travel planning"
   ]
  }
 },
 {
  "id": 172,
  "category": 6,
  "topic": 14,
  "pattern": [
   "只剩两分钟就下课了？可以试试{C}。",
   "Two minutes left in class? Try one thing. {C}."
  ],
  "example": {
   "C": [
    "让学生自己讲一遍选工具的理由",
    "ask students to explain their tool choice"
   ]
  }
 },
 {
  "id": 173,
  "category": 6,
  "topic": 15,
  "pattern": [
   "还没想好怎么{A}？先回答一个简单的问题。",
   "Not sure how to {A}? Answer one simple question first."
  ],
  "example": {
   "A": [
    "写合作邮件",
    "write a partnership email"
   ]
  }
 },
 {
  "id": 174,
  "category": 6,
  "topic": 16,
  "pattern": [
   "给第一次接触{T}的朋友留了一份{F}。",
   "New to {T}? Here’s a {F} to get you started."
  ],
  "example": {
   "F": [
    "作品集排版框架",
    "portfolio layout"
   ],
   "T": [
    "作品集设计",
    "portfolio design"
   ]
  }
 },
 {
  "id": 175,
  "category": 6,
  "topic": 17,
  "pattern": [
   "只看一张对照图，学会检查自己的{E}。",
   "Use this side-by-side example to review your own {E}."
  ],
  "example": {
   "E": [
    "厨房收纳方案",
    "kitchen storage plan"
   ]
  }
 },
 {
  "id": 176,
  "category": 7,
  "topic": 21,
  "pattern": [
   "{B}？别急着{G}，{C}。",
   "{B}? Before you {G}, try this. {C}."
  ],
  "example": {
   "B": [
    "听众分不清哪条线最重要",
    "viewers cannot tell which line matters"
   ],
   "C": [
    "只给关键曲线加颜色",
    "use color on the key line alone"
   ],
   "G": [
    "给每条线配上亮色",
    "give every line a bright color"
   ]
  }
 },
 {
  "id": 177,
  "category": 7,
  "topic": 22,
  "pattern": [
   "{A}之前，先排查这三个容易忽略的问题。",
   "Before you {A}, check for these three common oversights."
  ],
  "example": {
   "A": [
    "开项目周会",
    "run a weekly check-in"
   ]
  }
 },
 {
  "id": 178,
  "category": 7,
  "topic": 23,
  "pattern": [
   "{G}之前，有个条件得先确认。",
   "Check one condition before you {G}."
  ],
  "example": {
   "G": [
    "直接贴出一大段代码",
    "open with a wall of code"
   ]
  }
 },
 {
  "id": 179,
  "category": 7,
  "topic": 24,
  "pattern": [
   "{E}看起来没问题？再检查一下这个地方。",
   "Does your {E} look fine? Check this spot again."
  ],
  "example": {
   "E": [
    "夜景照片",
    "night shot"
   ]
  }
 },
 {
  "id": 180,
  "category": 7,
  "topic": 0,
  "pattern": [
   "如果{B}，试着回到上一步找原因。",
   "If {B}, go back one step to find the cause."
  ],
  "example": {
   "B": [
    "读者看完第一句就划走了",
    "readers scroll past the first line"
   ]
  }
 },
 {
  "id": 181,
  "category": 7,
  "topic": 1,
  "pattern": [
   "新手学{T}，这两个步骤千万别弄反。",
   "New to {T}? Watch the order of these two steps."
  ],
  "example": {
   "T": [
    "产品摄影",
    "Product photos"
   ]
  }
 },
 {
  "id": 182,
  "category": 7,
  "topic": 2,
  "pattern": [
   "你想{D}，却一直在{G}？",
   "Trying to {D} while you still {G}?"
  ],
  "example": {
   "D": [
    "用英语问清衣服的尺码",
    "ask for the right size in English"
   ],
   "G": [
    "逐字背课文",
    "memorize a whole dialogue"
   ]
  }
 },
 {
  "id": 183,
  "category": 7,
  "topic": 3,
  "pattern": [
   "关于{T}，有一条建议需要分情况用。",
   "One piece of advice about {T} comes with a caveat."
  ],
  "example": {
   "T": [
    "GitHub 项目筛选",
    "GitHub project discovery"
   ]
  }
 },
 {
  "id": 184,
  "category": 7,
  "topic": 4,
  "pattern": [
   "每次{A}前，我会先排除这种情况。",
   "Before I {A}, I rule out this possibility."
  ],
  "example": {
   "A": [
    "用 AI 修产品图",
    "retouch products with AI"
   ]
  }
 },
 {
  "id": 185,
  "category": 7,
  "topic": 5,
  "pattern": [
   "{B}？最容易犯的错就是急着重来。",
   "When {B}, starting over too quickly can be a mistake."
  ],
  "example": {
   "B": [
    "最精彩的镜头埋在了片尾",
    "the best shot is buried at the end"
   ]
  }
 },
 {
  "id": 186,
  "category": 7,
  "topic": 6,
  "pattern": [
   "下一次动手{A}前，先把这张清单过一遍。",
   "Run through this checklist next time you {A}."
  ],
  "example": {
   "A": [
    "给客户报摄影费",
    "quote a photo shoot"
   ]
  }
 },
 {
  "id": 187,
  "category": 7,
  "topic": 7,
  "pattern": [
   "别等到最后才发现{B}。这个问题可以提前查。",
   "Don’t wait until the end to discover that {B}. Check early."
  ],
  "example": {
   "B": [
    "配菜把主料全盖住了",
    "the garnish hides the main ingredient"
   ]
  }
 },
 {
  "id": 188,
  "category": 7,
  "topic": 8,
  "pattern": [
   "检查{E}时，只看整体很容易漏掉这里。",
   "Reviewing your {E}? A quick glance can miss this detail."
  ],
  "example": {
   "E": [
    "项目描述",
    "project description"
   ]
  }
 },
 {
  "id": 189,
  "category": 7,
  "topic": 9,
  "pattern": [
   "为什么我不建议新手一上来就{G}？",
   "Why do I advise beginners to wait before they {G}?"
  ],
  "example": {
   "G": [
    "做一整套后台",
    "build a full admin panel first"
   ]
  }
 },
 {
  "id": 190,
  "category": 7,
  "topic": 10,
  "pattern": [
   "{B}。先分清这是方法问题还是顺序问题。",
   "{B}. Is it the method or the order of the steps?"
  ],
  "example": {
   "B": [
    "观众看完一页还不知道重点",
    "the audience misses the point"
   ]
  }
 },
 {
  "id": 191,
  "category": 7,
  "topic": 11,
  "pattern": [
   "如果重做一遍{E}，我会避开这两个坑。",
   "Two mistakes I’d avoid if I redid this {E}."
  ],
  "example": {
   "E": [
    "口算练习",
    "math drill"
   ]
  }
 },
 {
  "id": 192,
  "category": 7,
  "topic": 12,
  "pattern": [
   "学会{A}之后，还有个容易养成的坏习惯。",
   "One bad habit to watch for once you learn to {A}."
  ],
  "example": {
   "A": [
    "给网站压缩图片",
    "compress images for a website"
   ]
  }
 },
 {
  "id": 193,
  "category": 7,
  "topic": 13,
  "pattern": [
   "关于{T}，这两个看似相同的问题要分开处理。",
   "Two similar problems in {T} that need different fixes."
  ],
  "example": {
   "T": [
    "旅行规划",
    "Travel planning"
   ]
  }
 },
 {
  "id": 194,
  "category": 7,
  "topic": 14,
  "pattern": [
   "你以为快做完了？先看看能不能{D}。",
   "Think you’re done? First check whether you can {D}."
  ],
  "example": {
   "D": [
    "让学生独立修完一张新图",
    "help students edit a new image independently"
   ]
  }
 },
 {
  "id": 195,
  "category": 7,
  "topic": 15,
  "pattern": [
   "遇到瓶颈时，先放下“{G}”这个习惯，看看问题还在不在。",
   "Stuck? What changes if you stop trying to {G}?"
  ],
  "example": {
   "G": [
    "在开头写一大段公司简介",
    "open with a long company history"
   ]
  }
 },
 {
  "id": 196,
  "category": 7,
  "topic": 16,
  "pattern": [
   "如果你一直没法{D}，先对照这两个反例。",
   "Struggling to {D}? Look at these two failed attempts first."
  ],
  "example": {
   "D": [
    "展示自己解决问题的能力",
    "show how you solve problems"
   ]
  }
 },
 {
  "id": 197,
  "category": 7,
  "topic": 17,
  "pattern": [
   "{E}定下来之前，我会做一次反向检查。",
   "Before sharing a {E}, I check it in reverse."
  ],
  "example": {
   "E": [
    "厨房收纳方案",
    "kitchen storage plan"
   ]
  }
 },
 {
  "id": 198,
  "category": 7,
  "topic": 18,
  "pattern": [
   "{B}？原因可能比你想的更早出现。",
   "The reason why {B} might be hiding in an earlier step."
  ],
  "example": {
   "B": [
    "摘了很多句子却想不起书的内容",
    "you remember little despite all the highlights"
   ]
  }
 },
 {
  "id": 199,
  "category": 7,
  "topic": 19,
  "pattern": [
   "{G}很方便，但这两种情况要慎用。",
   "It’s convenient to {G}. Here are two times to be careful."
  ],
  "example": {
   "G": [
    "照着嘉宾简历逐条提问",
    "go through the guest’s résumé line by line"
   ]
  }
 },
 {
  "id": 200,
  "category": 7,
  "topic": 20,
  "pattern": [
   "想{D}，有一个细节最好别省。",
   "One detail you shouldn’t skip if you want to {D}."
  ],
  "example": {
   "D": [
    "帮顾客判断是否适合自己",
    "help customers decide if it fits their needs"
   ]
  }
 },
 {
  "id": 201,
  "category": 8,
  "topic": 24,
  "pattern": [
   "把{A}变成固定流程，哪些步骤可以复用？",
   "Which steps can you reuse every time you {A}?"
  ],
  "example": {
   "A": [
    "用手机拍夜景",
    "take night photos on a phone"
   ]
  }
 },
 {
  "id": 202,
  "category": 8,
  "topic": 0,
  "pattern": [
   "下次{A}赶时间，优先做这一件事。{C}。",
   "In a rush to {A}? Do this first. {C}."
  ],
  "example": {
   "A": [
    "写一条推文",
    "write a post on X"
   ],
   "C": [
    "直接亮出最有意思的结果",
    "lead with the most interesting result"
   ]
  }
 },
 {
  "id": 203,
  "category": 8,
  "topic": 1,
  "pattern": [
   "我会提前准备一份{F}，省得每次从零开始。",
   "I keep an {F} ready so I don’t start from scratch."
  ],
  "example": {
   "F": [
    "单灯布光图",
    "one-light setup diagram"
   ]
  }
 },
 {
  "id": 204,
  "category": 8,
  "topic": 2,
  "pattern": [
   "不想反复{G}？试试把准备工作集中做完。",
   "Tired of having to {G}? Batch the prep work."
  ],
  "example": {
   "G": [
    "逐字背课文",
    "memorize a whole dialogue"
   ]
  }
 },
 {
  "id": 205,
  "category": 8,
  "topic": 3,
  "pattern": [
   "每次{A}都很慢？先把最重复的一步找出来。",
   "Does it take too long to {A}? Find the step you repeat most."
  ],
  "example": {
   "A": [
    "找开源工具",
    "find open-source tools"
   ]
  }
 },
 {
  "id": 206,
  "category": 8,
  "topic": 4,
  "pattern": [
   "只有十分钟，怎样才能更快{D}？",
   "Ten minutes to spare. What’s a faster way to {D}?"
  ],
  "example": {
   "D": [
    "保留原来的包装细节",
    "keep the original packaging intact"
   ]
  }
 },
 {
  "id": 207,
  "category": 8,
  "topic": 5,
  "pattern": [
   "用一份{F}，把来回确认的内容一次写清。",
   "Use a {F} to cut down on back-and-forth."
  ],
  "example": {
   "F": [
    "短视频分镜表",
    "storyboard sheet"
   ]
  }
 },
 {
  "id": 208,
  "category": 8,
  "topic": 6,
  "pattern": [
   "{B}。与其反复返工，不如提前{C}。",
   "{B}. Save a round of revisions with one early step. {C}."
  ],
  "example": {
   "B": [
    "客户看完报价就没回音了",
    "clients go quiet after seeing the quote"
   ],
   "C": [
    "按交付内容拆开报价",
    "itemize the deliverables"
   ]
  }
 },
 {
  "id": 209,
  "category": 8,
  "topic": 7,
  "pattern": [
   "我把{A}分成了两轮，一轮只做一件事。",
   "My two-pass method to {A}, with one job per pass."
  ],
  "example": {
   "A": [
    "给米线拍菜单照",
    "shoot a noodle dish for a menu"
   ]
  }
 },
 {
  "id": 210,
  "category": 8,
  "topic": 8,
  "pattern": [
   "当你需要反复{A}，最值得保存的是什么？",
   "When you often need to {A}, what’s worth saving?"
  ],
  "example": {
   "A": [
    "写项目经历",
    "write about past projects"
   ]
  }
 },
 {
  "id": 211,
  "category": 8,
  "topic": 9,
  "pattern": [
   "{T}太花时间？先删掉一个没必要的决定。",
   "Does {T} take too long? Remove one unnecessary decision."
  ],
  "example": {
   "T": [
    "独立开发",
    "Indie development"
   ]
  }
 },
 {
  "id": 212,
  "category": 8,
  "topic": 10,
  "pattern": [
   "给{E}做个可复用的底稿，下次只改关键部分。",
   "Turn your {E} into a reusable draft. Next time, edit just the essentials."
  ],
  "example": {
   "E": [
    "汇报幻灯片",
    "presentation slide"
   ]
  }
 },
 {
  "id": 213,
  "category": 8,
  "topic": 11,
  "pattern": [
   "想少返工，先{C}。",
   "Want fewer revisions? {C}."
  ],
  "example": {
   "C": [
    "把错题按原因分组",
    "group mistakes by cause"
   ]
  }
 },
 {
  "id": 214,
  "category": 8,
  "topic": 12,
  "pattern": [
   "如果只能花一半时间{A}，你会省掉哪一步？",
   "If you had half the time to {A}, what would you skip?"
  ],
  "example": {
   "A": [
    "给网站压缩图片",
    "compress images for a website"
   ]
  }
 },
 {
  "id": 215,
  "category": 8,
  "topic": 13,
  "pattern": [
   "把{T}里重复的工作写成清单，第一项是这个。",
   "Make a checklist for recurring tasks in {T}. Here’s the first item."
  ],
  "example": {
   "T": [
    "旅行规划",
    "Travel planning"
   ]
  }
 },
 {
  "id": 216,
  "category": 8,
  "topic": 14,
  "pattern": [
   "{A}时，这两件事可以一起做。",
   "Two things you can combine when you {A}."
  ],
  "example": {
   "A": [
    "教新手用 Photoshop",
    "teach Photoshop to beginners"
   ]
  }
 },
 {
  "id": 217,
  "category": 8,
  "topic": 15,
  "pattern": [
   "怎样用上一次的{E}给这一次省点时间？",
   "How can your last {E} save you time on this one?"
  ],
  "example": {
   "E": [
    "合作邮件",
    "partnership email"
   ]
  }
 },
 {
  "id": 218,
  "category": 8,
  "topic": 16,
  "pattern": [
   "我会在开始前留出两分钟，专门用来{C}。",
   "I’d set aside two minutes at the start to {C}."
  ],
  "example": {
   "C": [
    "把最相关的项目放在首页",
    "lead with the most relevant project"
   ]
  }
 },
 {
  "id": 219,
  "category": 8,
  "topic": 17,
  "pattern": [
   "一到{A}就拖延？把第一步缩短到一分钟。",
   "Putting off the moment you {A}? Try a one-minute first step."
  ],
  "example": {
   "A": [
    "整理厨房",
    "organize the kitchen"
   ]
  }
 },
 {
  "id": 220,
  "category": 8,
  "topic": 18,
  "pattern": [
   "只改一下先后顺序，看看能不能更快{D}。",
   "Try a different order and see if you can {D} faster."
  ],
  "example": {
   "D": [
    "用自己的话讲清一章内容",
    "explain a chapter in your own words"
   ]
  }
 },
 {
  "id": 221,
  "category": 8,
  "topic": 19,
  "pattern": [
   "时间有限时，我只用这三条标准检查{E}。",
   "Short on time? I use just three criteria to review a {E}."
  ],
  "example": {
   "E": [
    "播客提纲",
    "podcast outline"
   ]
  }
 },
 {
  "id": 222,
  "category": 8,
  "topic": 20,
  "pattern": [
   "把{A}的准备工作留到前一天，效果如何？",
   "What if you do the prep a day before you {A}?"
  ],
  "example": {
   "A": [
    "写商品详情页",
    "write a product page"
   ]
  }
 },
 {
  "id": 223,
  "category": 8,
  "topic": 21,
  "pattern": [
   "我给{T}留了一个固定的收尾动作，下次能接着做。",
   "My wrap-up routine for {T} makes it easier to pick up where I left off."
  ],
  "example": {
   "T": [
    "数据图表",
    "Charts"
   ]
  }
 },
 {
  "id": 224,
  "category": 8,
  "topic": 22,
  "pattern": [
   "与其每次重新查，不如把{F}放在手边。",
   "Keep an {F} handy instead of looking everything up again."
  ],
  "example": {
   "F": [
    "行动项模板",
    "action tracker"
   ]
  }
 },
 {
  "id": 225,
  "category": 8,
  "topic": 23,
  "pattern": [
   "不想在最后一刻重做{E}？先做个小样。",
   "Want to avoid redoing your {E} at the last minute? Make a quick sample."
  ],
  "example": {
   "E": [
    "技术教程",
    "tutorial"
   ]
  }
 },
 {
  "id": 226,
  "category": 9,
  "topic": 2,
  "pattern": [
   "这份{F}可以直接复制，填上自己的内容就能用。",
   "Copy this {F} and fill in your own details."
  ],
  "example": {
   "F": [
    "英语购物句型卡",
    "shopping phrase sheet"
   ]
  }
 },
 {
  "id": 227,
  "category": 9,
  "topic": 3,
  "pattern": [
   "想{D}？送你一份我整理的{F}。",
   "Want to {D}? Here’s a free {F} I put together."
  ],
  "example": {
   "D": [
    "及时发现适合自己的工具",
    "spot useful tools as they appear"
   ],
   "F": [
    "项目筛选清单",
    "project checklist"
   ]
  }
 },
 {
  "id": 228,
  "category": 9,
  "topic": 4,
  "pattern": [
   "准备{A}的朋友，可以先收下这份{F}。",
   "Planning to {A}? Grab this {F} first."
  ],
  "example": {
   "A": [
    "用 AI 修产品图",
    "retouch products with AI"
   ],
   "F": [
    "局部修图提示词",
    "retouching prompt"
   ]
  }
 },
 {
  "id": 229,
  "category": 9,
  "topic": 5,
  "pattern": [
   "我把{T}常用的资料整理到了一页，免费分享。",
   "My go-to resources for {T}, collected on one free page."
  ],
  "example": {
   "T": [
    "视频剪辑",
    "Video editing"
   ]
  }
 },
 {
  "id": 230,
  "category": 9,
  "topic": 6,
  "pattern": [
   "{B}？这份{F}附带一个完整示例。",
   "{B}? This {F} includes a worked example."
  ],
  "example": {
   "B": [
    "客户看完报价就没回音了",
    "clients go quiet after seeing the quote"
   ],
   "F": [
    "摄影报价模板",
    "estimate template"
   ]
  }
 },
 {
  "id": 231,
  "category": 9,
  "topic": 7,
  "pattern": [
   "空白版和填好的示例版，都放在这份{F}里了。",
   "This {F} includes a blank version and a completed example."
  ],
  "example": {
   "F": [
    "摆盘示意图",
    "plating diagram"
   ]
  }
 },
 {
  "id": 232,
  "category": 9,
  "topic": 8,
  "pattern": [
   "围绕{T}，我做了一份可以反复用的{F}。",
   "A reusable {F} for beginners in {T}."
  ],
  "example": {
   "F": [
    "简历改写对照表",
    "résumé rewrite guide"
   ],
   "T": [
    "求职简历",
    "Résumés"
   ]
  }
 },
 {
  "id": 233,
  "category": 9,
  "topic": 9,
  "pattern": [
   "这份{F}是怎么用的？我拿自己的例子演示一遍。",
   "How does this {F} work? I’ll show you with my own example."
  ],
  "example": {
   "F": [
    "上线检查表",
    "launch checklist"
   ]
  }
 },
 {
  "id": 234,
  "category": 9,
  "topic": 10,
  "pattern": [
   "不想从零开始？这里有一份可以改的{E}。",
   "Don’t want to start from scratch? Here’s an editable {E}."
  ],
  "example": {
   "E": [
    "汇报幻灯片",
    "presentation slide"
   ]
  }
 },
 {
  "id": 235,
  "category": 9,
  "topic": 11,
  "pattern": [
   "把这份{F}存下来，下次{A}就能用上。",
   "Save this {F} for the next time you {A}."
  ],
  "example": {
   "A": [
    "陪孩子练口算",
    "practice mental math with your child"
   ],
   "F": [
    "错题记录表",
    "mistake tracker"
   ]
  }
 },
 {
  "id": 236,
  "category": 9,
  "topic": 12,
  "pattern": [
   "关于怎么{D}，我整理了三份免费资料。",
   "Three free resources to help you {D}."
  ],
  "example": {
   "D": [
    "让缩略图保留细节",
    "keep thumbnails sharp"
   ]
  }
 },
 {
  "id": 237,
  "category": 9,
  "topic": 13,
  "pattern": [
   "一份{F}，两种用法，附操作演示。",
   "One {F}, two ways to use it, and a quick demo."
  ],
  "example": {
   "F": [
    "两日游路线表",
    "two-day itinerary template"
   ]
  }
 },
 {
  "id": 238,
  "category": 9,
  "topic": 14,
  "pattern": [
   "做完{E}不知道怎么检查？试试这份{F}。",
   "Finished your {E}? Review it with this {F}."
  ],
  "example": {
   "E": [
    "课堂练习",
    "class exercise"
   ],
   "F": [
    "修图练习包",
    "editing practice pack"
   ]
  }
 },
 {
  "id": 239,
  "category": 9,
  "topic": 15,
  "pattern": [
   "我把{A}的流程做成了一份{F}，分享给你。",
   "I turned the steps I use to {A} into an {F} you can keep."
  ],
  "example": {
   "A": [
    "写合作邮件",
    "write a partnership email"
   ],
   "F": [
    "合作邀约范本",
    "outreach template"
   ]
  }
 },
 {
  "id": 240,
  "category": 9,
  "topic": 16,
  "pattern": [
   "零基础学{T}，这份资料按练习顺序排好了。",
   "Starting from scratch with {T}? These resources are in practice order."
  ],
  "example": {
   "T": [
    "作品集设计",
    "portfolio design"
   ]
  }
 },
 {
  "id": 241,
  "category": 9,
  "topic": 17,
  "pattern": [
   "分享一份{F}。先看第一项，跟着做一次。",
   "Here’s a {F}. Follow along with the first item."
  ],
  "example": {
   "F": [
    "厨房分区清单",
    "kitchen zone checklist"
   ]
  }
 },
 {
  "id": 242,
  "category": 9,
  "topic": 18,
  "pattern": [
   "如果你身边有人正准备{A}，这份清单可以转给他。",
   "Know someone about to {A}? Share this checklist with them."
  ],
  "example": {
   "A": [
    "整理读书笔记",
    "take reading notes"
   ]
  }
 },
 {
  "id": 243,
  "category": 9,
  "topic": 19,
  "pattern": [
   "免费分享一份{F}，顺便讲讲怎么改成自己的版本。",
   "A free {F} and a quick guide to adapting it."
  ],
  "example": {
   "F": [
    "访谈问题库",
    "interview question bank"
   ]
  }
 },
 {
  "id": 244,
  "category": 9,
  "topic": 20,
  "pattern": [
   "每次{A}都要翻资料？我把常用的放在了一起。",
   "Always hunting for references when you {A}? Here’s my collection."
  ],
  "example": {
   "A": [
    "写商品详情页",
    "write a product page"
   ]
  }
 },
 {
  "id": 245,
  "category": 9,
  "topic": 21,
  "pattern": [
   "这份{F}可以打印，也可以在手机上看。",
   "Print this {F} or keep it on your phone."
  ],
  "example": {
   "F": [
    "图表配色表",
    "chart palette"
   ]
  }
 },
 {
  "id": 246,
  "category": 9,
  "topic": 22,
  "pattern": [
   "想{D}，可以从这里的免费练习开始。",
   "Start with this free exercise to {D}."
  ],
  "example": {
   "D": [
    "让每个人带着具体任务离开",
    "give everyone a clear next step"
   ]
  }
 },
 {
  "id": 247,
  "category": 9,
  "topic": 23,
  "pattern": [
   "这是一份带注释的{E}，每处修改都写了理由。",
   "An annotated {E} with a reason for every edit."
  ],
  "example": {
   "E": [
    "技术教程",
    "tutorial"
   ]
  }
 },
 {
  "id": 248,
  "category": 9,
  "topic": 24,
  "pattern": [
   "只收藏一份{T}资料的话，我推荐这个入门包。",
   "Saving just one resource for {T}? I’d pick this starter kit."
  ],
  "example": {
   "T": [
    "手机摄影",
    "Phone photography"
   ]
  }
 },
 {
  "id": 249,
  "category": 9,
  "topic": 0,
  "pattern": [
   "这份{F}里，最值得先用的是哪一项？",
   "Which part of this {F} should you use first?"
  ],
  "example": {
   "F": [
    "推文自查表",
    "post checklist"
   ]
  }
 },
 {
  "id": 250,
  "category": 9,
  "topic": 1,
  "pattern": [
   "给你一份{F}，再附上我会怎么用它来{D}。",
   "Here’s an {F} and how I’d use it to {D}."
  ],
  "example": {
   "D": [
    "拍清瓶身上的小字",
    "make the fine print legible"
   ],
   "F": [
    "单灯布光图",
    "one-light setup diagram"
   ]
  }
 }
];
