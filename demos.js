// Append a scenario object below. Paths are relative to index.html; duration, start, answerStart and end are seconds in the recording. lang is "zh" (Chinese transcript matching Chinese audio) or "en" (English transcript matching English audio).
const DEMOS = [
  {
    "id": "s1_mall",
    "lang": "zh",
    "category": "navigation",
    "title": "Shopping Mall Navigation",
    "video": "assets/demos/s1_mall_desktop.mp4",
    "poster": "assets/demos/s1_mall_poster.jpg",
    "duration": 140.0,
    "badges": [
      "Live Interrupt",
      "Storefront OCR",
      "Long-Horizon Recall"
    ],
    "bargeInPair": [
      1,
      2
    ],
    "recallTurn": 9,
    "turns": [
      {
        "q": "前面怎么这么多人？那个大雕塑长什么样？",
        "a": "前面是商场入口，很多人在进出—",
        "start": 5.15,
        "answerStart": 8.65,
        "end": 11.685,
        "tag": "实时问答"
      },
      {
        "q": "行，我要进商场，应该从哪边走过去？",
        "a": "商场入口在大雕塑后面，你可以从那里进去。",
        "start": 11.57,
        "answerStart": 14.67,
        "end": 18.005,
        "tag": "实时打断"
      },
      {
        "q": "快到入口了吗？",
        "a": "快到了。前面是商场入口，有大玻璃门，门上贴着绿色和黄色的装饰图案。",
        "start": 24.785,
        "answerStart": 25.8,
        "end": 31.575,
        "tag": "实时问答"
      },
      {
        "q": "旁边这家是什么店？",
        "a": "这家店是FREDERIQO，以蓝色为主色调，店内陈列着各种服装和配饰。",
        "start": 34.23,
        "answerStart": 35.5,
        "end": 41.12,
        "tag": "OCR"
      },
      {
        "q": "前面有什么，人多吗？",
        "a": "前面是商场的步行通道，人流量适中，大家都在悠闲行走。",
        "start": 51.65,
        "answerStart": 53.0,
        "end": 56.755,
        "tag": "实时问答"
      },
      {
        "q": "走到大厅了，这边有什么？",
        "a": "地面是光滑的大理石地板，反射着明亮光线。座位区有几组座椅，一些人在休息或等待。周围有多个店铺，包括一家Columbia店，橱窗展示着各类商品。",
        "start": 60.69,
        "answerStart": 62.5,
        "end": 74.41,
        "tag": "实时问答"
      },
      {
        "q": "左边这家是什么店？",
        "a": "这家店是ASICS，店内展示着各种运动鞋和服装，墙上挂着“MOVE YOUR MIND WITH ASICS”的标语。",
        "start": 75.625,
        "answerStart": 76.8,
        "end": 84.4,
        "tag": "OCR"
      },
      {
        "q": "左边店铺招牌是什么，我想下楼怎么走？",
        "a": "左边店铺是ROCK&RIDE，想下楼可以走扶梯。",
        "start": 90.86,
        "answerStart": 93.7,
        "end": 97.69,
        "tag": "OCR"
      },
      {
        "q": "对了，刚在外面看到了什么东西？",
        "a": "刚在外面看到一个超大的粉色花朵雕塑，它有绿色的茎和叶子，花朵上还戴着一副墨镜，看起来非常有趣。",
        "start": 108.53,
        "answerStart": 110.8,
        "end": 118.235,
        "tag": "历史回溯"
      },
      {
        "q": "我们现在在哪一层，怎么看出来的？",
        "a": "我们现在商场的B1层。刚才我们坐的扶梯是往下的，现在看到的标牌上写着“B1，负一层”，说明我们已经到了负一层。",
        "start": 124.22,
        "answerStart": 126.9,
        "end": 135.755,
        "tag": "历史回溯"
      }
    ]
  },
  {
    "id": "s2_street",
    "lang": "zh",
    "category": "navigation",
    "title": "Urban Street & Café Walk",
    "video": "assets/demos/s2_street_desktop.mp4",
    "poster": "assets/demos/s2_street_poster.jpg",
    "duration": 140.0,
    "badges": [
      "Live Interrupt",
      "Street Navigation",
      "Long-Horizon Recall"
    ],
    "bargeInPair": [
      1,
      2
    ],
    "recallTurn": 9,
    "turns": [
      {
        "q": "前面路边什么情况？",
        "a": "前面路边，有一家店铺，门口摆放着蓝色塑料筐—",
        "start": 5.365,
        "answerStart": 7.3,
        "end": 11.495,
        "tag": "实时问答"
      },
      {
        "q": "旁边这家是什么店？",
        "a": "这家是家面包店，门口摆放着蓝色塑料筐，里面装满了各种面包。",
        "start": 11.38,
        "answerStart": 12.66,
        "end": 16.95,
        "tag": "实时打断"
      },
      {
        "q": "前面街景怎么样，帮我描述一下？",
        "a": "前面街景，有一栋红砖建筑，旁边停着几辆汽车。",
        "start": 21.84,
        "answerStart": 24.4,
        "end": 27.615,
        "tag": "实时问答"
      },
      {
        "q": "现在走到哪里了？",
        "a": "现在走到一家咖啡店门口，门口摆放着菜单牌。",
        "start": 32.025,
        "answerStart": 33.4,
        "end": 36.22,
        "tag": "实时问答"
      },
      {
        "q": "我现在进了什么地方，仔细说说里面长啥样？",
        "a": "你进了一家咖啡店，里面是暖黄色灯光，墙上有涂鸦和壁画。",
        "start": 41.29,
        "answerStart": 44.3,
        "end": 48.245,
        "tag": "实时问答"
      },
      {
        "q": "这边周围有什么？",
        "a": "这边周围，墙上挂着多幅画作，旁边有一位女士正在观看。",
        "start": 58.95,
        "answerStart": 60.4,
        "end": 64.26,
        "tag": "实时问答"
      },
      {
        "q": "前面能走出去吗，为什么，地上有什么？",
        "a": "前面能走出去，因为有一扇门。地上有一个红色的物体。",
        "start": 69.515,
        "answerStart": 72.7,
        "end": 76.26,
        "tag": "实时问答"
      },
      {
        "q": "出来啦，门口有什么，人多吗？",
        "a": "出来啦，门口有几位行人，其中一位女士正在拍照。",
        "start": 88.245,
        "answerStart": 90.6,
        "end": 94.155,
        "tag": "实时问答"
      },
      {
        "q": "对了，刚才一路走过来都经过了哪些地方，帮我细说一遍？",
        "a": "你一路走过来，经过了一家面包店，一家咖啡店，然后是一条街道。",
        "start": 103.85,
        "answerStart": 108.1,
        "end": 112.425,
        "tag": "历史回溯"
      },
      {
        "q": "快到了，前面蓝门那家店里展示的是什么？",
        "a": "前面蓝门那家店里展示的是家居用品。",
        "start": 124.215,
        "answerStart": 127.0,
        "end": 129.405,
        "tag": "实时问答"
      }
    ]
  },
  {
    "id": "s3_parking",
    "lang": "zh",
    "category": "navigation",
    "title": "Underground Parking Guidance",
    "video": "assets/demos/s3_parking_desktop.mp4",
    "poster": "assets/demos/s3_parking_poster.jpg",
    "duration": 70.0,
    "badges": [
      "Live Interrupt",
      "Signage OCR",
      "Guidance"
    ],
    "bargeInPair": [
      1,
      2
    ],
    "recallTurn": 6,
    "turns": [
      {
        "q": "前面应该往哪边开，怎么看出来的？",
        "a": "前面应该往左边开。从画面中可以看到，墙上有“通往B4”的指示牌，箭头指向左边—",
        "start": 2.94,
        "answerStart": 5.565,
        "end": 11.795,
        "tag": "实时问答"
      },
      {
        "q": "道闸开了吗，前面路况怎么样？",
        "a": "道闸已经打开了，前面路况很顺畅。可以看到前方是宽敞通道，两侧有橙白相间的墙壁，地面平整，没有其他车辆或障碍物。",
        "start": 11.68,
        "answerStart": 14.235,
        "end": 22.95,
        "tag": "实时打断"
      },
      {
        "q": "我们现在下到哪一层了，怎么看出来的？",
        "a": "我们现在下到了B4层。从画面中可以看到，墙上有“B4”的标识，说明当前所在楼层。",
        "start": 24.455,
        "answerStart": 26.78,
        "end": 33.255,
        "tag": "OCR"
      },
      {
        "q": "开进地库通道了，两边什么情况？",
        "a": "开进地库通道了。两边是粉白相间的墙壁，墙上有各种标识和指示牌，地面平整，有蓝色和黄色的标线。",
        "start": 33.858,
        "answerStart": 36.078,
        "end": 44.498,
        "tag": "实时问答"
      },
      {
        "q": "前面头顶写着什么，旁边能停车吗？",
        "a": "头顶写着“出口”，旁边是开放停车区域。",
        "start": 48.48,
        "answerStart": 50.85,
        "end": 53.795,
        "tag": "OCR"
      },
      {
        "q": "刚才一路开下来，我现在在哪一层哪片区？",
        "a": "你现在B4层。",
        "start": 57.68,
        "answerStart": 60.5,
        "end": 61.645,
        "tag": "历史回溯"
      }
    ]
  },
  {
    "id": "s4_sports_proactive",
    "lang": "zh",
    "category": "proactive",
    "title": "Live Basketball Proactive Alert",
    "video": "assets/demos/s4_sports_proactive_desktop.mp4",
    "poster": "assets/demos/s4_sports_proactive_poster.jpg",
    "duration": 68.0,
    "badges": [
      "Proactive Alert",
      "Scoreboard OCR",
      "Silent Wait"
    ],
    "proactiveTurns": [
      2,
      4
    ],
    "turns": [
      {
        "q": "现在场上是哪两支队在打，比分是多少？",
        "a": "现在场上是塞尔维亚美国队在打，比分是0比0。",
        "start": 2.335,
        "answerStart": 5.24,
        "end": 9.235,
        "tag": "实时问答"
      },
      {
        "q": "帮我盯着比分，等美国队得分变成3分的时候立刻提醒我。",
        "a": "美国队得分变成3分。",
        "start": 10.865,
        "qEnd": 14.5,
        "answerStart": 29.24,
        "end": 30.92,
        "tag": "主动提醒",
        "waitNote": "静默监控 0:14 至 0:29（连续 WAIT）"
      },
      {
        "q": "现在比分是多少了？",
        "a": "现在比分是塞尔维亚2比4美国。",
        "start": 43.0,
        "answerStart": 44.24,
        "end": 46.78,
        "tag": "OCR"
      },
      {
        "q": "继续帮我盯着，等美国队得分到7分的时候再提醒我。",
        "a": "美国队得分到7分。",
        "start": 48.11,
        "qEnd": 51.5,
        "answerStart": 59.24,
        "end": 60.815,
        "tag": "主动提醒",
        "waitNote": "跨越 4 比 4 平分干扰，0:59 三分命中当秒触发"
      }
    ]
  },
  {
    "id": "e1_drive",
    "lang": "en",
    "category": "navigation",
    "title": "POV Sports Car Drive",
    "video": "assets/demos/e1_drive_desktop.mp4",
    "poster": "assets/demos/e1_drive_poster.jpg",
    "duration": 90.0,
    "badges": [
      "False-Premise",
      "OCR",
      "Before / After"
    ],
    "turns": [
      {
        "q": "What does the parked car look like, and what can you see behind it?",
        "a": "The parked car is silver with a visible Mercedes emblem. Behind it is a cracked asphalt pavement, a gas station with a yellow and red roof, and green trees.",
        "start": 2.725,
        "answerStart": 6.24,
        "end": 17.075,
        "tag": "Scene Overview"
      },
      {
        "q": "What model year is on screen? What stands out on the passenger side?",
        "a": "The model year is 1993. The passenger side has dark leather seats, a door with a handle, and a visible dashboard with various controls.",
        "start": 18.075,
        "answerStart": 22.24,
        "end": 32.805,
        "tag": "OCR & Cabin"
      },
      {
        "q": "Wait, is the driver wearing black gloves and holding a BMW steering wheel?",
        "a": "The driver is wearing blue gloves, not black. The steering wheel has a Mercedes emblem, not a BMW one. The dark dashboard is visible with various dials and controls.",
        "start": 38.3,
        "answerStart": 43.24,
        "end": 56.393,
        "tag": "False-Premise"
      },
      {
        "q": "How are the lanes marked ahead, and what can you see along the wooded roadside?",
        "a": "The lanes are marked with white white lines ahead. Along the wooded roadside, there are green trees and a metal guardrail on the far left of the windshield view.",
        "start": 57.32,
        "answerStart": 61.74,
        "end": 70.1,
        "tag": "Roadside Detail"
      },
      {
        "q": "What is different here on the open road compared with the place we started?",
        "a": "There are green trees along the bend of the paved road ahead. At the beginning, the silver car was parked on cracked asphalt near a gas station canopy.",
        "start": 71.105,
        "answerStart": 75.24,
        "end": 85.415,
        "tag": "Before / After"
      }
    ],
    "recallTurn": 5
  },
  {
    "id": "e2_kitchen",
    "lang": "en",
    "category": "procedural",
    "title": "Kitchen Cooking Walkthrough",
    "video": "assets/demos/e2_kitchen_desktop.mp4",
    "poster": "assets/demos/e2_kitchen_poster.jpg",
    "duration": 90.0,
    "badges": [
      "Step-by-Step QA",
      "Kitchen Detail",
      "Long-Horizon Recall"
    ],
    "recallTurn": 5,
    "turns": [
      {
        "q": "What do you see in the big bowl and on the plate?",
        "a": "The large bowl holds several white eggs. The plate has a slice of pink ham. The surface is marble, and the knife rests on a wooden cutting board.",
        "start": 3.805,
        "answerStart": 6.12,
        "end": 21.83,
        "tag": "Real-Time"
      },
      {
        "q": "Can you describe the close-up of the cutting board?",
        "a": "The cutting board holds a small glass bowl of diced yellow items, a white onion, and a knife. A shiny metal pot sits to the right, with a black cloth and a spoon near it.",
        "start": 22.18,
        "answerStart": 24.62,
        "end": 38.57,
        "tag": "Visual Detail"
      },
      {
        "q": "What is she doing with the bowl and the pot?",
        "a": "She is holding a small glass bowl and a spoon, adding its contents to the pot. The pot is small, shiny, and sits on the stove next to a wooden board.",
        "start": 38.92,
        "answerStart": 41.12,
        "end": 56.175,
        "tag": "Real-Time"
      },
      {
        "q": "What do you see around the pans on the stove?",
        "a": "Two black pans sit on the stove, with one to the left of the other. The left pan has a black handle, and a metal pot is nearby.",
        "start": 56.525,
        "answerStart": 58.62,
        "end": 70.46,
        "tag": "Real-Time"
      },
      {
        "q": "Thinking back, how were the ingredients arranged in the first close-up?",
        "a": "The white bowl and plate sat side-by-side on the marble counter, with the bowl holding eggs and the plate holding ham. A wooden board and a knife were nearby.",
        "start": 70.81,
        "answerStart": 75.12,
        "end": 89.5,
        "tag": "Historical Recall"
      }
    ]
  },
  {
    "id": "e3_blocks",
    "lang": "en",
    "category": "procedural",
    "title": "Tabletop Block Assembly",
    "video": "assets/demos/e3_blocks_desktop.mp4",
    "poster": "assets/demos/e3_blocks_poster.jpg",
    "duration": 90.0,
    "badges": [
      "Spatial Layout",
      "Fine Assembly",
      "Long-Horizon Recall"
    ],
    "recallTurn": 5,
    "turns": [
      {
        "q": "How is the finished toy put together?",
        "a": "The finished toy is assembled from interlocking bricks forming a cross shape. Two long blue pieces extend horizontally from the center, surrounded by green, orange, and yellow bricks.",
        "start": 0.755,
        "answerStart": 3.12,
        "end": 21.76,
        "tag": "Visual Detail"
      },
      {
        "q": "How are the blocks arranged so far?",
        "a": "The green block is on the left, the blue block is to the right, and the yellow block is above them. The tabletop is bare, with loose blocks scattered around the edges.",
        "start": 22.11,
        "answerStart": 24.12,
        "end": 34.75,
        "tag": "Real-Time"
      },
      {
        "q": "How are the hands forming the middle section?",
        "a": "The hands are pressing together a center row of yellow blocks flanked by blue rows, each with visible studs. Loose green, orange, and red blocks are scattered around the edges.",
        "start": 35.1,
        "answerStart": 37.38,
        "end": 55.845,
        "tag": "Real-Time"
      },
      {
        "q": "How does the top piece sit on the rest of the build?",
        "a": "The top piece sits flat on the build. It is a yellow flat brick with raised studs facing up. The yellow projection is below it, and the blue sides are on either side.",
        "start": 56.195,
        "answerStart": 59.12,
        "end": 71.34,
        "tag": "Visual Detail"
      },
      {
        "q": "What were the first two blocks like? How has the build grown?",
        "a": "The first two blocks were yellow and green. The build has grown into a small, colorful structure with a yellow top, yellow projection, and blue sides.",
        "start": 71.69,
        "answerStart": 75.195,
        "end": 89.5,
        "tag": "Historical Recall"
      }
    ]
  },
  {
    "id": "e4_glider",
    "lang": "en",
    "category": "navigation",
    "title": "Vintage Glider Airfield Tour",
    "video": "assets/demos/e4_glider_desktop.mp4",
    "poster": "assets/demos/e4_glider_poster.jpg",
    "duration": 100.0,
    "badges": [
      "Caption OCR",
      "Field Detail",
      "Long-Horizon Recall"
    ],
    "recallTurn": 5,
    "turns": [
      {
        "q": "What do the aircraft out on the field look like?",
        "a": "Two aircraft are parked on the grass, with one in the foreground and the other behind it, both showing their upper wings. The grass is green, the distant landscape has trees and hills, and the sky is partly cloudy.",
        "start": 5.445,
        "answerStart": 8.12,
        "end": 24.12,
        "tag": "Real-Time"
      },
      {
        "q": "What does the first-flight caption say, and what is shown with it?",
        "a": "The caption reads 'First flight in 1934'. The man wears a dark sweater and sunglasses, stands beside the wing, and the grass stretches behind him.",
        "start": 24.47,
        "answerStart": 28.085,
        "end": 41.74,
        "tag": "OCR"
      },
      {
        "q": "What do the wings and the view between them look like?",
        "a": "The wings are broad, light-colored surfaces supported by dark struts. Through the gap between the wings, a green field and distant trees are visible.",
        "start": 42.09,
        "answerStart": 45.12,
        "end": 63.38,
        "tag": "Real-Time"
      },
      {
        "q": "How does the wing change from one edge to the other?",
        "a": "The wing transitions from a smooth, light-colored surface to a warm, polished wood finish. The hand rests on the wood, and the white section is adjacent. Green grass is visible below the wing.",
        "start": 63.73,
        "answerStart": 66.62,
        "end": 81.255,
        "tag": "Visual Detail"
      },
      {
        "q": "What did the airfield look like at the start?",
        "a": "The planes sat side-by side on the grass, with their wings spread out. The ground was green grass, the distant landscape had trees and fields, and the sky was partly cloudy.",
        "start": 81.605,
        "answerStart": 83.54,
        "end": 99.5,
        "tag": "Historical Recall"
      }
    ]
  },
  {
    "id": "p1_tennis_proactive",
    "lang": "en",
    "category": "proactive",
    "title": "Live Tennis: Shelton Takes the Advantage",
    "video": "assets/demos/p1_tennis_proactive_desktop.mp4",
    "poster": "assets/demos/p1_tennis_proactive_poster.jpg",
    "duration": 74.0,
    "badges": [
      "Proactive Alert",
      "Scoreboard OCR",
      "Live Q&A"
    ],
    "proactiveTurns": [
      2
    ],
    "turns": [
      {
        "q": "What sport is this, and what does the court look like?",
        "a": "This is tennis, played on a blue hard court with white lines and a green perimeter.",
        "start": 5.69,
        "qEnd": 8.0,
        "answerStart": 8.24,
        "end": 13.515,
        "tag": "Live Q&A",
        "waitNote": ""
      },
      {
        "q": "When the scoreboard shows AD for Shelton later, output \"Shelton AD\".",
        "a": "Shelton AD",
        "start": 14.51,
        "qEnd": 19.0,
        "answerStart": 32.0,
        "end": 33.18,
        "tag": "Proactive alert",
        "waitNote": "13 seconds of silent monitoring; 13 consecutive WAIT decisions."
      },
      {
        "q": "Describe the view of the court and what the players are doing right now.",
        "a": "The court is a blue hard court with white lines, and both players are moving around the baseline, with the player in the blue and red top running toward the net.",
        "start": 43.47,
        "qEnd": 47.0,
        "answerStart": 47.24,
        "end": 57.57,
        "tag": "Live Q&A",
        "waitNote": ""
      },
      {
        "q": "Describe the player in the foreground and what he is wearing.",
        "a": "The player in the foreground is wearing a purple and red sleeveless top, white shorts, and a white headband.",
        "start": 60.31,
        "qEnd": 63.0,
        "answerStart": 63.24,
        "end": 70.345,
        "tag": "Live Q&A",
        "waitNote": ""
      }
    ]
  },
  {
    "id": "p2_soccer_proactive",
    "lang": "en",
    "category": "proactive",
    "title": "Live Football: Kickoff Alert",
    "video": "assets/demos/p2_soccer_proactive_desktop.mp4",
    "poster": "assets/demos/p2_soccer_proactive_poster.jpg",
    "duration": 78.0,
    "badges": [
      "Proactive Alert",
      "Causal QA",
      "Before / After"
    ],
    "turns": [
      {
        "q": "When the ball is kicked away from the center spot and rolls across the field, say \"Match started\".",
        "a": "Match started",
        "start": 7.275,
        "answerStart": 24.0,
        "end": 24.855,
        "tag": "Proactive Alert",
        "qEnd": 13.0,
        "waitNote": "11 seconds of silent monitoring; 11 consecutive WAIT decisions."
      },
      {
        "q": "Who is defending near the goal, how do the shirts differ, and how is the attack developing?",
        "a": "Red-shirted defenders are spread around the penalty area, with one near the goal and others along the sides. The players in pale shirts are advancing with the ball carrier near the right side and other attackers moving into the box.",
        "start": 25.4,
        "answerStart": 30.325,
        "end": 45.76,
        "tag": "Spatial & Tactical"
      },
      {
        "q": "Why are the Miami fans celebrating, and what are the kids behind the fans in pink doing?",
        "a": "The Miami fans are celebrating because the scoreboard shows MIA 1-0 CHI, indicating a one lead. The kids in the dark shirts are jumping and cheering behind the fans in pink.",
        "start": 46.715,
        "answerStart": 52.24,
        "end": 64.275,
        "tag": "Causal & Scoreboard"
      },
      {
        "q": "How did the broadcast change from the celebration to this replay?",
        "a": "The broadcast shifted from a tight celebration shot to a wide replay showing the field from high up. The wide shot frames players on the field with the stands behind them.",
        "start": 65.245,
        "answerStart": 68.74,
        "end": 77.203,
        "tag": "Framing Compare"
      }
    ],
    "proactiveTurns": [
      1
    ]
  },
  {
    "id": "p3_billiards_proactive",
    "lang": "en",
    "category": "proactive",
    "title": "Live Snooker: Cue Ball Alert",
    "video": "assets/demos/p3_billiards_proactive_desktop.mp4",
    "poster": "assets/demos/p3_billiards_proactive_poster.jpg",
    "duration": 74.0,
    "badges": [
      "Proactive Alert",
      "Motion Trigger",
      "Spatial Q&A"
    ],
    "proactiveTurns": [
      1
    ],
    "turns": [
      {
        "q": "When the player actually strikes the white ball and it starts rolling, say White Hit.",
        "a": "White Hit",
        "start": 2.095,
        "qEnd": 7.0,
        "answerStart": 18.0,
        "end": 18.71,
        "tag": "Proactive alert",
        "waitNote": "11 seconds of silent monitoring; 11 consecutive WAIT decisions."
      },
      {
        "q": "Describe the cue ball and the red balls we can see on the table.",
        "a": "The cue ball is white and positioned near the bottom of the table. The red balls are scattered around the table, with some clustered together and others spaced apart.",
        "start": 22.82,
        "qEnd": 26.0,
        "answerStart": 26.24,
        "end": 37.03,
        "tag": "Live Q&A",
        "waitNote": ""
      },
      {
        "q": "How is the broadcast camera framing the table? Describe what we can see.",
        "a": "The broadcast camera is using a high-angle shot that shows the entire table and the players around it.",
        "start": 37.89,
        "qEnd": 42.0,
        "answerStart": 42.24,
        "end": 48.775,
        "tag": "Live Q&A",
        "waitNote": ""
      },
      {
        "q": "How does the player position himself and the cue to line up his shot?",
        "a": "The player leans over the table with his left hand on the rail and his right hand holding the cue stick.",
        "start": 61.315,
        "qEnd": 65.0,
        "answerStart": 65.24,
        "end": 71.455,
        "tag": "Live Q&A",
        "waitNote": ""
      }
    ]
  },
  {
    "id": "p4_match_proactive",
    "lang": "en",
    "category": "proactive",
    "title": "Live Clay-Court Match: Borges Takes the Advantage",
    "video": "assets/demos/p4_match_proactive_desktop.mp4",
    "poster": "assets/demos/p4_match_proactive_poster.jpg",
    "duration": 74.0,
    "badges": [
      "Proactive Alert",
      "Scoreboard OCR",
      "Live Q&A"
    ],
    "proactiveTurns": [
      1
    ],
    "turns": [
      {
        "q": "When the scoreboard shows AD for BORGES in the video later, output \"BORGES AD\".",
        "a": "BORGES AD",
        "start": 4.225,
        "qEnd": 10.0,
        "answerStart": 23.0,
        "end": 23.8,
        "tag": "Proactive alert",
        "waitNote": "13 seconds of silent monitoring; 13 consecutive WAIT decisions."
      },
      {
        "q": "What color is the court surface, and what are the players doing?",
        "a": "The court surface is red clay. The players are hitting a ball back and forth over the net.",
        "start": 30.73,
        "qEnd": 34.0,
        "answerStart": 34.24,
        "end": 40.47,
        "tag": "Live Q&A",
        "waitNote": ""
      },
      {
        "q": "Describe the wide broadcast view and where the spectators are sitting.",
        "a": "The wide broadcast view shows the full red clay court with white lines. Spectators are sitting in the stands surrounding the court.",
        "start": 48.34,
        "qEnd": 52.0,
        "answerStart": 52.24,
        "end": 59.575,
        "tag": "Live Q&A",
        "waitNote": ""
      },
      {
        "q": "What is the effect of the sunlight on the court and the players' shadows?",
        "a": "The sunlight casts sharp shadows of the players on the court. The shadows are long and angled to the right.",
        "start": 60.505,
        "qEnd": 64.0,
        "answerStart": 64.24,
        "end": 70.545,
        "tag": "Live Q&A",
        "waitNote": ""
      }
    ]
  },
  {
    "id": "c1_pan_cooking",
    "lang": "en",
    "category": "procedural",
    "title": "From Pasta Pot to Frying Pan",
    "video": "assets/demos/c1_pan_cooking_desktop.mp4",
    "poster": "assets/demos/c1_pan_cooking_poster.jpg",
    "duration": 89.0,
    "badges": [
      "False-Premise",
      "Causal QA",
      "Before / After"
    ],
    "turns": [
      {
        "q": "How is the finished pasta plated and topped?",
        "a": "The white serving bowl holds a mound of cooked pasta strands, topped with pale shreds and darker specks. The strands are piled high in the center, with the shreds and specks scattered over the top surface.",
        "start": 13.545,
        "answerStart": 15.24,
        "end": 31.245,
        "tag": "Plating Detail"
      },
      {
        "q": "Is she cutting the spaghetti with a knife or lowering the bundle by hand into the pot?",
        "a": "She is lowering the bundle by hand into the pot, not cutting it with a knife. Her fingers grasp the pale strands as they dangle and enter the open metal pot underneath.",
        "start": 31.595,
        "answerStart": 34.62,
        "end": 44.07,
        "tag": "False-Premise"
      },
      {
        "q": "How do the steam and water tell you the pasta is cooking, and how does she move the noodles with the utensil?",
        "a": "The steam rises vigorously above the rim of the metal pot, indicating the pasta is cooking. She uses the utensil to lift the strands of spaghetti in and out of the hot water.",
        "start": 44.42,
        "answerStart": 49.2,
        "end": 58.455,
        "tag": "Causal State"
      },
      {
        "q": "What is she pouring, and how are the pan and pot positioned on the stove?",
        "a": "She is pouring olive oil from the bottle into the black frying pan. The pot with pasta is on the left burner, and the pan is on the right burner.",
        "start": 58.805,
        "answerStart": 61.82,
        "end": 71.935,
        "tag": "Spatial Layout"
      },
      {
        "q": "How does the counter now compare with the finished pasta bowl we saw near the start?",
        "a": "The counter now has a pot with pasta, a pan, and a pepper grinder. The earlier bowl had finished pasta with grated cheese and pepper on top.",
        "start": 72.285,
        "answerStart": 75.24,
        "end": 88.5,
        "tag": "Before / After"
      }
    ],
    "recallTurn": 5
  },
  {
    "id": "c2_pot_recipe",
    "lang": "en",
    "category": "procedural",
    "title": "Seasoning Rice at the Stove",
    "video": "assets/demos/c2_pot_recipe_desktop.mp4",
    "poster": "assets/demos/c2_pot_recipe_poster.jpg",
    "duration": 89.0,
    "badges": [
      "Procedural QA",
      "Stove Layout",
      "Long-Horizon Recall"
    ],
    "recallTurn": 5,
    "turns": [
      {
        "q": "How is the finished dish arranged on the plate?",
        "a": "The finished dish is arranged on a light blue, scalloped-edged plate. It features a white rice base topped with a red-orange sauce and sliced avocado.",
        "start": 9.85,
        "answerStart": 12.24,
        "end": 24.34,
        "tag": "Detail Reading"
      },
      {
        "q": "What does the stove setup look like up close?",
        "a": "The stove setup includes two metal pots. The dark pot has white rice inside, while the shiny pot is empty.",
        "start": 24.69,
        "answerStart": 27.24,
        "end": 37.595,
        "tag": "Real-Time Visual QA"
      },
      {
        "q": "What is she doing over the silver pot?",
        "a": "She is pouring a clear liquid from a bottle into the silver pot. The bottle is angled over the pot's opening, and the liquid is flowing into it.",
        "start": 37.945,
        "answerStart": 40.24,
        "end": 55.28,
        "tag": "Real-Time Visual QA"
      },
      {
        "q": "How does she keep the pot steady as she mixes the rice?",
        "a": "She holds the pot handle with one hand while stirring the rice with the other. The dark pot has a spoon inside it, and the wooden pepper mill is on the counter.",
        "start": 55.63,
        "answerStart": 58.24,
        "end": 70.74,
        "tag": "Real-Time Visual QA"
      },
      {
        "q": "How did the different layers of the finished dish look earlier?",
        "a": "The finished dish had a light blue scalloped plate with a light-colored base layer. The red topping was chunky, and the avocado slices were arranged in a fan shape on top.",
        "start": 71.09,
        "answerStart": 74.24,
        "end": 88.5,
        "tag": "Long-Horizon Recall"
      }
    ]
  },
  {
    "id": "c3_fabric_craft",
    "lang": "en",
    "category": "procedural",
    "title": "Putting Together a Retro Outfit",
    "video": "assets/demos/c3_fabric_craft_desktop.mp4",
    "poster": "assets/demos/c3_fabric_craft_poster.jpg",
    "duration": 88.0,
    "badges": [
      "False-Premise",
      "Styling Detail",
      "Long-Horizon Recall"
    ],
    "turns": [
      {
        "q": "What makes the front of her dress stand out, and what is the room behind her like?",
        "a": "The dark fabric of her dress is accented vertically by a white stripe and stripe of orange, which make the front stand out. The room behind her has a wooden desk with a record player, a bed with a colorful blanket, and posters on the wall.",
        "start": 4.42,
        "answerStart": 7.24,
        "end": 27.305,
        "tag": "Outfit & Room"
      },
      {
        "q": "Are those plain solid-black tights she is pulling on?",
        "a": "No, those are not plain solid-black tights; they are black and white checkered tights. She stretches and pulls the tights over her legs while seated, with the small, repeating checkered pattern covering her legs.",
        "start": 27.655,
        "answerStart": 30.24,
        "end": 46.425,
        "tag": "False-Premise"
      },
      {
        "q": "What style is the orange shoe, and how does it contrast with the patterned tights?",
        "a": "The orange shoe is a Mary Jane style with a front strap and a low heel. It contrasts with the black-and-white checkered tights, making the bright orange color stand out.",
        "start": 46.775,
        "answerStart": 50.2,
        "end": 59.6,
        "tag": "Styling Detail"
      },
      {
        "q": "How is she checking the dark accessory by her ear, and what does her hair look like in the mirror?",
        "a": "She holds the dark accessory near her cheek while looking at it in the mirror. Her light hair is parted and loosely gathered behind her.",
        "start": 59.95,
        "answerStart": 63.74,
        "end": 72.13,
        "tag": "Mirror Action"
      },
      {
        "q": "Thinking back to before she sat down for the tights, what did the dress colors, stripes, and cut look like?",
        "a": "The dress was black with orange and white vertical stripes. The fabric surrounding the stripes was black, and orange and white stripes ran vertically the center. The dress was sleeveless, a rounded neckline, and the hem above the knee.",
        "start": 72.48,
        "answerStart": 77.24,
        "end": 87.5,
        "tag": "Long-Horizon Recall"
      }
    ],
    "recallTurn": 5
  },
  {
    "id": "c4_hardware_gpu",
    "lang": "en",
    "category": "procedural",
    "title": "Painting the Inside of a Clear Ornament",
    "video": "assets/demos/c4_hardware_gpu_desktop.mp4",
    "poster": "assets/demos/c4_hardware_gpu_poster.jpg",
    "duration": 89.0,
    "badges": [
      "Subtitle OCR",
      "Craft Guidance",
      "Long-Horizon Recall"
    ],
    "recallTurn": 5,
    "turns": [
      {
        "q": "What does the work area look like before she opens an ornament?",
        "a": "The work area has a white paper on a black grid, with two clear round ornaments and two small clear circular shapes above it. Her hands are near the ornaments, ready to open one.",
        "start": 3.94,
        "answerStart": 7.24,
        "end": 21.07,
        "tag": "Real-Time Visual QA"
      },
      {
        "q": "What does the subtitle say about preparing the paint?",
        "a": "The subtitle says, 'To water down the paint I first add water to the ornaments.' Her hand holds a clear tube and pours water into the ornament's opening.",
        "start": 21.42,
        "answerStart": 24.24,
        "end": 37.495,
        "tag": "OCR"
      },
      {
        "q": "How does she put the acrylic paint into the ornament?",
        "a": "She squeezes blue acrylic paint from a white tube into the ornament's opening. The blue paint is visible inside the ornament as she squeezes it.",
        "start": 37.845,
        "answerStart": 40.24,
        "end": 55.87,
        "tag": "Real-Time Visual QA"
      },
      {
        "q": "What is she doing with the ornament now?",
        "a": "She holds the ornament with both hands, tilting it to show the blue paint inside. Paint tubes and another clear ornament are on the white paper on the grid surface.",
        "start": 56.22,
        "answerStart": 58.24,
        "end": 70.18,
        "tag": "Real-Time Visual QA"
      },
      {
        "q": "What did the table look like at the beginning, before she opened one of the ornaments?",
        "a": "The table had a dark grid pattern, with a white paper placed in the center. On the paper, two clear, empty spherical ornaments sat side by side, each with a silver-colored cap at the top.",
        "start": 70.53,
        "answerStart": 75.24,
        "end": 88.5,
        "tag": "Long-Horizon Recall"
      }
    ]
  },
  {
    "id": "d1_rc_race",
    "lang": "en",
    "category": "dynamic",
    "title": "RC Cars on an Indoor Drift Track",
    "video": "assets/demos/d1_rc_race_desktop.mp4",
    "poster": "assets/demos/d1_rc_race_poster.jpg",
    "duration": 90.0,
    "badges": [
      "High-Motion QA",
      "Track Detail",
      "Long-Horizon Recall"
    ],
    "recallTurn": 5,
    "turns": [
      {
        "q": "What's happening on the track?",
        "a": "Several colorful RC cars race on a paved track with red and white barriers, while a person watches nearby. The cars drift and maneuver around the course, with scattered debris and a small building in the background.",
        "start": 5.8,
        "answerStart": 7.24,
        "end": 23.27,
        "tag": "Real-Time"
      },
      {
        "q": "How do the green cars look as they slide?",
        "a": "The green cars have a glossy finish and drift smoothly as they slide around the track. Their bright lights reflect off the polished surface, creating a sparkling visual effect.",
        "start": 23.62,
        "answerStart": 26.24,
        "end": 39.71,
        "tag": "Real-Time"
      },
      {
        "q": "What are the spectators doing? What markings and props are on the track?",
        "a": "Spectators stand behind metal barriers, watching the cars. The track has white lane lines and colorful props like cones and small buildings.",
        "start": 40.06,
        "answerStart": 44.24,
        "end": 61.93,
        "tag": "Real-Time"
      },
      {
        "q": "What stands out on the white car?",
        "a": "The white car has black stripes and a black wing. The track is gray with red and white barriers on the sides.",
        "start": 62.28,
        "answerStart": 64.24,
        "end": 73.85,
        "tag": "Track Detail"
      },
      {
        "q": "What color were the matching cars earlier, and what were they doing?",
        "a": "The matching cars were bright green with black patterns. They had their lights on and drifted smoothly around the curved striped edge.",
        "start": 74.2,
        "answerStart": 78.24,
        "end": 89.5,
        "tag": "Historical Recall"
      }
    ]
  },
  {
    "id": "d2_diecast",
    "lang": "en",
    "category": "dynamic",
    "title": "Diecast Racing League: Fiero Tournament",
    "video": "assets/demos/d2_diecast_desktop.mp4",
    "poster": "assets/demos/d2_diecast_poster.jpg",
    "duration": 90.0,
    "badges": [
      "Replay OCR",
      "Dynamic Scene",
      "Long-Horizon Recall"
    ],
    "recallTurn": 5,
    "turns": [
      {
        "q": "What stands out about the two cars in this close-up?",
        "a": "The yellow car has a sleek shape with a flame graphic on its door and black wheels. The red car features a star and stripe design on its side.",
        "start": 3.545,
        "answerStart": 6.24,
        "end": 24.54,
        "tag": "Real-Time"
      },
      {
        "q": "Where is the starting signal? What surrounds the ramp?",
        "a": "The starting signal is a red light above the track. The ramp is surrounded by a grassy slope with small trees and a model landscape.",
        "start": 24.89,
        "answerStart": 28.24,
        "end": 42.15,
        "tag": "Real-Time"
      },
      {
        "q": "What do the racers pass as they roll down the track?",
        "a": "The racers roll down a winding, curving track. They pass a small building with a sign and some trees on the side.",
        "start": 42.5,
        "answerStart": 45.24,
        "end": 61.925,
        "tag": "Real-Time"
      },
      {
        "q": "Is this a replay? What on the screen tells you?",
        "a": "Yes, this is a replay. The 'REPLAY' label in the upper right corner indicates it is a replay. The track is surrounded by green hills and small miniature buildings.",
        "start": 62.275,
        "answerStart": 65.24,
        "end": 77.271,
        "tag": "OCR"
      },
      {
        "q": "What details do you remember from the opening close-up?",
        "a": "The red car has an American flag design on its side. The yellow car has a flame decal on its side.",
        "start": 77.621,
        "answerStart": 80.601,
        "end": 89.5,
        "tag": "Historical Recall"
      }
    ]
  },
  {
    "id": "d3_craft_kitchen_zh",
    "lang": "zh",
    "category": "dynamic",
    "title": "Historical Clothing and Fieldwork",
    "video": "assets/demos/d3_craft_kitchen_zh_desktop.mp4",
    "poster": "assets/demos/d3_craft_kitchen_zh_poster.jpg",
    "duration": 90.0,
    "badges": [
      "错前提纠错",
      "动作意图",
      "历史回溯"
    ],
    "turns": [
      {
        "q": "镜头里这件长衣是什么材质和颜色？他手上正在整理什么？",
        "a": "这件衣料看起来是粗厚的毛呢，呈浅褐色。他双手正在把腰带系在腰间。",
        "start": 4.155,
        "answerStart": 8.28,
        "end": 14.085,
        "tag": "材质与动作"
      },
      {
        "q": "等一下，他穿的是白色运动鞋、站在瓷砖地上吗？",
        "a": "他穿的是棕色皮靴，不是白色运动鞋。他穿着蓝色牛仔裤，正弯腰系棕色皮靴的鞋带。脚下是干草，不是瓷砖地面。",
        "start": 30.605,
        "answerStart": 34.28,
        "end": 43.95,
        "tag": "错前提纠错"
      },
      {
        "q": "他为什么要抬起双手？头上戴着什么颜色的布料？",
        "a": "他要戴上头巾，双手从两边拉起紫色布料，让它盖住头部。布料边缘从脸旁垂到胸前。",
        "start": 46.955,
        "answerStart": 50.28,
        "end": 57.595,
        "tag": "动作意图"
      },
      {
        "q": "他手里展开的是什么东西，旁边还能看到哪些衣物细节？",
        "a": "他正展开手套，一手抓手套口，另一手伸进手套里。旁边是褐色长衣和深色腰带。",
        "start": 61.585,
        "answerStart": 65.78,
        "end": 71.37,
        "tag": "细节观察"
      },
      {
        "q": "回想开头他系腰带的特写，那条腰带是什么材质和颜色的？他是怎么系上的？",
        "a": "那腰带是黑色的，看起来是皮革材质，上面有孔眼。他双手绕腰收紧，把末端系在腰间。",
        "start": 76.16,
        "answerStart": 81.28,
        "end": 88.455,
        "tag": "历史回溯"
      }
    ],
    "recallTurn": 5
  },
  {
    "id": "d4_cockpit_zh",
    "lang": "zh",
    "category": "dynamic",
    "title": "Rally Sim: Mountain Cockpit View",
    "video": "assets/demos/d4_cockpit_zh_desktop.mp4",
    "poster": "assets/demos/d4_cockpit_zh_poster.jpg",
    "duration": 90.0,
    "badges": [
      "横幅与路况",
      "左右方位",
      "前后对比"
    ],
    "recallTurn": 5,
    "turns": [
      {
        "q": "车内能看到什么？窗外是什么样的路？",
        "a": "车内能看到方向盘和司机戴着手套的手。窗外是一条蜿蜒的山路，两旁是郁郁葱葱的树木。",
        "start": 5.585,
        "answerStart": 8.24,
        "end": 25.675,
        "tag": "实时问答"
      },
      {
        "q": "护栏在路的哪一侧？岩壁呢？",
        "a": "护栏在路的左侧，远处是连绵的山脉。右侧是高岩壁，上面有树木，路面很狭窄。",
        "start": 26.025,
        "answerStart": 28.24,
        "end": 42.965,
        "tag": "实时问答"
      },
      {
        "q": "驾驶员怎样握方向盘？车正经过什么地形？",
        "a": "双手戴着黑白手套，正用力转动黑色的方向盘。车正经过高岩壁和狭窄的弯。",
        "start": 43.315,
        "answerStart": 46.24,
        "end": 56.54,
        "tag": "驾驶细节"
      },
      {
        "q": "黑色横幅上有哪些颜色？窗外的山路怎么样？",
        "a": "黑色横幅上有红色和白色大字，左边是PSR图形。车正沿着高岩壁的山路拐弯，周围有树木。",
        "start": 56.89,
        "answerStart": 60.24,
        "end": 75.985,
        "tag": "画面细节"
      },
      {
        "q": "开头车从房屋旁经过时，和现在这段路有什么不同？",
        "a": "开头车从房屋旁经过时，路面是湿的，路边有石墙和树木。现在窗外是高岩壁和树木，没有房屋。",
        "start": 76.335,
        "answerStart": 80.24,
        "end": 89.5,
        "tag": "历史回溯"
      }
    ]
  }
];
