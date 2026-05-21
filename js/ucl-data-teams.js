/* =============================================
   UCL-DATA-TEAMS.JS — 2025/26 歐冠聯賽 36支TeamsData
   UEFA係數：2025/26 抽籤時官方五年係數（Wikipedia league phase table）
   Data截止：2025/26賽季
   ============================================= */

const UCL_TEAMS = {

  // ===== POT 1 =====
  'PSG': {
    name:'Paris Saint-Germain', nameCN:'巴黎聖日耳曼', flag:'https://crests.football-data.org/524.png', pot:1, league:'Ligue 1',
    uefaCoeff:118.5, coach:'Luis Enrique', formation:'4-3-3',
    keyPlayers:[
      {name:'Ousmane Dembélé',pos:'右翼',club:'巴黎聖日耳曼'},
      {name:'Khvicha Kvaratskhelia',pos:'左翼',club:'巴黎聖日耳曼'},
      {name:'Vitinha',pos:'MID',club:'巴黎聖日耳曼'},
      {name:'Achraf Hakimi',pos:'右DEF',club:'巴黎聖日耳曼'},
      {name:'Lucas Chevalier',pos:'GK',club:'巴黎聖日耳曼'}
    ],
    radar:{attack:88,defense:83,midfield:87,speed:90,experience:82},
    style:'高Possession，邊路突破，團隊足球',
    strengths:['Dembélé+Kvaratskhelia雙翼突破犀利','Luis Enrique戰術體系清晰','年輕陣容潛力大'],
    weaknesses:['Kvaratskhelia體系融合仍在進行','歐冠Final經驗不足','關鍵戰抗壓能力存疑'],
    history:'2019/20首進歐冠Final，歷史最佳成績亞軍',
    injuries:[
      {name:'Achraf Hakimi',pos:'右DEF',status:'大腿傷（半Final首回合後Confirm），缺席數週',returnDate:'次回合缺席確定'},
      {name:'Fabián Ruiz',pos:'MID',status:'已完全復出，半Final首回合先發上場並獲Yellow Cards',returnDate:'可Appearances'},
      {name:'Vitinha',pos:'MID',status:'右腳跟發炎，半Final首回合未上場',returnDate:'次回合評估中'}
    ]
  },
  'RMA': {
    name:'Real Madrid', nameCN:'皇家馬德里', flag:'https://crests.football-data.org/86.png', pot:1, league:'La Liga',
    uefaCoeff:143.5, coach:'Álvaro Arbeloa', formation:'4-3-1-2',
    keyPlayers:[
      {name:'Jude Bellingham',pos:'攻擊MID',club:'皇家馬德里'},
      {name:'Vinícius Jr.',pos:'左翼',club:'皇家馬德里'},
      {name:'Kylian Mbappé',pos:'FWD',club:'皇家馬德里'},
      {name:'Aurélien Tchouaméni',pos:'防守MID',club:'皇家馬德里'},
      {name:'Thibaut Courtois',pos:'GK',club:'皇家馬德里'}
    ],
    radar:{attack:96,defense:88,midfield:93,speed:94,experience:98},
    style:'控球為主，快速反擊，Profile能力突破',
    strengths:['Mbappé+Vinícius雙翼極速','歐冠DNA，大賽經驗無人能及','Bellingham關鍵時刻爆發力'],
    weaknesses:['後防老化隱憂','MID節奏控制偶有失衡','板凳深度相對薄弱'],
    history:'歐冠史上最SuccessTeams，15次奪冠，2023/24衛冕冠軍',
    injuries:[
      {name:'Rodrygo',pos:'右翼',status:'右膝前十字韌帶斷裂+半月板',returnDate:'賽季報銷'},
      {name:'Thibaut Courtois',pos:'GK',status:'右腿傷勢',returnDate:'四月底至五月初'},
      {name:'Dani Ceballos',pos:'MID',status:'小腿傷',returnDate:'四月下旬'}
    ]
  },
  'MCI': {
    name:'Manchester City', nameCN:'曼城', flag:'https://crests.football-data.org/65.png', pot:1, league:'Premier League',
    uefaCoeff:137.75, coach:'Pep Guardiola', formation:'4-3-3',
    keyPlayers:[
      {name:'Erling Haaland',pos:'中鋒',club:'曼城'},
      {name:'Tijjani Reijnders',pos:'MID',club:'曼城'},
      {name:'Rayan Cherki',pos:'攻擊MID',club:'曼城'},
      {name:'Phil Foden',pos:'翼鋒/MID',club:'曼城'},
      {name:'Gianluigi Donnarumma',pos:'GK',club:'曼城'}
    ],
    radar:{attack:95,defense:90,midfield:95,speed:88,experience:90},
    style:'極致控球，位置輪轉，高位壓迫',
    strengths:['Haaland禁區終結能力頂級','Guardiola戰術體系成熟','MID控制力聯賽最強'],
    weaknesses:['Rodri傷癒後狀態仍在回升','新援（Reijnders/Cherki）大賽經驗有限','後防Injuries影響輪替'],
    history:'2022/23首奪歐冠，近年穩定進入Quarter-final以上',
    injuries:[
      {name:'Joško Gvardiol',pos:'DEF',status:'脛骨骨折術後',returnDate:'賽季末可望回歸'},
      {name:'Rúben Dias',pos:'中DEF',status:'腳踝傷勢',returnDate:'四月底（本月報銷）'},
      {name:'John Stones',pos:'中DEF',status:'已回歸訓練，可Appearances',returnDate:'已歸隊'},
      {name:'Rodri',pos:'防守MID',status:'腹股溝傷（足總盃半Final未冒險上陣）',returnDate:'下場聯賽（5/4 vs 艾弗頓）目標復出'}
    ]
  },
  'BAY': {
    name:'Bayern Munich', nameCN:'拜仁慕尼黑', flag:'https://crests.football-data.org/5.png', pot:1, league:'Bundesliga',
    uefaCoeff:135.25, coach:'Vincent Kompany', formation:'4-2-3-1',
    keyPlayers:[
      {name:'Harry Kane',pos:'中鋒',club:'拜仁慕尼黑'},
      {name:'Jamal Musiala',pos:'攻擊MID',club:'拜仁慕尼黑'},
      {name:'Michael Olise',pos:'右翼',club:'拜仁慕尼黑'},
      {name:'Joshua Kimmich',pos:'MID/右DEF',club:'拜仁慕尼黑'},
      {name:'Manuel Neuer',pos:'GK',club:'拜仁慕尼黑'}
    ],
    radar:{attack:93,defense:87,midfield:90,speed:88,experience:95},
    style:'高位壓迫，邊路進攻，中路滲透',
    strengths:['KaneGoals效率驚人','Musiala創造力頂級','德甲統治力保證信心'],
    weaknesses:['後防重建期不穩定','Kompany歐冠執教經驗不足','高線防守易被反擊'],
    history:'6次歐冠冠軍，2019/20最近一次奪冠',
    injuries:[
      {name:'Lennart Karl',pos:'FWD',status:'右大腿肌肉撕裂',returnDate:'未定'},
      {name:'Serge Gnabry',pos:'翼鋒',status:'右大腿內收肌撕裂',returnDate:'賽季報銷（確定缺席世界盃）'},
      {name:'Raphael Guerreiro',pos:'左DEF',status:'腿後肌輕微撕裂（vs 美因茨），缺席半Final首回合',returnDate:'次回合評估中'},
      {name:'Tom Bischof',pos:'MID',status:'傷勢，缺席半Final首回合',returnDate:'次回合評估中'}
    ]
  },
  'LIV': {
    name:'Liverpool', nameCN:'利物浦', flag:'https://crests.football-data.org/64.png', pot:1, league:'Premier League',
    uefaCoeff:125.5, coach:'Arne Slot', formation:'4-3-3',
    keyPlayers:[
      {name:'Mohamed Salah',pos:'右翼',club:'利物浦'},
      {name:'Virgil van Dijk',pos:'中DEF',club:'利物浦'},
      {name:'Florian Wirtz',pos:'攻擊MID',club:'利物浦'},
      {name:'Alexander Isak',pos:'中鋒',club:'利物浦'},
      {name:'Alisson',pos:'GK',club:'利物浦'}
    ],
    radar:{attack:91,defense:89,midfield:88,speed:90,experience:90},
    style:'高強度壓迫，快速轉換，邊路交叉',
    strengths:['Salah依然是頂級得分手','Van Dijk後防領袖','Slot帶來新戰術活力'],
    weaknesses:['陣容老化需要Update換代','Slot歐冠執教經驗有限','板凳深度不如曼城'],
    history:'6次歐冠冠軍，2018/19最近一次奪冠',
    injuries:[
      {name:'Mohamed Salah',pos:'右翼',status:'左腿後肌撕裂（vs CRY 4/25），利物浦Confirm賽季End前可復出',returnDate:'五月中旬（世界盃可趕上）'},
      {name:'Hugo Ekitike',pos:'FWD',status:'阿基里斯腱斷裂（vs PSG）',returnDate:'賽季報銷＋世界盃缺席'},
      {name:'Alisson',pos:'GK',status:'肌肉拉傷',returnDate:'評估中'},
      {name:'Wataru Endo',pos:'MID',status:'足部手術',returnDate:'賽季報銷'},
      {name:'Conor Bradley',pos:'右DEF',status:'膝蓋重傷手術',returnDate:'賽季報銷'}
    ]
  },
  'INT': {
    name:'Inter Milan', nameCN:'國際米蘭', flag:'https://crests.football-data.org/108.png', pot:1, league:'Serie A',
    uefaCoeff:116.25, coach:'Cristian Chivu', formation:'3-5-2',
    keyPlayers:[
      {name:'Lautaro Martínez',pos:'FWD',club:'國際米蘭'},
      {name:'Nicolò Barella',pos:'MID',club:'國際米蘭'},
      {name:'Hakan Çalhanoğlu',pos:'MID',club:'國際米蘭'},
      {name:'Marcus Thuram',pos:'FWD',club:'國際米蘭'},
      {name:'Yann Sommer',pos:'GK',club:'國際米蘭'}
    ],
    radar:{attack:88,defense:90,midfield:89,speed:84,experience:88},
    style:'三DEF穩固防守，MID控制，雙FWD配合',
    strengths:['Lautaro+Thuram鋒線組合犀利','三DEF防守體系成熟','BarellaMID引擎'],
    weaknesses:['陣容年齡偏大','翼衛體能消耗大','面對極速反擊時三DEF易被打穿'],
    history:'3次歐冠冠軍，2022/23打入Final'
  },
  'CHE': {
    name:'Chelsea', nameCN:'切爾西', flag:'https://crests.football-data.org/61.png', pot:1, league:'Premier League',
    uefaCoeff:109, coach:'Liam Rosenior', formation:'4-2-3-1',
    keyPlayers:[
      {name:'Cole Palmer',pos:'攻擊MID/右翼',club:'切爾西'},
      {name:'Enzo Fernández',pos:'MID',club:'切爾西'},
      {name:'Moisés Caicedo',pos:'防守MID',club:'切爾西'},
      {name:'Reece James',pos:'右DEF',club:'切爾西'},
      {name:'Robert Sánchez',pos:'GK',club:'切爾西'}
    ],
    radar:{attack:84,defense:78,midfield:82,speed:84,experience:70},
    style:'控球推進，年輕化快速足球',
    strengths:['Palmer創造力與Goals能力頂級','年輕陣容充滿活力','MIDCaicedo+Enzo組合強悍'],
    weaknesses:['陣容過於年輕缺乏經驗','防守穩定性不足','新教練體系磨合中'],
    history:'2020/21歐冠冠軍，2次奪冠（2012、2021）'
  },
  'DOR': {
    name:'Borussia Dortmund', nameCN:'多特蒙德', flag:'https://crests.football-data.org/4.png', pot:1, league:'Bundesliga',
    uefaCoeff:106.75, coach:'Niko Kovac', formation:'4-2-3-1',
    keyPlayers:[
      {name:'Karim Adeyemi',pos:'翼鋒',club:'多特蒙德'},
      {name:'Julian Brandt',pos:'攻擊MID',club:'多特蒙德'},
      {name:'Marcel Sabitzer',pos:'MID',club:'多特蒙德'},
      {name:'Nico Schlotterbeck',pos:'中DEF',club:'多特蒙德'},
      {name:'Gregor Kobel',pos:'GK',club:'多特蒙德'}
    ],
    radar:{attack:82,defense:80,midfield:83,speed:86,experience:82},
    style:'快速反擊，邊路突破，黃牆Home氣勢',
    strengths:['年輕Player爆發力強','Signal Iduna ParkHome優勢','反擊速度極快'],
    weaknesses:['關鍵Player流失風險','防守穩定性不足','聯賽成績波動影響信心'],
    history:'1996/97歐冠冠軍，2023/24打入Final'
  },
  'BAR': {
    name:'FC Barcelona', nameCN:'巴塞隆納', flag:'https://crests.football-data.org/81.png', pot:1, league:'La Liga',
    uefaCoeff:103.25, coach:'Hansi Flick', formation:'4-3-3',
    keyPlayers:[
      {name:'Lamine Yamal',pos:'右翼',club:'巴塞隆納'},
      {name:'Robert Lewandowski',pos:'中鋒',club:'巴塞隆納'},
      {name:'Pedri',pos:'MID',club:'巴塞隆納'},
      {name:'Gavi',pos:'MID',club:'巴塞隆納'},
      {name:'Marc-André ter Stegen',pos:'GK',club:'巴塞隆納'}
    ],
    radar:{attack:92,defense:82,midfield:91,speed:88,experience:86},
    style:'Tiki-taka傳控，青訓新星為核心',
    strengths:['Yamal天賦驚人，17歲即世界級','MIDPedri+Gavi黃金組合','Flick高壓戰術改造Success'],
    weaknesses:['財務問題限制補強','ter Stegen傷病影響','後防線高度不足'],
    history:'5次歐冠冠軍，2014/15最近一次奪冠'
  },

  // ===== POT 2 =====
  'ARS': {
    name:'Arsenal', nameCN:'兵工廠', flag:'https://crests.football-data.org/57.png', pot:2, league:'Premier League',
    uefaCoeff:98, coach:'Mikel Arteta', formation:'4-3-3',
    keyPlayers:[
      {name:'Bukayo Saka',pos:'右翼',club:'兵工廠'},
      {name:'Martin Ødegaard',pos:'攻擊MID',club:'兵工廠'},
      {name:'Viktor Gyökeres',pos:'FWD',club:'兵工廠'},
      {name:'William Saliba',pos:'中DEF',club:'兵工廠'},
      {name:'David Raya',pos:'GK',club:'兵工廠'}
    ],
    radar:{attack:92,defense:90,midfield:90,speed:88,experience:78},
    style:'高位壓迫，定位球戰術強，控球推進',
    strengths:['Saka+Ødegaard右路連線致命','Gyökeres鋒線終結力頂級','Saliba後防磐石'],
    weaknesses:['歐冠經驗相對不足','Gyökeres體系融合仍在進行','面對低位防守時創造力不足'],
    history:'2005/06歐冠亞軍，近年重返歐冠行列',
    injuries:[
      {name:'Bukayo Saka',pos:'右翼',status:'阿基里斯腱問題，已恢復訓練，Arteta Confirm可Appearances但未列入半Final首回合先發',returnDate:'次回合可Appearances'},
      {name:'Kai Havertz',pos:'FWD',status:'肌肉傷勢（vs NEW 4/25），Confirm缺席馬競首回合',returnDate:'歐冠次回合（5/6）評估'},
      {name:'Jurrien Timber',pos:'DEF',status:'腹股溝傷（3/14 起缺陣），Confirm缺席馬競首回合',returnDate:'賽季末評估'},
      {name:'Riccardo Calafiori',pos:'左DEF',status:'已回歸，半Final首回合未先發',returnDate:'可Appearances'},
      {name:'Mikel Merino',pos:'MID',status:'長期傷缺',returnDate:'賽季報銷'},
      {name:'Noni Madueke',pos:'右翼',status:'膝傷恢復，半Final首回合先發上場',returnDate:'已回歸'}
    ]
  },
  'LEV': {
    name:'Bayer Leverkusen', nameCN:'勒沃庫森', flag:'https://crests.football-data.org/3.png', pot:2, league:'Bundesliga',
    uefaCoeff:95.25, coach:'Kasper Hjulmand', formation:'3-4-2-1',
    keyPlayers:[
      {name:'Patrik Schick',pos:'FWD',club:'勒沃庫森'},
      {name:'Alejandro Grimaldo',pos:'左DEF',club:'勒沃庫森'},
      {name:'Edmond Tapsoba',pos:'中DEF',club:'勒沃庫森'},
      {name:'Aleix García',pos:'MID',club:'勒沃庫森'},
      {name:'Lukáš Hrádecký',pos:'GK',club:'勒沃庫森'}
    ],
    radar:{attack:82,defense:82,midfield:83,speed:82,experience:75},
    style:'Hjulmand接手後體系重整，注重防守紀律',
    strengths:['SchickGoals穩定','Grimaldo定位球專家','歐戰底蘊尚在'],
    weaknesses:['失去Wirtz+Alonso後戰力下滑','教練三度更替影響穩定性','板凳深度有限'],
    history:'2023/24德甲不敗冠軍，歐冠最佳成績2001/02亞軍'
  },
  'ATM': {
    name:'Atlético Madrid', nameCN:'馬德里競技', flag:'https://crests.football-data.org/78.png', pot:2, league:'La Liga',
    uefaCoeff:93.5, coach:'Diego Simeone', formation:'3-5-2',
    keyPlayers:[
      {name:'Antoine Griezmann',pos:'FWD/攻擊MID',club:'馬德里競技'},
      {name:'Julián Álvarez',pos:'FWD',club:'馬德里競技'},
      {name:'Koke',pos:'MID',club:'馬德里競技'},
      {name:'José María Giménez',pos:'中DEF',club:'馬德里競技'},
      {name:'Jan Oblak',pos:'GK',club:'馬德里競技'}
    ],
    radar:{attack:85,defense:90,midfield:84,speed:82,experience:94},
    style:'鐵血防守，強悍對抗，高效反擊',
    strengths:['Simeone防守體系歐洲最佳','Álvarez帶來新鋒線活力','大賽經驗極其豐富'],
    weaknesses:['進攻創造力偶有不足','陣容老化趨勢','Possession低時易被壓制'],
    history:'2013/14、2015/16兩次歐冠亞軍',
    injuries:[
      {name:'Julián Álvarez',pos:'FWD',status:'腳踝扭傷（首回合 Rice 壓到），檢查Confirm無大礙，Simeone Confirm可Appearances次回合',returnDate:'次回合可Appearances'},
      {name:'David Hancko',pos:'DEF',status:'腳踝傷恢復，半Final首回合先發Appearances',returnDate:'已回歸'},
      {name:'Pablo Barrios',pos:'MID',status:'大腿傷',returnDate:'缺陣'},
      {name:'José Giménez',pos:'中DEF',status:'肌肉傷勢',returnDate:'缺陣'},
      {name:'Ademola Lookman',pos:'FWD',status:'內收肌傷恢復，半Final首回合先發Appearances',returnDate:'已回歸'}
    ]
  },
  'BEN': {
    name:'Benfica', nameCN:'本菲卡', flag:'https://crests.football-data.org/1903.png', pot:2, league:'Liga Portugal',
    uefaCoeff:87.75, coach:'José Mourinho', formation:'4-2-3-1',
    keyPlayers:[
      {name:'Vangelis Pavlidis',pos:'FWD',club:'本菲卡'},
      {name:'Fredrik Aursnes',pos:'MID',club:'本菲卡'},
      {name:'António Silva',pos:'中DEF',club:'本菲卡'},
      {name:'Kerem Aktürkoğlu',pos:'翼鋒',club:'本菲卡'},
      {name:'Anatoliy Trubin',pos:'GK',club:'本菲卡'}
    ],
    radar:{attack:80,defense:80,midfield:78,speed:80,experience:76},
    style:'Mourinho接手後強化防守紀律，伺機反擊',
    strengths:['Mourinho大賽經驗豐富','PavlidisGoals效率','Home氣氛火爆'],
    weaknesses:['每季主力被挖角','歐冠淘汰賽穩定性差','關鍵位置深度不足'],
    history:'2次歐冠冠軍（1961、1962），2022/23Quarter-final'
  },
  'ATA': {
    name:'Atalanta', nameCN:'亞特蘭大', flag:'https://crests.football-data.org/102.png', pot:2, league:'Serie A',
    uefaCoeff:82, coach:'Raffaele Palladino', formation:'3-4-1-2',
    keyPlayers:[
      {name:'Ademola Lookman',pos:'FWD',club:'亞特蘭大'},
      {name:'Charles De Ketelaere',pos:'攻擊MID',club:'亞特蘭大'},
      {name:'Éderson',pos:'MID',club:'亞特蘭大'},
      {name:'Marten de Roon',pos:'MID',club:'亞特蘭大'},
      {name:'Marco Carnesecchi',pos:'GK',club:'亞特蘭大'}
    ],
    radar:{attack:84,defense:82,midfield:85,speed:84,experience:74},
    style:'高強度壓迫，人盯人防守，全攻全守',
    strengths:['Palladino延續三DEF體系','Lookman大賽爆發力強','團隊默契極佳'],
    weaknesses:['缺乏頂級Profile能力','歐冠經驗較淺','板凳深度不足'],
    history:'2023/24歐聯冠軍，歐冠最佳成績2019/20Quarter-final'
  },
  'VIL': {
    name:'Villarreal', nameCN:'比利亞雷阿爾', flag:'img/villarreal.png', pot:2, league:'La Liga',
    uefaCoeff:82, coach:'Marcelino', formation:'4-4-2',
    keyPlayers:[{name:'Alexander Sørloth',pos:'FWD',club:'比利亞雷阿爾'},{name:'Santi Comesaña',pos:'MID',club:'比利亞雷阿爾'},{name:'Juan Foyth',pos:'中DEF',club:'比利亞雷阿爾'},{name:'Dani Parejo',pos:'MID',club:'比利亞雷阿爾'},{name:'Diego Conde',pos:'GK',club:'比利亞雷阿爾'}],
    radar:{attack:78,defense:78,midfield:80,speed:78,experience:75},
    style:'技術流西班牙足球，MID控制為主',
    strengths:['西甲MID控制傳統','Parejo組織經驗豐富','團隊戰術紀律佳'],
    weaknesses:['缺乏頂級球星','歐冠經驗有限','面對強隊防守壓力大'],
    history:'2005/06歐冠Semi-final，2020/21歐霸冠軍'
  },
  'JUV': {
    name:'Juventus', nameCN:'尤文圖斯', flag:'https://crests.football-data.org/109.png', pot:2, league:'Serie A',
    uefaCoeff:74.25, coach:'Luciano Spalletti', formation:'4-2-3-1',
    keyPlayers:[
      {name:'Dušan Vlahović',pos:'中鋒',club:'尤文圖斯'},
      {name:'Teun Koopmeiners',pos:'攻擊MID',club:'尤文圖斯'},
      {name:'Manuel Locatelli',pos:'MID',club:'尤文圖斯'},
      {name:'Gleison Bremer',pos:'中DEF',club:'尤文圖斯'},
      {name:'Michele Di Gregorio',pos:'GK',club:'尤文圖斯'}
    ],
    radar:{attack:82,defense:84,midfield:80,speed:82,experience:88},
    style:'穩固防守，伺機反擊，注重戰術紀律',
    strengths:['義式防守DNA','Vlahović禁區終結力強','Spalletti帶來新風格'],
    weaknesses:['進攻流暢度不足','MID創造力缺乏','近年歐冠成績下滑'],
    history:'2次歐冠冠軍（1985、1996），近年多次進入淘汰賽'
  },
  'SGE': {
    name:'Eintracht Frankfurt', nameCN:'法蘭克福', flag:'https://crests.football-data.org/19.png', pot:2, league:'Bundesliga',
    uefaCoeff:74, coach:'Albert Riera', formation:'3-4-2-1',
    keyPlayers:[{name:'Jonathan Burkardt',pos:'FWD',club:'法蘭克福'},{name:'Ansgar Knauff',pos:'翼鋒',club:'法蘭克福'},{name:'Mario Götze',pos:'攻擊MID',club:'法蘭克福'},{name:'Ellyes Skhiri',pos:'MID',club:'法蘭克福'},{name:'Michael Zetterer',pos:'GK',club:'法蘭克福'}],
    radar:{attack:78,defense:74,midfield:78,speed:80,experience:70},
    style:'快速反擊，高位壓迫，三DEF體系',
    strengths:['Burkardt進攻終結效率不俗','反擊速度快','Home氣氛佳'],
    weaknesses:['防守不夠穩定','板凳深度不足','大賽經驗欠缺'],
    history:'2021/22歐霸冠軍，重返歐冠舞台'
  },
  'BRU': {
    name:'Club Brugge', nameCN:'布魯日', flag:'https://crests.football-data.org/851.png', pot:2, league:'Jupiler Pro League',
    uefaCoeff:71.75, coach:'Ivan Leko', formation:'4-3-3',
    keyPlayers:[
      {name:'Christos Tzolis',pos:'左翼',club:'布魯日'},
      {name:'Hugo Vetlesen',pos:'MID',club:'布魯日'},
      {name:'Hans Vanaken',pos:'攻擊MID',club:'布魯日'},
      {name:'Brandon Mechele',pos:'中DEF',club:'布魯日'},
      {name:'Simon Mignolet',pos:'GK',club:'布魯日'}
    ],
    radar:{attack:74,defense:74,midfield:74,speed:76,experience:72},
    style:'比利時傳統控球，穩健務實',
    strengths:['Vanaken大賽經驗豐富','MignoletGK穩定','比甲霸主信心足'],
    weaknesses:['歐冠實力差距明顯','PlayerProfile能力有限','面對強隊難以控球'],
    history:'歐冠最佳成績2022/23Round of 16'
  },

  // ===== POT 3 =====
  'TOT': {
    name:'Tottenham Hotspur', nameCN:'托特納姆熱刺', flag:'https://crests.football-data.org/73.png', pot:3, league:'Premier League',
    uefaCoeff:70.25, coach:'Roberto De Zerbi', formation:'4-3-3',
    keyPlayers:[{name:'Mohammed Kudus',pos:'攻擊MID/翼鋒',club:'熱刺'},{name:'Dominic Solanke',pos:'FWD',club:'熱刺'},{name:'Cristian Romero',pos:'中DEF',club:'熱刺'},{name:'Xavi Simons',pos:'攻擊MID',club:'熱刺'},{name:'Guglielmo Vicario',pos:'GK',club:'熱刺'}],
    radar:{attack:80,defense:76,midfield:80,speed:83,experience:72},
    style:'De Zerbi控球哲學導入中，後場出球為主',
    strengths:['Kudus+Simons創造力雙核','Romero防守領袖','歐戰底蘊尚在'],
    weaknesses:['賽季中三度換帥陣容動盪','防守穩定性不足','Injuries問題長期嚴重'],
    history:'2018/19歐冠Final亞軍'
  },
  'PSV': {
    name:'PSV Eindhoven', nameCN:'PSV恩荷芬', flag:'https://crests.football-data.org/674.png', pot:3, league:'Eredivisie',
    uefaCoeff:69.25, coach:'Peter Bosz', formation:'4-3-3',
    keyPlayers:[
      {name:'Johan Bakayoko',pos:'右翼',club:'PSV恩荷芬'},
      {name:'Ivan Perišić',pos:'翼鋒',club:'PSV恩荷芬'},
      {name:'Malik Tillman',pos:'攻擊MID',club:'PSV恩荷芬'},
      {name:'Jerdy Schouten',pos:'MID',club:'PSV恩荷芬'},
      {name:'Walter Benítez',pos:'GK',club:'PSV恩荷芬'}
    ],
    radar:{attack:80,defense:74,midfield:78,speed:82,experience:66},
    style:'荷蘭全攻全守，控球進攻為主',
    strengths:['Bakayoko速度與技術出色','荷甲冠軍帶來信心','整體配合流暢'],
    weaknesses:['歐冠對陣頂級Teams經驗不足','防守強度不夠','關鍵Player可能被挖角'],
    history:'1987/88歐冠冠軍，近年重返歐冠'
  },
  'AJA': {
    name:'Ajax', nameCN:'阿賈克斯', flag:'https://crests.football-data.org/678.png', pot:3, league:'Eredivisie',
    uefaCoeff:67.25, coach:'Oscar Garcia', formation:'4-3-3',
    keyPlayers:[
      {name:'Brian Brobbey',pos:'中鋒',club:'阿賈克斯'},
      {name:'Mika Godts',pos:'翼鋒',club:'阿賈克斯'},
      {name:'Kenneth Taylor',pos:'MID',club:'阿賈克斯'},
      {name:'Josip Šutalo',pos:'中DEF',club:'阿賈克斯'},
      {name:'Remko Pasveer',pos:'GK',club:'阿賈克斯'}
    ],
    radar:{attack:78,defense:72,midfield:76,speed:80,experience:72},
    style:'全攻全守Cruyff哲學，青訓為本',
    strengths:['Johan Cruyff ArenaHome','青訓持續產出','荷蘭足球DNA'],
    weaknesses:['近年競爭力大幅下滑','球星流失嚴重','歐冠Group Stage表現不穩'],
    history:'4次歐冠冠軍，2018/19Semi-final驚奇之旅'
  },
  'NAP': {
    name:'Napoli', nameCN:'拿坡里', flag:'https://crests.football-data.org/113.png', pot:3, league:'Serie A',
    uefaCoeff:61, coach:'Antonio Conte', formation:'3-4-2-1',
    keyPlayers:[
      {name:'Romelu Lukaku',pos:'中鋒',club:'拿坡里'},
      {name:'David Neres',pos:'翼鋒',club:'拿坡里'},
      {name:'Stanislav Lobotka',pos:'MID',club:'拿坡里'},
      {name:'Amir Rrahmani',pos:'中DEF',club:'拿坡里'},
      {name:'Alex Meret',pos:'GK',club:'拿坡里'}
    ],
    radar:{attack:86,defense:82,midfield:84,speed:86,experience:72},
    style:'Conte式鐵血防守，快速轉換進攻',
    strengths:['Lukaku禁區終結能力強悍','Neres盤帶突破犀利','Conte大賽執教經驗'],
    weaknesses:['核心Player流失需要重建','陣容磨合需要Time','歐冠淘汰賽經驗不足'],
    history:'歐冠最佳成績2022/23Quarter-final，隊史首次'
  },
  'SCP': {
    name:'Sporting CP', nameCN:'里斯本競技', flag:'https://crests.football-data.org/498.png', pot:3, league:'Liga Portugal',
    uefaCoeff:59, coach:'Rui Borges', formation:'3-4-3',
    keyPlayers:[
      {name:'Francisco Trincão',pos:'翼鋒',club:'里斯本競技'},
      {name:'Pedro Gonçalves',pos:'攻擊MID',club:'里斯本競技'},
      {name:'Hidemasa Morita',pos:'MID',club:'里斯本競技'},
      {name:'Gonçalo Inácio',pos:'中DEF',club:'里斯本競技'},
      {name:'Franco Israel',pos:'GK',club:'里斯本競技'}
    ],
    radar:{attack:76,defense:78,midfield:80,speed:80,experience:68},
    style:'三DEF高壓體系，團隊進攻為核心',
    strengths:['Borges延續Amorim戰術框架','Pedro Gonçalves創造力出色','葡超統治力帶來信心'],
    weaknesses:['鋒線Goals效率不足','歐冠淘汰賽經驗不足','板凳深度有限'],
    history:'歐冠最佳成績2008/09Round of 16',
    injuries:[
      {name:'Fotis Ioannidis',pos:'FWD',status:'膝傷',returnDate:'未定'},
      {name:'Nuno Santos',pos:'翼鋒',status:'腿後肌傷（長期）',returnDate:'賽季報銷'},
      {name:'Geovany Quenda',pos:'翼鋒',status:'足部骨折',returnDate:'未定'},
      {name:'Zeno Debast',pos:'DEF',status:'腿傷',returnDate:'評估中'}
    ]
  },
  'OLY': {
    name:'Olympiacos', nameCN:'奧林匹亞科斯', flag:'https://crests.football-data.org/567.png', pot:3, league:'Super League Greece',
    uefaCoeff:56.5, coach:'José Luis Mendilibar', formation:'4-2-3-1',
    keyPlayers:[{name:'Ayoub El Kaabi',pos:'FWD',club:'奧林匹亞科斯'},{name:'Rodinei',pos:'右DEF',club:'奧林匹亞科斯'},{name:'Santiago Hezze',pos:'MID',club:'奧林匹亞科斯'},{name:'Gelson Martins',pos:'翼鋒',club:'奧林匹亞科斯'},{name:'Konstantinos Tzolakis',pos:'GK',club:'奧林匹亞科斯'}],
    radar:{attack:74,defense:72,midfield:72,speed:76,experience:65},
    style:'務實防守，快速反擊',
    strengths:['El KaabiGoals效率高','歐協聯冠軍信心','Home氛圍狂熱'],
    weaknesses:['整體陣容實力有差距','聯賽競爭力不足','Away表現不穩'],
    history:'2023/24歐協聯冠軍，希臘豪門首座歐洲獎杯'
  },
  'SLA': {
    name:'Slavia Prague', nameCN:'布拉格斯拉維亞', flag:'https://crests.football-data.org/396.png', pot:3, league:'Czech First League',
    uefaCoeff:51, coach:'Jindřich Trpišovský', formation:'4-2-3-1',
    keyPlayers:[{name:'Tomáš Chorý',pos:'FWD',club:'布拉格斯拉維亞'},{name:'Lukáš Provod',pos:'MID',club:'布拉格斯拉維亞'},{name:'Oscar Dorley',pos:'MID',club:'布拉格斯拉維亞'},{name:'Igoh Ogbu',pos:'中DEF',club:'布拉格斯拉維亞'},{name:'Jindřich Staněk',pos:'GK',club:'布拉格斯拉維亞'}],
    radar:{attack:70,defense:72,midfield:70,speed:74,experience:60},
    style:'團隊足球，高壓逼搶，跑動量大',
    strengths:['跑動量聯賽最高','團隊凝聚力強','Home難攻不落'],
    weaknesses:['Profile能力與頂級Teams差距大','國際賽經驗不足','關鍵Player可能被挖角'],
    history:'捷克傳統豪門，近年穩定出現在歐戰'
  },
  'BOD': {
    name:'Bodø/Glimt', nameCN:'博德/格利姆特', flag:'https://crests.football-data.org/602.png', pot:3, league:'Eliteserien',
    uefaCoeff:49, coach:'Kjetil Knutsen', formation:'4-3-3',
    keyPlayers:[{name:'Kasper Junker',pos:'FWD',club:'博德/格利姆特'},{name:'Patrick Berg',pos:'MID',club:'博德/格利姆特'},{name:'Ulrik Saltnes',pos:'MID',club:'博德/格利姆特'},{name:'Isak Määttä',pos:'翼鋒',club:'博德/格利姆特'},{name:'Nikita Haikin',pos:'GK',club:'博德/格利姆特'}],
    radar:{attack:75,defense:68,midfield:74,speed:78,experience:55},
    style:'北歐進攻足球，快速傳導，團隊配合',
    strengths:['Knutsen戰術體系獨特','團隊足球流暢','不怕強隊的心態'],
    weaknesses:['北極圈氣候影響Schedule','Player流失嚴重','體能在密集Schedule中是Challenge'],
    history:'挪威小城奇蹟，曾在歐洲賽場痛擊羅馬6:1'
  },
  'MAR': {
    name:'Olympique Marseille', nameCN:'馬賽', flag:'https://crests.football-data.org/516.png', pot:3, league:'Ligue 1',
    uefaCoeff:48, coach:'Habib Beye', formation:'3-4-3',
    keyPlayers:[
      {name:'Mason Greenwood',pos:'FWD',club:'馬賽'},
      {name:'Amine Harit',pos:'攻擊MID',club:'馬賽'},
      {name:'Pierre-Emile Højbjerg',pos:'MID',club:'馬賽'},
      {name:'Leonardo Balerdi',pos:'中DEF',club:'馬賽'},
      {name:'Pau López',pos:'GK',club:'馬賽'}
    ],
    radar:{attack:80,defense:74,midfield:78,speed:82,experience:72},
    style:'De Zerbi控球哲學，從後場建構進攻',
    strengths:['De Zerbi戰術體系吸引人','VélodromeHome瘋狂','Player求W慾望強'],
    weaknesses:['陣容穩定性差','歐冠近年表現糟糕','後防易被快速反擊擊穿'],
    history:'1992/93歐冠冠軍，法國唯一奪冠Teams'
  },

  // ===== POT 4 =====
  'COP': {
    name:'FC Copenhagen', nameCN:'哥本哈根', flag:'img/copenhagen.png', pot:4, league:'Danish Superliga',
    uefaCoeff:44.875, coach:'Jacob Neestrup', formation:'3-4-2-1',
    keyPlayers:[{name:'Mohamed Elyounoussi',pos:'翼鋒',club:'哥本哈根'},{name:'Diogo Gonçalves',pos:'右翼衛',club:'哥本哈根'},{name:'Lukas Lerager',pos:'MID',club:'哥本哈根'},{name:'Denis Vavro',pos:'中DEF',club:'哥本哈根'},{name:'Dominik Kotarski',pos:'GK',club:'哥本哈根'}],
    radar:{attack:72,defense:72,midfield:70,speed:74,experience:60},
    style:'丹麥務實足球，穩守反擊',
    strengths:['KotarskiGK表現出色','防守組織嚴密','歐冠經驗累積中'],
    weaknesses:['進攻火力不足','聯賽水D限制Player成長','板凳深度不夠'],
    history:'2023/24歐冠Round of 16，丹麥最Success的歐戰Teams'
  },
  'MON': {
    name:'AS Monaco', nameCN:'摩納哥', flag:'https://crests.football-data.org/548.png', pot:4, league:'Ligue 1',
    uefaCoeff:41, coach:'Sébastien Pocognoli', formation:'4-2-3-1',
    keyPlayers:[
      {name:'Folarin Balogun',pos:'FWD',club:'摩納哥'},
      {name:'Aleksandr Golovin',pos:'攻擊MID',club:'摩納哥'},
      {name:'Denis Zakaria',pos:'MID',club:'摩納哥'},
      {name:'Vanderson',pos:'右DEF',club:'摩納哥'},
      {name:'Philipp Köhn',pos:'GK',club:'摩納哥'}
    ],
    radar:{attack:78,defense:74,midfield:78,speed:82,experience:62},
    style:'年輕快速，反擊為主，培養新星',
    strengths:['Player速度快','青訓與轉賣模式成熟','Pocognoli戰術紀律好'],
    weaknesses:['歐冠經驗嚴重不足','關鍵Player隨時可能離隊','整體實力與頂級隊伍有差距'],
    history:'2016/17歐冠Semi-final，Mbappé成名之地'
  },
  'GAL': {
    name:'Galatasaray', nameCN:'加拉塔薩雷', flag:'img/galatasaray.png', pot:4, league:'Süper Lig',
    uefaCoeff:38.25, coach:'Okan Buruk', formation:'4-2-3-1',
    keyPlayers:[
      {name:'Mauro Icardi',pos:'中鋒',club:'加拉塔薩雷'},
      {name:'Victor Osimhen',pos:'FWD',club:'加拉塔薩雷'},
      {name:'Leroy Sané',pos:'翼鋒',club:'加拉塔薩雷'},
      {name:'Davinson Sánchez',pos:'中DEF',club:'加拉塔薩雷'},
      {name:'Uğurcan Çakır',pos:'GK',club:'加拉塔薩雷'}
    ],
    radar:{attack:80,defense:74,midfield:78,speed:78,experience:78},
    style:'球星驅動，狂熱Home，攻勢足球',
    strengths:['Türk Telekom ArenaHome瘋狂','經驗豐富的外援','球迷第12人效應'],
    weaknesses:['Away戰力大幅下降','防守紀律性不足','陣容年齡偏大'],
    history:'歐冠最佳成績2000/01Quarter-final'
  },
  'USG': {
    name:'Union Saint-Gilloise', nameCN:'聖吉爾聯合', flag:'https://crests.football-data.org/2186.png', pot:4, league:'Jupiler Pro League',
    uefaCoeff:36, coach:'David Hubert', formation:'3-5-2',
    keyPlayers:[{name:'Cameron Puertas',pos:'攻擊MID',club:'聖吉爾聯合'},{name:'Kevin Mac Allister',pos:'中DEF',club:'聖吉爾聯合'},{name:'Mohammed Fuseini',pos:'翼鋒',club:'聖吉爾聯合'},{name:'Ross Sykes',pos:'中DEF',club:'聖吉爾聯合'},{name:'Anthony Moris',pos:'GK',club:'聖吉爾聯合'}],
    radar:{attack:70,defense:68,midfield:70,speed:72,experience:45},
    style:'比利時新派足球，進攻導向',
    strengths:['Puertas創造力突出','新興勁旅無畏氣勢','團隊戰術執行力好'],
    weaknesses:['歐冠零經驗','Player可能被大隊挖走','整體實力差距大'],
    history:'比利時足球新勢力，首次參加歐冠'
  },
  'QAR': {
    name:'Qarabağ FK', nameCN:'卡拉巴赫', flag:'img/qarabag.png', pot:4, league:'Azerbaijan Premier League',
    uefaCoeff:32, coach:'Gurban Gurbanov', formation:'4-2-3-1',
    keyPlayers:[{name:'Nariman Akhundzade',pos:'FWD',club:'卡拉巴赫'},{name:'Abdellah Zoubir',pos:'翼鋒',club:'卡拉巴赫'},{name:'Richard Almeida',pos:'MID',club:'卡拉巴赫'},{name:'Kevin Medina',pos:'MID',club:'卡拉巴赫'},{name:'Shahrudin Mahammadaliyev',pos:'GK',club:'卡拉巴赫'}],
    radar:{attack:68,defense:66,midfield:66,speed:72,experience:50},
    style:'務實足球，密集防守，快速反擊',
    strengths:['Gurbanov長期執教體系穩定','Teams凝聚力強','Group Stage不放棄精神'],
    weaknesses:['與歐洲頂級的實力差距','缺乏頂級球星','Home城市受戰爭影響'],
    history:'阿塞拜疆足球代表，多次參加歐冠正賽'
  },
  'ATH': {
    name:'Athletic Bilbao', nameCN:'畢爾包競技', flag:'https://crests.football-data.org/77.png', pot:4, league:'La Liga',
    uefaCoeff:26.75, coach:'Ernesto Valverde', formation:'4-2-3-1',
    keyPlayers:[{name:'Nico Williams',pos:'左翼',club:'畢爾包競技'},{name:'Oihan Sancet',pos:'攻擊MID',club:'畢爾包競技'},{name:'Iñaki Williams',pos:'FWD',club:'畢爾包競技'},{name:'Unai Simón',pos:'GK',club:'畢爾包競技'},{name:'Dani Vivian',pos:'中DEF',club:'畢爾包競技'}],
    radar:{attack:80,defense:78,midfield:78,speed:82,experience:68},
    style:'全巴斯克Player，高強度壓迫，永不放棄',
    strengths:['Nico Williams速度與技術頂級','巴斯克人精神永不言敗','Valverde戰術經驗豐富'],
    weaknesses:['只用巴斯克Player限制引援','板凳深度受限','歐冠經驗不足'],
    history:'西甲從未降級的三隊之一，只使用巴斯克Player的獨特傳統'
  },
  'NEW': {
    name:'Newcastle United', nameCN:'紐卡索聯', flag:'https://crests.football-data.org/67.png', pot:4, league:'Premier League',
    uefaCoeff:23.039, coach:'Eddie Howe', formation:'4-3-3',
    keyPlayers:[
      {name:'Bruno Guimarães',pos:'MID',club:'紐卡索聯'},
      {name:'Anthony Gordon',pos:'左翼',club:'紐卡索聯'},
      {name:'Sandro Tonali',pos:'MID',club:'紐卡索聯'},
      {name:'Sven Botman',pos:'中DEF',club:'紐卡索聯'},
      {name:'Nick Pope',pos:'GK',club:'紐卡索聯'}
    ],
    radar:{attack:78,defense:80,midfield:83,speed:82,experience:62},
    style:'快速直接，強力衝擊，堅實防守',
    strengths:['Bruno+Tonali雙核MID','Gordon邊路突破','St. James\' ParkHome氣勢'],
    weaknesses:['歐冠經驗幾乎為零','傷病陣容管理Challenge','面對頂級Teams戰術應變不足'],
    history:'歐冠最佳成績2002/03Group Stage出線'
  },
  'PAF': {
    name:'Pafos FC', nameCN:'帕福斯', flag:'https://crests.football-data.org/1044.png', pot:4, league:'Cypriot First Division',
    uefaCoeff:11.125, coach:'Albert Celades', formation:'4-3-3',
    keyPlayers:[{name:'Anderson Correia',pos:'FWD',club:'帕福斯'},{name:'Jairo',pos:'翼鋒',club:'帕福斯'},{name:'Bruno Felipe',pos:'MID',club:'帕福斯'},{name:'Pierre Kunde',pos:'防守MID',club:'帕福斯'},{name:'Dorde Nikolić',pos:'GK',club:'帕福斯'}],
    radar:{attack:64,defense:62,midfield:64,speed:68,experience:40},
    style:'地中海務實足球，防守為先',
    strengths:['黑馬心態毫無壓力','團隊凝聚力強','Home氣氛佳'],
    weaknesses:['歐冠完全沒經驗','Profile能力差距最大','塞浦路斯聯賽水D有限'],
    history:'塞浦路斯Teams首次打入歐冠正賽，史無前例'
  },
  'KAI': {
    name:'FC Kairat', nameCN:'凱拉特', flag:'https://crests.football-data.org/6806.png', pot:4, league:'Kazakhstan Premier League',
    uefaCoeff:5.5, coach:'Rafael Urazbakhtin', formation:'4-2-3-1',
    keyPlayers:[{name:'Dastan Satpayev',pos:'FWD',club:'凱拉特'},{name:'Bauyrzhan Islamkhan',pos:'攻擊MID',club:'凱拉特'},{name:'Gafurzhan Suyumbayev',pos:'MID',club:'凱拉特'},{name:'Marin Tomasov',pos:'翼鋒',club:'凱拉特'},{name:'Stas Pokatilov',pos:'GK',club:'凱拉特'}],
    radar:{attack:62,defense:60,midfield:62,speed:68,experience:35},
    style:'中亞足球風格，速度與力量',
    strengths:['Home人工草皮優勢','球迷狂熱支持','不怕Defeat的精神'],
    weaknesses:['與歐洲強隊實力差距最大','長途Away旅程影響','缺乏國際賽經驗'],
    history:'哈薩克斯坦傳統強隊，首次參加歐冠正賽'
  },
};

// 導出供 tournament.js 使用
if (typeof window !== 'undefined') window.UCL_TEAMS = UCL_TEAMS;
