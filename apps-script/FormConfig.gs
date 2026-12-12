// Question text transcribed from the supplied 26.27 PDF; asterisk-required status preserved.
// PDF print output does not identify most text response lengths. These are configured as paragraph items for usability.
// Special types: Q5 date; Q8/Q9/Q15 choices; Q83 linear scale; Q40/Q89 request a pasted Drive link.
var FORM_CONFIG = {
  "COMMON_QUESTION_IDS": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    15
  ],
  "QUESTIONS": {
    "1": {
      "number": 1,
      "title": "Email",
      "required": true,
      "type": "SHORT_TEXT",
      "choices": []
    },
    "2": {
      "number": 2,
      "title": "First Name",
      "required": true,
      "type": "SHORT_TEXT",
      "choices": []
    },
    "3": {
      "number": 3,
      "title": "Last Name",
      "required": true,
      "type": "SHORT_TEXT",
      "choices": []
    },
    "4": {
      "number": 4,
      "title": "Preferred Name",
      "required": true,
      "type": "SHORT_TEXT",
      "choices": []
    },
    "5": {
      "number": 5,
      "title": "Date Of Birth",
      "required": true,
      "type": "DATE",
      "choices": []
    },
    "6": {
      "number": 6,
      "title": "Email Address (AIESEC mail address is preferred )",
      "required": true,
      "type": "SHORT_TEXT",
      "choices": []
    },
    "7": {
      "number": 7,
      "title": "Phone Number",
      "required": true,
      "type": "SHORT_TEXT",
      "choices": []
    },
    "8": {
      "number": 8,
      "title": "Faculty",
      "required": true,
      "type": "MULTIPLE_CHOICE",
      "choices": [
        "Faculty Of Agriculture",
        "Faculty Of Allied Health Science",
        "Faculty Of Arts",
        "Faculty Of Dental Sciences",
        "Faculty Of Engineering",
        "Faculty Of Management",
        "Faculty Of Medicine",
        "Faculty Of Science",
        "Faculty Of Veterinary Medicine And Animal Sciences",
        "Other"
      ]
    },
    "9": {
      "number": 9,
      "title": "Batch",
      "required": true,
      "type": "MULTIPLE_CHOICE",
      "choices": [
        "21",
        "22",
        "23",
        "24"
      ]
    },
    "10": {
      "number": 10,
      "title": "What drives you to apply for the LB?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "11": {
      "number": 11,
      "title": "What are your previous roles in front offices in AIESEC for the term  25.26 and Summer 26.27",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "12": {
      "number": 12,
      "title": "Name the national/international conferences you have attended in  AIESEC.",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "13": {
      "number": 13,
      "title": "Name the OCs you have contributed with the positions.",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "15": {
      "number": 15,
      "title": "Second Preference - Front Office",
      "required": false,
      "type": "MULTIPLE_CHOICE",
      "choices": [
        "iGV",
        "oGV",
        "iGTa/Te",
        "oGTa/Te"
      ]
    },
    "18": {
      "number": 18,
      "title": "A project is falling behind schedule due to delays from a Team Leader.  How would you handle the situation while ensuring project delivery?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "19": {
      "number": 19,
      "title": "How would you manage and support multiple Team Leaders while  ensuring they remain accountable for their targets and responsibilities?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "20": {
      "number": 20,
      "title": "Describe how you would maintain relationships with existing partners  and ensure a positive partnership experience throughout a project.",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "21": {
      "number": 21,
      "title": "What steps would you take to ensure all project documentation, audits,  and compliance requirements are completed accurately and on time?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "22": {
      "number": 22,
      "title": "If you were appointed as Manager iGV – B2B today, what would be  your top three priorities during your first month in the role?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "54": {
      "number": 54,
      "title": "01. How would you identify and prioritize potential organizations for  partnership outreach while ensuring alignment with current IR demand and EP needs?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "55": {
      "number": 55,
      "title": "02. Imagine that several important partner documents and trackers  have not been updated for weeks. How would you organize and restore the documentation system?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "56": {
      "number": 56,
      "title": "03. A member of your team is consistently missing deadlines for  market research and outreach tasks. How would you address the situation and improve their performance?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "57": {
      "number": 57,
      "title": "04. Describe how you would convert market research findings into a  pipeline of qualified leads and eventually into signed partnerships.",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "58": {
      "number": 58,
      "title": "05. You are responsible for coordinating an outreach event involving  Marketing, VD, and external partners. How would you plan and execute the event to ensure maximum impact and professionalism?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "24": {
      "number": 24,
      "title": "1. What key aspects and data points would you consider when  conducting an IR analysis to identify high-potential partner entities and regions for the term?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "25": {
      "number": 25,
      "title": "2. How would you design a term-long IR strategy using global vacation  periods and peak exchange seasons?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "26": {
      "number": 26,
      "title": "3. How would you handle situations where Sri Lanka or the entity has  a damaged reputation due to past experiences, while ensuring transparency and long-term trust with partners?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "27": {
      "number": 27,
      "title": "4. How would you ensure alignment between information given by IR  department and actual value delivery, and what systems would you put in place to prevent misalignment?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "28": {
      "number": 28,
      "title": "5. What are the steps that you can take to ensure effective synergy  between IR, VD, and Marketing back office in terms of IR content creation?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "29": {
      "number": 29,
      "title": "6. Propose one IR-focused event or campaign that could boost partner  engagement and applications. What would be its strategic objective and expected impact?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "30": {
      "number": 30,
      "title": "1. How would you plan and schedule IR calls throughout the term to  ensure consistency and effectiveness?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "31": {
      "number": 31,
      "title": "2. During an IR call, a partner entity expresses reluctance to send EPs  to Sri Lanka due to a previous negative experience with another entity. How would you communicate confidence, rebuild trust, and position AIESEC in Kandy as a reliable and safe option?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "32": {
      "number": 32,
      "title": "3. What strategies would you use to highlight AIESEC in Kandy and its  projects during IR calls?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "33": {
      "number": 33,
      "title": "4. How would you keep IR communication groups active, professional,  and engaging throughout the term?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "34": {
      "number": 34,
      "title": "5. What would you do to ensure your team members are motivated  and active throughout the term?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "35": {
      "number": 35,
      "title": "1. How would you plan IR attraction content in line with the national  iGV timeline and peak exchange periods?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "36": {
      "number": 36,
      "title": "2. How would you maintain strong synergy with IR, VD and the  Marketing back office when gathering, creating and distributing content?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "37": {
      "number": 37,
      "title": "3. What strategies would you implement to keep IR partners engaged  and interested through marketing and showcasing efforts?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "38": {
      "number": 38,
      "title": "4. How would you ensure that project booklets, IR and VD  presentations are accurate, updated, and aligned with current project realities?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "39": {
      "number": 39,
      "title": "5. How would you collect and manage weekly content requirements  from IR teams without delays or misalignment",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "40": {
      "number": 40,
      "title": "6. Upload some of your digital marketing materials (posters, reels,  captions, designs, etc.) to a Google Drive folder and paste the shareable link below. Ensure the link has viewer access. You may include multiple works in one folder and rename the folder with your name",
      "required": true,
      "type": "SHORT_TEXT_LINK",
      "choices": []
    },
    "42": {
      "number": 42,
      "title": "1. What strategies would you implement to reduce overall matching  process time from application to approval?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "43": {
      "number": 43,
      "title": "2. What bottlenecks do you see in the matching team, and how would  you eliminate them?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "44": {
      "number": 44,
      "title": "3. How would you strengthen synergy between Matching, IR, and VD  departments to improve conversion and experience quality?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "45": {
      "number": 45,
      "title": "4. How would you ensure that trackers are consistently updated and  reliable?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "46": {
      "number": 46,
      "title": "5. What measures can you take to ensure that correct expectations are  set for the EP during the interview?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "47": {
      "number": 47,
      "title": "6. How would you keep the LCVP informed with clear and frequent  updates about what's happening inside the department?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "48": {
      "number": 48,
      "title": "1. How would you ensure EPs are contacted quickly after they send an  application to minimize process time?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "49": {
      "number": 49,
      "title": "2. How would you keep your members motivated and active  throughout the term?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "50": {
      "number": 50,
      "title": "3. How would you ensure correct and realistic expectations are set for  EPs during matching interviews?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "51": {
      "number": 51,
      "title": "4. How would you ensure that every EP’s process is tracked  continuously until final approval?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "52": {
      "number": 52,
      "title": "5. How would you keep the LCVP informed with clear and frequent  updates about what's happening inside the department?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "53": {
      "number": 53,
      "title": "6 What bottlenecks in matching have you observed, and how would  you address them as a TL?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "60": {
      "number": 60,
      "title": "1. What are three key bottlenecks you currently observe in the VD  department, and why do you think they exist?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "61": {
      "number": 61,
      "title": "2. What cross-functional synergies should the VD department maintain  to ensure smooth and efficient VD operations?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "62": {
      "number": 62,
      "title": "3. What new systems or implementations would you introduce to  improve VD efficiency and quality?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "63": {
      "number": 63,
      "title": "4. How would you ensure consistent and timely delivery of Exchange  Standards across all EPs?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "64": {
      "number": 64,
      "title": "5. What are three strengths and three weaknesses of yours, and how  would they impact your effectiveness as a VD Manager?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "65": {
      "number": 65,
      "title": "6. How would you motivate and manage members to remain active,  accountable, and engaged in VD processes?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "66": {
      "number": 66,
      "title": "7. How would you maintain and strengthen relationships with  Opportunity Providers (OPs) while managing VD responsibilities?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "67": {
      "number": 67,
      "title": "8. How would you design and shape the EP experience to ensure it is  impactful, memorable, and aligned with AIESEC values?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "68": {
      "number": 68,
      "title": "1. What are three bottlenecks you identify within the VD team or  workflow?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "69": {
      "number": 69,
      "title": "2. What are the synergy points the VD department should have, to  ensure the smooth running of the process?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "70": {
      "number": 70,
      "title": "3. Describe the changes you would like to implement in the VD process  for iGV?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "71": {
      "number": 71,
      "title": "4. How would you ensure the proper delivery of the exchange  standards?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "72": {
      "number": 72,
      "title": "5. How would you keep your team engaged and help shape a  meaningful EP experience?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "75": {
      "number": 75,
      "title": "01. Name 5 potential Countries to partner up in the Summer term 26.27  and mention the reason for suggesting that.",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "76": {
      "number": 76,
      "title": "02. Explain how you would manage IR calls with your teams ensuring  that your members are involved in IR calls with passion and enjoyment?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "77": {
      "number": 77,
      "title": "03. What strategies would you use to maintain a good relationship with  IR partners?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "78": {
      "number": 78,
      "title": "04. Why do you want to take up the Team Leader – IR role, and what  do you think is your main responsibility in this role?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "79": {
      "number": 79,
      "title": "01. Explain how you will handle a member who has no prior  experience in oGV CXP.",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "80": {
      "number": 80,
      "title": "02. What can be done in a situation where the EPs are not responding?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "81": {
      "number": 81,
      "title": "03. What strategies would you use to maintain a good relationship with  EPs?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "82": {
      "number": 82,
      "title": "04. How would you ensure your members complete weekly follow-up  calls and assigned sign-ups on time?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "83": {
      "number": 83,
      "title": "05. On a scale of 1–5, how confident are you in marketing or pitching  opportunities?",
      "required": true,
      "type": "SCALE",
      "choices": []
    },
    "85": {
      "number": 85,
      "title": "01. What's your opinion on the current state of oGV in our entity, and  what kind of marketing suggestions would you propose to drive improvement?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "86": {
      "number": 86,
      "title": "02. How would you ensure effective synergy with the oGV PS teams to  enhance campaign outcomes?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "87": {
      "number": 87,
      "title": "03. What do you see as the biggest challenges or bottlenecks in  promoting oGV?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "88": {
      "number": 88,
      "title": "04. If faced with disengagement among TLs or members, how would  reignite their motivation and align them with campaign goals?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "89": {
      "number": 89,
      "title": "05.Please upload your digital marketing materials (posters, reels,  captions, designs, etc.) to a Google Drive folder and paste the shareable link below . Ensure the link has viewer access. You may include multiple works in one folder and rename the folder with your name",
      "required": true,
      "type": "SHORT_TEXT_LINK",
      "choices": []
    },
    "90": {
      "number": 90,
      "title": "01. What's your opinion on the current context of External Entities  (EEs) and Initiative Groups (IGs) support for oGV exchanges and what suggestions would you give to improve?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "91": {
      "number": 91,
      "title": "02. Propose different means of digital and physical attractions that  could be conducted for oGV promotions",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "92": {
      "number": 92,
      "title": "03. What are the potential external markets that you think could be  approached to promote oGV?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "93": {
      "number": 93,
      "title": "04. How would you ensure a smooth work environment and strong  collaboration with Initiative Groups (IGs)?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "94": {
      "number": 94,
      "title": "05. In an instance where you have a highly demotivated membership,  what are the strategies you would put in place to ensure the members are motivated and understand the oGV processes?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "95": {
      "number": 95,
      "title": "01. Give innovative ways we can approach potential Exchange  Participants other than conducting Physical Campaigns and Flyer sharing.",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "96": {
      "number": 96,
      "title": "02. Why do you think is important to have synergy between B2C and IR  teams?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "97": {
      "number": 97,
      "title": "03.What strategies would you use to convert physical leads into  applicants?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "98": {
      "number": 98,
      "title": "04.How would you increase campus presence and engagement through  physical campaigns?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "99": {
      "number": 99,
      "title": "05. How will you keep your team motivated during intense outreach  periods?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "100": {
      "number": 100,
      "title": "01. What strategies will you use to make sure your marketing content  reaches and engages the right audience for oGV?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "101": {
      "number": 101,
      "title": "02. What type of content do you think works best to promote oGV  experiences and why?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "102": {
      "number": 102,
      "title": "03. What methods would you use to ensure that quality sign-ups are  generated through campaigns? (PS : Quality sign-ups refer to those committed to actually going on an exchange)",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "103": {
      "number": 103,
      "title": "04. In an instance where you have a highly demotivated membership,  what are the strategies you would put in place to ensure the members are motivated and understand the oGV processes?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "104": {
      "number": 104,
      "title": "05.Please upload your digital marketing materials (posters, reels,  captions, designs, etc.) to a Google Drive folder and paste the shareable link below . Ensure the link has viewer access. You may include multiple works in one folder and rename the folder with your name",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "107": {
      "number": 107,
      "title": "What comes to your mind when you think about the Matching  Manager position?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "108": {
      "number": 108,
      "title": "What are the bottlenecks you identify in the current matching  process?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "109": {
      "number": 109,
      "title": "What are your suggestions to overcome the identified bottlenecks?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "110": {
      "number": 110,
      "title": "What would you do if a TL is not following up properly or missing  timelines?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "111": {
      "number": 111,
      "title": "Explain the importance of the synergy between the Matching  department and the IR and B2B departments, and explain what you would do to maintain the synergy.",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "112": {
      "number": 112,
      "title": "Briefly explain the matching process.",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "113": {
      "number": 113,
      "title": "How would you divide the workload among your members?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "114": {
      "number": 114,
      "title": "If you notice your team losing motivation during a peak period, how  would you respond?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "115": {
      "number": 115,
      "title": "If CVs are assigned but follow-ups are slow, what would be your  immediate steps?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "116": {
      "number": 116,
      "title": "Explain the importance of the synergy between the Matching  department with the IR and B2B departments.",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "118": {
      "number": 118,
      "title": "How do you understand the role of an IR Manager within iGT?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "119": {
      "number": 119,
      "title": "How would you manage and guide multiple IR groups to ensure  consistent results?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "120": {
      "number": 120,
      "title": "If IR performance is low, how would you analyze the situation and  improve results?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "121": {
      "number": 121,
      "title": "How important is the synergy between the B2B and Matching  departments?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "122": {
      "number": 122,
      "title": "How would you keep your IR Team Leaders engaged and active?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "123": {
      "number": 123,
      "title": "What do you think is the most important part of being an IR TL?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "124": {
      "number": 124,
      "title": "How do you keep your team motivated?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "125": {
      "number": 125,
      "title": "How do you keep track of partner information and opportunities?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "126": {
      "number": 126,
      "title": "What are your strategies to find new IR partners?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "127": {
      "number": 127,
      "title": "How would you help your team reach out to new partners?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "128": {
      "number": 128,
      "title": "How would you maintain the synergy between the B2B and Matching  departments?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "130": {
      "number": 130,
      "title": "Why do you think you are suitable for the B2B Manager position?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "131": {
      "number": 131,
      "title": "What are 3 strengths and 3 weaknesses you have, and how will they  affect your role?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "132": {
      "number": 132,
      "title": "What would you do to help team leaders meet their weekly and term  goals?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "133": {
      "number": 133,
      "title": "How will you keep the B2B pipeline organized and updated?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "134": {
      "number": 134,
      "title": "What are the strategies you will implement within the team in order  to maintain a healthy relationship with our existing B2B Partners?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "135": {
      "number": 135,
      "title": "How will you work with IR, Matching, and VD to make sure  everything runs smoothly?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "136": {
      "number": 136,
      "title": "Why are you interested in being a B2B Team Leader?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "137": {
      "number": 137,
      "title": "What are 2 strengths and 2 weaknesses you have in partnership  building?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "138": {
      "number": 138,
      "title": "What challenges do you see in the B2B process, and how would you  fix them?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "139": {
      "number": 139,
      "title": "How will you support your team and share knowledge with other  TLs?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "140": {
      "number": 140,
      "title": "How will you help with internal marketing and B2B branding?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "141": {
      "number": 141,
      "title": "Why do you want to be the VD Specialist?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "142": {
      "number": 142,
      "title": "What are 3 strengths and 3 weaknesses you have, and how will they  affect your role?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "143": {
      "number": 143,
      "title": "How will you train and support EP Buddies during all phases of the  exchange?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "144": {
      "number": 144,
      "title": "What would you do to make sure EPs are satisfied and safe during  their experience?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "145": {
      "number": 145,
      "title": "How will you maintain synergy with IR and B2B to meet deliverables  and keep the process smooth?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "148": {
      "number": 148,
      "title": "Why do you want to apply for this possition?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "149": {
      "number": 149,
      "title": "How would you like to improve oGT campaigns?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "150": {
      "number": 150,
      "title": "How would you handle your team leaders inorder to work on a  timeline in making posts",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "151": {
      "number": 151,
      "title": "How would you keep track on each campaign and publish them on  time",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "152": {
      "number": 152,
      "title": "What are the departments that you should have synergy with ?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "153": {
      "number": 153,
      "title": "Give suggestions to remove the bottlenecks you see in the department",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "154": {
      "number": 154,
      "title": "Why do you want to apply for this possition",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "155": {
      "number": 155,
      "title": "What are the things that should be improved in the department",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "156": {
      "number": 156,
      "title": "How would you downscale knowledge to your members",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "157": {
      "number": 157,
      "title": "How would you ensure members make posts according to the  timeline without getting exhausted",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "159": {
      "number": 159,
      "title": "Why do you want to apply for this possiton",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "160": {
      "number": 160,
      "title": "Explain how you would manage IR calls ensuring that your members  are involved in IR calls with passion and enjoyment?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "161": {
      "number": 161,
      "title": "Who are the main IR partners we have",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "162": {
      "number": 162,
      "title": "What are the difficulties you faced in the previous term",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "163": {
      "number": 163,
      "title": "With which departments you should have synergy",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "164": {
      "number": 164,
      "title": "Any suggestions to improve productivity of the IR calls",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "166": {
      "number": 166,
      "title": "Why do you want to apply for this possition",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "167": {
      "number": 167,
      "title": "How would you ensure both Ta and Te CR calls are done properly",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "168": {
      "number": 168,
      "title": "Explain how you would maintain the synergy with IR team  throughout the term.",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "169": {
      "number": 169,
      "title": "Give your suggestions to strengthen trust between EPs and members?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "170": {
      "number": 170,
      "title": "Any suggestions on how to keep constant follow ups with the EPs",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "171": {
      "number": 171,
      "title": "What bottlenecks or challenges you currently observe in the  department, and what solutions or improvements would you suggest to address them?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "172": {
      "number": 172,
      "title": "Why do you want to apply for this possition",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "173": {
      "number": 173,
      "title": "Think of a scenario that most of the EPs who are interested get  rejected after the interview. Suggest some strategies to make our EPs competent during the interview.",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "174": {
      "number": 174,
      "title": "What would you do to maintain a good relationship with EPs.",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "175": {
      "number": 175,
      "title": "If you see low member engagement, what would be your precautions  for it?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "176": {
      "number": 176,
      "title": "What's the importance of synergy between CR and IR",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "177": {
      "number": 177,
      "title": "What are the challenges you faced last term and how to overcome  those?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "178": {
      "number": 178,
      "title": "What interests to apply for Internal PR LT this winter? ❄️",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "179": {
      "number": 179,
      "title": "Tell about you experince, specially related to internal PR, where you  had to deal with lectures in university, or back then at school.",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "180": {
      "number": 180,
      "title": "Internal PR TL has to organize events and campaigns with their  members, so how comfortable are you with Leadership?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "181": {
      "number": 181,
      "title": "If you re selected to this position, what plans do you have to improve  visibility of AIESEC within the university?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "182": {
      "number": 182,
      "title": "Name a few internal relations PR campaigns we could innitiate this winter",
      "required": false,
      "type": "PARAGRAPH",
      "choices": []
    },
    "183": {
      "number": 183,
      "title": "What inspires you to apply for this position this winter? ❄️",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "184": {
      "number": 184,
      "title": "Tell how comfortable are you with External relations work, tell us  your experience where you had to deal with organizations",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "185": {
      "number": 185,
      "title": "Name a few external relations PR campaigns we could innitiate this  winter",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "186": {
      "number": 186,
      "title": "External relations TL needs traveling to remote places to meet  stakeholders sometimes, so if you where ever taken into this position, how comfortable are you with travelling to places close by Kandy?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "187": {
      "number": 187,
      "title": "What interests you to apply for this position this winter? ❄️",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "188": {
      "number": 188,
      "title": "Tell your experince in working with with mass media organizations,  if you don't tell us what makes you a strong character to handle media organizations related to AIESEC?",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "189": {
      "number": 189,
      "title": "Name a mass media organization partnered up with AIESEC in Sri  Lanka, if you don't know, suggest a few mass media organizations that could improve visibility of AIESEC.",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    },
    "190": {
      "number": 190,
      "title": "Mass Media specialist is a one person communication role, how  comfotable are you with finishing your tasks by yourself, and tell us your strenghts in time management.",
      "required": true,
      "type": "PARAGRAPH",
      "choices": []
    }
  },
  "POSITIONS": [
    {
      "id": "igv_matching_manager",
      "department": "iGV",
      "name": "Matching Manager",
      "questionIds": [
        42,
        43,
        44,
        45,
        46,
        47
      ]
    },
    {
      "id": "igv_ir_manager",
      "department": "iGV",
      "name": "IR Manager",
      "questionIds": [
        24,
        25,
        26,
        27,
        28,
        29
      ]
    },
    {
      "id": "igv_vd_team_leader",
      "department": "iGV",
      "name": "VD Team Leader",
      "questionIds": [
        68,
        69,
        70,
        71,
        72
      ]
    },
    {
      "id": "igv_opportunity_expansion_tl",
      "department": "iGV",
      "name": "Opportunity Expansion TL",
      "questionIds": [
        54,
        55,
        56,
        57,
        58
      ]
    },
    {
      "id": "igv_matching_team_leader",
      "department": "iGV",
      "name": "Matching Team Leader",
      "questionIds": [
        48,
        49,
        50,
        51,
        52,
        53
      ]
    },
    {
      "id": "igv_ir_team_leader",
      "department": "iGV",
      "name": "IR Team Leader",
      "questionIds": [
        30,
        31,
        32,
        33,
        34
      ]
    },
    {
      "id": "ogv_b2c_manager",
      "department": "oGV",
      "name": "B2C Manager",
      "questionIds": [
        85,
        86,
        87,
        88,
        89
      ]
    },
    {
      "id": "ogv_b2b_team_leader",
      "department": "oGV",
      "name": "B2B Team Leader",
      "questionIds": [
        90,
        91,
        92,
        93,
        94
      ]
    },
    {
      "id": "ogv_cxp_team_leader",
      "department": "oGV",
      "name": "CXP Team Leader",
      "questionIds": [
        79,
        80,
        81,
        82,
        83
      ]
    },
    {
      "id": "ogv_ir_team_leader",
      "department": "oGV",
      "name": "IR Team Leader",
      "questionIds": [
        75,
        76,
        77,
        78
      ]
    },
    {
      "id": "ogv_physical_outreach_tl",
      "department": "oGV",
      "name": "Physical Outreach Team Leader",
      "questionIds": [
        95,
        96,
        97,
        98,
        99
      ]
    },
    {
      "id": "ogv_digital_marketing_tl",
      "department": "oGV",
      "name": "Digital Marketing Team Leader",
      "questionIds": [
        100,
        101,
        102,
        103,
        104
      ]
    },
    {
      "id": "igt_b2b_manager",
      "department": "iGT",
      "name": "B2B Manager",
      "questionIds": [
        130,
        131,
        132,
        133,
        134,
        135
      ]
    },
    {
      "id": "igt_matching_manager",
      "department": "iGT",
      "name": "Matching Manager",
      "questionIds": [
        107,
        108,
        109,
        110,
        111
      ]
    },
    {
      "id": "igt_ir_manager",
      "department": "iGT",
      "name": "IR Manager",
      "questionIds": [
        118,
        119,
        120,
        121,
        122
      ]
    },
    {
      "id": "igt_vd_specialist",
      "department": "iGT",
      "name": "VD Specialist",
      "questionIds": [
        141,
        142,
        143,
        144,
        145
      ]
    },
    {
      "id": "igt_b2b_team_leader",
      "department": "iGT",
      "name": "B2B Team Leader",
      "questionIds": [
        136,
        137,
        138,
        139,
        140
      ]
    },
    {
      "id": "igt_matching_team_leader",
      "department": "iGT",
      "name": "Matching Team Leader",
      "questionIds": [
        112,
        113,
        114,
        115,
        116
      ]
    },
    {
      "id": "ogt_campaign_manager",
      "department": "oGT",
      "name": "Campaign Manager",
      "questionIds": [
        148,
        149,
        150,
        151,
        152,
        153
      ]
    },
    {
      "id": "ogt_digital_campaign_tl",
      "department": "oGT",
      "name": "Digital Campaign TL",
      "questionIds": [
        154,
        155,
        156,
        157
      ]
    },
    {
      "id": "ogt_cr_tl_ogte",
      "department": "oGT",
      "name": "CR Team Leader (oGTe)",
      "questionIds": [
        172,
        173,
        174,
        175,
        176,
        177
      ]
    },
    {
      "id": "ogt_cr_tl_ogta",
      "department": "oGT",
      "name": "CR Team Leader (oGTa)",
      "questionIds": [
        172,
        173,
        174,
        175,
        176,
        177
      ]
    },
    {
      "id": "prim_internal_ir_tl",
      "department": "PR & IM",
      "name": "Internal IR TL",
      "questionIds": [
        178,
        179,
        180,
        181,
        182
      ]
    },
    {
      "id": "prim_external_ir_tl",
      "department": "PR & IM",
      "name": "External IR TL",
      "questionIds": [
        183,
        184,
        185,
        186
      ]
    },
    {
      "id": "prim_media_presenter",
      "department": "PR & IM",
      "name": "Media Presenter",
      "questionIds": [
        187,
        188,
        189,
        190
      ]
    }
  ]
};
