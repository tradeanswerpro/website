// Generated from the canvas IndustryPage component.
export const INDUSTRIES = {
  "hvac": {
    "name": "HVAC",
    "short": "HVAC",
    "lower": "HVAC",
    "heroCta": "WATCH IT HANDLE A NO-COOL CALL",
    "ticket": "System replacements typically run $6,000–$15,000.",
    "play": {
      "triggers": [
        "Gas or burning smell",
        "No heat below 40°F with an infant, elderly or medically vulnerable occupant",
        "No cooling in extreme heat with a vulnerable occupant",
        "Carbon monoxide alarm sounding"
      ],
      "questions": [
        "Is anyone in the home elderly, an infant, or medically vulnerable?",
        "Do you smell gas or anything burning?",
        "Is the system running at all?",
        "Is a carbon monoxide alarm going off?"
      ],
      "safety": "Gas smell or CO alarm: “Please leave the home now and call 911 or your gas utility from outside.”",
      "route": "Summary texted to the on-call tech → warm transfer. If nobody answers, the owner gets a text alert and the caller is told when to expect a callback."
    },
    "eyebrow": "AI answering service for HVAC contractors",
    "h1": "Your next AC repair customer shouldn’t reach voicemail.",
    "sub": "When it’s 98° or 10° outside, homeowners call the first HVAC company that picks up. Jobline answers every call 24/7, triages no-heat and no-cool emergencies, and books repairs, tune-ups and replacement estimates into your schedule.",
    "hero": {
      "when": "SAT 9:12 PM",
      "initial": "M",
      "caller": "Michael R.",
      "req": "AC blowing warm · 88° inside",
      "quote": "It’s running but the air is warm. Can someone come today?",
      "chips": [
        "AC repair",
        "Same-day request",
        "In service area ✓",
        "No heat-sensitive occupants"
      ],
      "kind": "✓ JOB BOOKED",
      "out": "AC repair · Sun 8–10 AM · on cancellation list"
    },
    "momentsHead": "Peak season is when you can least afford a missed call.",
    "moments": [
      {
        "t": "Heat-wave overflow",
        "d": "Every line lights up on the first 95° day. Jobline picks up the overflow, books what fits, keeps a same-day cancellation list and texts back anyone who still gets a missed call.",
        "tag": "HIGHEST VOLUME",
        "tagC": "#2B66E0"
      },
      {
        "t": "No heat with vulnerable occupants",
        "d": "Infants, elderly or medical needs on a no-heat call? Your protocol flags it and sends it to your on-call tech immediately.",
        "tag": "URGENT",
        "tagC": "#B54708"
      },
      {
        "t": "Replacement estimates",
        "d": "Calls about a 15-year-old system are booked as comfort-advisor visits — your highest-value appointments — not lumped in with repairs.",
        "tag": "HIGHEST VALUE",
        "tagC": "#2B66E0"
      }
    ],
    "roi": [
      15,
      450,
      35
    ],
    "roiNote": "Based on mixed repair tickets, excluding system replacements.",
    "prompts": [
      "My AC stopped working. Can someone come today?",
      "The furnace is clicking but won’t ignite.",
      "How much is a new system for a 2,000 sq ft house?"
    ],
    "demo": [
      "hvac",
      "electrical",
      "plumbing"
    ],
    "caps": [
      {
        "t": "Season-aware scheduling",
        "d": "Separate windows and durations for repairs, maintenance and comfort-advisor visits."
      },
      {
        "t": "Membership capture",
        "d": "Asks whether callers are on your maintenance plan and offers it in your words if not."
      },
      {
        "t": "Gas-smell protocol",
        "d": "Gives your approved safety instruction and escalates to on-call instantly."
      },
      {
        "t": "Equipment details",
        "d": "Captures system age, brand and symptoms so techs arrive with the right parts."
      },
      {
        "t": "Tune-up campaign coverage",
        "d": "Handles the call spike from spring and fall tune-up pushes without extra staff."
      },
      {
        "t": "Financing and warranty questions",
        "d": "Answers from your approved FAQ, then books the follow-up."
      }
    ],
    "integrations": [
      "ServiceTitan",
      "Housecall Pro",
      "Jobber",
      "Google Calendar"
    ],
    "cs": {
      "size": "6 TRUCKS · RESIDENTIAL",
      "ch": "Summer overflow and after-hours calls going to voicemail while two CSRs were swamped.",
      "so": "24/7 answering with same-day booking, a cancellation list and on-call routing for no-cool calls with vulnerable occupants."
    },
    "faqs": [
      {
        "q": "Can it tell an emergency from a routine repair?",
        "a": "Yes. You define the rules — for example, no heat below 40°F, no cooling with an elderly occupant, or any gas smell — and the AI asks the screening questions on every call. Matching calls go to your on-call tech; everything else gets booked."
      },
      {
        "q": "Will it book replacement estimates differently from repairs?",
        "a": "Yes. Set different windows, durations and staff for comfort-advisor visits. The AI captures system age and symptoms so the advisor arrives prepared."
      },
      {
        "q": "Can it sell maintenance memberships?",
        "a": "It can ask whether callers are members, explain your plan using your approved wording, and either book the first tune-up or flag the caller for follow-up."
      },
      {
        "q": "What about diagnostic fees?",
        "a": "The AI quotes the trip or diagnostic fee you set and confirms the caller accepts it before booking — fewer surprise conversations at the door."
      }
    ],
    "cta": "Stop losing peak-season calls to voicemail."
  },
  "plumbing": {
    "name": "Plumbing",
    "short": "PLUMBING",
    "lower": "plumbing",
    "heroCta": "WATCH IT HANDLE A BURST-PIPE CALL",
    "ticket": "A $400 leak repair can become a $4,000 repipe.",
    "play": {
      "triggers": [
        "Active leak or burst pipe",
        "Sewage backing up into the home",
        "No water to the property",
        "Water near outlets or the electrical panel"
      ],
      "questions": [
        "Is water still flowing right now?",
        "Do you know where your main shutoff is?",
        "Is water near outlets or the panel?",
        "Is sewage coming up through any drains?"
      ],
      "safety": "Water near electrical: “Please stay out of that area and don’t touch switches. Shut off the main only if you can reach it safely.”",
      "route": "Summary texted to the on-call plumber → warm transfer → backup → owner, with the after-hours rate confirmed first."
    },
    "eyebrow": "AI receptionist for plumbers",
    "h1": "A burst pipe won’t wait for your callback.",
    "sub": "Burst pipes, backed-up drains and dead water heaters don’t wait for business hours. Jobline answers instantly, gives your approved shutoff guidance, pages your on-call plumber for true emergencies and books everything else.",
    "hero": {
      "when": "TUE 2:07 AM",
      "initial": "S",
      "caller": "Sarah T.",
      "req": "Burst pipe under kitchen sink",
      "quote": "Water is everywhere. I need someone now.",
      "chips": [
        "Emergency",
        "Main shutoff off ✓",
        "In service area ✓",
        "After-hours rate accepted"
      ],
      "kind": "⚠ ESCALATED TO ON-CALL",
      "out": "Warm transfer to on-call plumber · 18s"
    },
    "momentsHead": "Plumbing emergencies go to whoever answers first.",
    "moments": [
      {
        "t": "Drain and sewer backups",
        "d": "Screens for multiple fixtures backing up so main-line jobs get flagged for a camera inspection.",
        "tag": "HIGHEST VOLUME",
        "tagC": "#2B66E0"
      },
      {
        "t": "Active leaks at 2 AM",
        "d": "Shutoff guidance first, then a warm transfer to your on-call plumber with the address already texted.",
        "tag": "URGENT",
        "tagC": "#B54708"
      },
      {
        "t": "Water heater failures",
        "d": "Captures tank size, fuel type and age so you can quote repair or replacement on the first visit.",
        "tag": "HIGHEST VALUE",
        "tagC": "#2B66E0"
      }
    ],
    "roi": [
      14,
      400,
      40
    ],
    "roiNote": "Service-call tickets; water heater replacements raise the average.",
    "prompts": [
      "I have a burst pipe and need emergency service.",
      "My water heater is leaking from the bottom.",
      "Every drain in the house is backing up."
    ],
    "demo": [
      "plumbing",
      "restoration",
      "hvac"
    ],
    "caps": [
      {
        "t": "Emergency triage",
        "d": "Your criteria decide what gets a truck tonight versus first thing tomorrow."
      },
      {
        "t": "Shutoff guidance",
        "d": "Optional, in your approved wording — limits damage before your plumber arrives."
      },
      {
        "t": "Water heater qualification",
        "d": "Tank vs. tankless, fuel, age and symptoms captured on every call."
      },
      {
        "t": "Upsell flags",
        "d": "Recurring clogs and old homes flagged for camera, jetting or repipe estimates."
      },
      {
        "t": "After-hours pricing disclosure",
        "d": "States your emergency rate before dispatch, so the caller agrees up front."
      },
      {
        "t": "Property manager calls",
        "d": "Captures unit, tenant contact, access instructions and PO numbers."
      }
    ],
    "integrations": [
      "ServiceTitan",
      "Housecall Pro",
      "Jobber",
      "Google Calendar"
    ],
    "cs": {
      "size": "3 TRUCKS · OWNER-OPERATOR",
      "ch": "Owner answering emergency calls from job sites; routine calls missed during jobs.",
      "so": "Emergency triage with on-call paging, after-hours rate disclosure and automatic booking for routine work."
    },
    "faqs": [
      {
        "q": "Does it tell callers how to shut off their water?",
        "a": "Only if you want it to. You approve the exact wording, and the AI never improvises plumbing advice beyond your script."
      },
      {
        "q": "How does after-hours pricing work?",
        "a": "The AI states your after-hours or emergency rate before dispatching and records the caller’s agreement."
      },
      {
        "q": "Can it handle landlord and property-manager calls?",
        "a": "Yes. It captures the unit, tenant contact, access instructions and billing details or PO numbers."
      },
      {
        "q": "What if my on-call plumber doesn’t pick up?",
        "a": "Your second contact and the owner get an instant text alert with the details, and the caller is told when to expect a callback."
      }
    ],
    "cta": "Answer every emergency. Book every routine call."
  },
  "electrical": {
    "name": "Electrical",
    "short": "ELECTRICAL",
    "lower": "electrical",
    "heroCta": "WATCH IT HANDLE A BREAKER CALL",
    "ticket": "Panel upgrades and EV chargers run $2,500–$15,000.",
    "play": {
      "triggers": [
        "Burning smell or smoke",
        "Sparking or buzzing outlet or panel",
        "Partial loss of power",
        "Water on or near electrical equipment"
      ],
      "questions": [
        "Do you smell burning or see smoke?",
        "Is anything sparking, buzzing or hot to the touch?",
        "Has part of the home lost power?",
        "Is water near the panel or any outlets?"
      ],
      "safety": "Smoke or fire: “Leave the home and call 911.” Sparking: “If you can do it safely, switch that breaker off and stay clear.”",
      "route": "On-call electrician paged with the hazard summary → warm transfer, with a text alert to the owner if nobody answers. Non-hazard calls are booked as service visits."
    },
    "eyebrow": "AI answering service for electricians",
    "h1": "Panel and EV charger leads shouldn’t go to voicemail.",
    "sub": "Electrical calls range from a dead outlet to a burning smell. Jobline screens every call for safety first, routes hazards to your on-call electrician, and books panel upgrades, EV chargers and service calls as the right appointment type.",
    "hero": {
      "when": "THU 6:48 PM",
      "initial": "D",
      "caller": "Dev P.",
      "req": "Breaker trips when dryer runs",
      "quote": "My breaker keeps tripping. Can someone take a look?",
      "chips": [
        "Service call",
        "Safety screen passed ✓",
        "Home built 1978",
        "Panel upgrade candidate"
      ],
      "kind": "✓ JOB BOOKED",
      "out": "Breaker diagnostic · Fri 1–3 PM"
    },
    "momentsHead": "Safety first. Then the job on your calendar.",
    "moments": [
      {
        "t": "Service calls while you’re in a panel",
        "d": "Dead outlets, flickering lights, tripping breakers — booked while your hands are full.",
        "tag": "HIGHEST VOLUME",
        "tagC": "#2B66E0"
      },
      {
        "t": "Safety hazards",
        "d": "Burning smells, sparking or water near the panel are flagged and escalated by your protocol.",
        "tag": "URGENT",
        "tagC": "#B54708"
      },
      {
        "t": "EV chargers and panel upgrades",
        "d": "High-ticket projects booked as estimates, with panel size and garage details captured.",
        "tag": "HIGHEST VALUE",
        "tagC": "#2B66E0"
      }
    ],
    "roi": [
      10,
      375,
      35
    ],
    "roiNote": "Service-call average; panel and EV projects are significantly higher.",
    "prompts": [
      "My breaker keeps tripping. Can someone take a look?",
      "An outlet sparked and now smells like burning.",
      "I need a quote for a Level 2 EV charger."
    ],
    "demo": [
      "electrical",
      "hvac",
      "garage"
    ],
    "caps": [
      {
        "t": "Safety screening",
        "d": "Asks your hazard questions on every call and escalates anything that matches."
      },
      {
        "t": "Panel and EV qualification",
        "d": "Vehicle, panel amperage, garage location and run distance captured up front."
      },
      {
        "t": "Permit-aware scheduling",
        "d": "Longer windows for permitted work; quick slots for service calls."
      },
      {
        "t": "Generator inquiries",
        "d": "Standby generator leads captured with home size and fuel source."
      },
      {
        "t": "Commercial routing",
        "d": "Commercial and builder calls go to the right estimator or GC contact."
      },
      {
        "t": "Photo requests by SMS",
        "d": "Texts a link so customers can send panel or outlet photos before the visit."
      }
    ],
    "integrations": [
      "ServiceTitan",
      "Housecall Pro",
      "Jobber",
      "Google Calendar"
    ],
    "cs": {
      "size": "4 VANS · RESIDENTIAL + LIGHT COMMERCIAL",
      "ch": "EV-charger and panel inquiries lost while electricians were on jobs.",
      "so": "Safety-first triage, EV and panel qualification, and estimate booking with photo requests by SMS."
    },
    "faqs": [
      {
        "q": "Will the AI give electrical advice?",
        "a": "No. It only gives safety instructions you approve — such as leaving a breaker off — and then books or escalates. It never diagnoses."
      },
      {
        "q": "Can it qualify EV charger installs?",
        "a": "Yes. It asks about the vehicle, panel size, garage location and distance from the panel, and can text a link for panel photos."
      },
      {
        "q": "Can it route commercial calls differently?",
        "a": "Yes. Commercial, builder and residential calls can each go to a different calendar, estimator or transfer number."
      },
      {
        "q": "What counts as an emergency?",
        "a": "You decide. Common rules include a burning smell, sparking, partial power loss or water contact with electrical equipment."
      }
    ],
    "cta": "Book the panel upgrade. Escalate the hazard. Miss nothing."
  },
  "roofing": {
    "name": "Roofing",
    "short": "ROOFING",
    "lower": "roofing",
    "heroCta": "WATCH IT HANDLE A STORM-DAMAGE CALL",
    "ticket": "Full replacements commonly run $12,000–$30,000.",
    "play": {
      "triggers": [
        "Active leak into living space",
        "Storm damage that leaves the roof open",
        "Tree or limb on the roof",
        "Ceiling sagging with water"
      ],
      "questions": [
        "Is water coming inside right now?",
        "Is any ceiling sagging or stained?",
        "Did this happen in the recent storm?",
        "Do you plan to file an insurance claim?"
      ],
      "safety": "Sagging ceiling: “Please keep everyone out of that room and away from the light fixtures.”",
      "route": "Tarp crew paged for active leaks. Everything else is booked into inspection slots by zone, with insurance details added to the file."
    },
    "eyebrow": "Automated lead follow-up for roofing companies",
    "h1": "Book the storm calls while your crews are on the roof.",
    "sub": "Roofing leads are worth thousands, and homeowners call three companies. Jobline answers while your crews are on a roof, books inspections, follows up by SMS and absorbs the call surge after every storm.",
    "hero": {
      "when": "MON 7:15 AM",
      "initial": "A",
      "caller": "Angela W.",
      "req": "Hail damage · insurance claim",
      "quote": "Hail hit us last night. I think we need an inspection for insurance.",
      "chips": [
        "Inspection",
        "Storm lead",
        "Insurance claim: yes",
        "Two-story home"
      ],
      "kind": "✓ INSPECTION BOOKED",
      "out": "Free roof inspection · Sat 10 AM"
    },
    "momentsHead": "High-value leads, short attention spans.",
    "moments": [
      {
        "t": "Post-storm surges",
        "d": "Hundreds of calls in 48 hours — overflow answered by the AI, missed calls texted back, inspections booked by zone.",
        "tag": "HIGHEST VOLUME",
        "tagC": "#2B66E0"
      },
      {
        "t": "Active leaks",
        "d": "Tarping requests routed to your emergency crew per your protocol.",
        "tag": "URGENT",
        "tagC": "#B54708"
      },
      {
        "t": "Replacement shoppers",
        "d": "Quote-shoppers get fast follow-up and portfolio links before competitors call back.",
        "tag": "HIGHEST VALUE",
        "tagC": "#2B66E0"
      }
    ],
    "roi": [
      8,
      1200,
      25
    ],
    "roiNote": "Blended repair and inspection value; full replacements raise it sharply.",
    "prompts": [
      "Hail hit last night — can you inspect for insurance?",
      "Water is dripping from my ceiling.",
      "I need an estimate for a roof replacement."
    ],
    "demo": [
      "roofing",
      "restoration",
      "landscaping"
    ],
    "caps": [
      {
        "t": "Storm-mode booking",
        "d": "Inspection slots by zip code and zone, so estimators don’t zigzag the city."
      },
      {
        "t": "Insurance claim intake",
        "d": "Captures carrier, date of loss and claim status — without giving insurance advice."
      },
      {
        "t": "Estimate follow-up",
        "d": "SMS sequences you approve, so quotes don’t go cold."
      },
      {
        "t": "Emergency tarping",
        "d": "Active leaks routed to your on-call crew."
      },
      {
        "t": "Canvassing call-backs",
        "d": "Door-hanger and yard-sign calls answered and attributed."
      },
      {
        "t": "Financing questions",
        "d": "Answers from your approved FAQ and sends your financing link."
      }
    ],
    "integrations": [
      "JobNimbus",
      "AccuLynx",
      "Jobber",
      "Google Calendar"
    ],
    "cs": {
      "size": "4 CREWS · RESIDENTIAL",
      "ch": "Post-storm call spikes overwhelming a two-person office for days.",
      "so": "Overflow answering, missed-call text-back, zone-based inspection booking and automated estimate follow-up."
    },
    "faqs": [
      {
        "q": "Can it handle a storm surge?",
        "a": "It’s built for surges: the AI takes the overflow, anyone who still gets a missed call is texted back automatically, and inspections are booked into the zone-based slots you set. We size the setup to your storm volume during onboarding."
      },
      {
        "q": "Does it help with insurance claims?",
        "a": "It captures carrier, date of loss and claim status for your team. It doesn’t give insurance advice or promise coverage."
      },
      {
        "q": "Will it follow up with people who called for a quote?",
        "a": "Yes. Approved SMS sequences check in after estimates, share your portfolio and financing link, and hand engaged leads back to your sales team."
      },
      {
        "q": "Can it book inspections by area?",
        "a": "Yes. Assign zip codes or zones to days and estimators, and the AI only offers matching slots."
      }
    ],
    "cta": "Your next roof is ringing while you’re on one."
  },
  "garage": {
    "name": "Garage Doors",
    "short": "GARAGE DOOR",
    "lower": "garage door",
    "heroCta": "WATCH IT HANDLE A BROKEN-SPRING CALL",
    "ticket": "Most repairs land at $250–$1,500 and close same day.",
    "play": {
      "triggers": [
        "Car trapped inside",
        "Door stuck open overnight",
        "Door off its track",
        "Snapped spring"
      ],
      "questions": [
        "Is the door open or closed right now?",
        "Is a vehicle trapped inside?",
        "Did you hear a loud bang?",
        "Is the door crooked or off its track?"
      ],
      "safety": "“Please don’t try to lift the door or pull the cables, and keep kids and pets clear.”",
      "route": "Earliest same-day slot first. A door stuck open after hours goes to the on-call tech."
    },
    "eyebrow": "AI call answering for garage door companies",
    "h1": "When a spring snaps, the first company to answer gets the job.",
    "sub": "A stuck door or snapped spring is urgent — and customers book whoever answers first. Jobline answers on the first ring, gives your safety guidance and fills same-day slots before the caller dials the next company.",
    "hero": {
      "when": "WED 6:31 AM",
      "initial": "T",
      "caller": "Tom B.",
      "req": "Spring snapped · car trapped",
      "quote": "The spring snapped and my car is stuck inside.",
      "chips": [
        "Same-day",
        "Double door",
        "Safety guidance given ✓",
        "Torsion spring"
      ],
      "kind": "✓ JOB BOOKED",
      "out": "Spring replacement · Today 4–6 PM"
    },
    "momentsHead": "Urgent, local and booked in minutes — by someone.",
    "moments": [
      {
        "t": "Car trapped inside",
        "d": "Treated as same-day priority and booked into open capacity.",
        "tag": "HIGHEST VOLUME",
        "tagC": "#2B66E0"
      },
      {
        "t": "Door off track",
        "d": "Your safety instruction to keep clear, then a priority booking.",
        "tag": "URGENT",
        "tagC": "#B54708"
      },
      {
        "t": "New doors and openers",
        "d": "Captured as estimate appointments with size, style and opener preferences.",
        "tag": "HIGHEST VALUE",
        "tagC": "#2B66E0"
      }
    ],
    "roi": [
      12,
      325,
      45
    ],
    "roiNote": "Repair tickets; new door installs are several times higher.",
    "prompts": [
      "The spring snapped and my car is stuck inside.",
      "My door came off the track.",
      "I’d like a quote on a new insulated door."
    ],
    "demo": [
      "garage",
      "electrical",
      "hvac"
    ],
    "caps": [
      {
        "t": "Same-day capacity fill",
        "d": "Fills open slots first, so trucks don’t sit idle while phones ring."
      },
      {
        "t": "Safety guidance",
        "d": "Tells callers not to lift a door with a broken spring — in your words."
      },
      {
        "t": "Parts capture",
        "d": "Door size, spring type and opener brand recorded before dispatch."
      },
      {
        "t": "Opener and door upsells",
        "d": "Older openers flagged for replacement quotes."
      },
      {
        "t": "Commercial dock doors",
        "d": "Commercial calls routed to your commercial team."
      },
      {
        "t": "Post-job review requests",
        "d": "Optional SMS asking happy customers for a review."
      }
    ],
    "integrations": [
      "Housecall Pro",
      "ServiceTitan",
      "Jobber",
      "Google Calendar"
    ],
    "cs": {
      "size": "3 TRUCKS · RESIDENTIAL",
      "ch": "Early-morning and evening emergency calls going to voicemail.",
      "so": "First-ring answering, safety guidance and same-day booking with parts notes for techs."
    },
    "faqs": [
      {
        "q": "Can it book same-day jobs?",
        "a": "Yes. It sees the open capacity you allow and offers the earliest same-day slot first."
      },
      {
        "q": "Does it give safety advice?",
        "a": "Only the guidance you approve — for example, don’t lift a door with a broken spring or stand under a door off its track."
      },
      {
        "q": "Can it quote prices?",
        "a": "It can share your published service-call fee or price ranges you approve. Final pricing stays with your technician."
      },
      {
        "q": "Can it capture what parts are needed?",
        "a": "Yes — single or double door, spring type if known, opener brand and age."
      }
    ],
    "cta": "Be the first company that answers."
  },
  "pest": {
    "name": "Pest Control",
    "short": "PEST CONTROL",
    "lower": "pest control",
    "heroCta": "WATCH IT HANDLE A PEST CALL",
    "ticket": "Recurring plans are worth $500–$3,000 a year per home.",
    "play": {
      "triggers": [
        "Stinging insects at an entry",
        "Termite swarm inside the home",
        "Suspected bed bugs",
        "Household member with a sting allergy"
      ],
      "questions": [
        "What are you seeing, and where?",
        "Is anyone allergic to stings?",
        "Are there children or pets in the home?",
        "Is the activity inside or outside?"
      ],
      "safety": "Stinging insects with an allergy: “Keep everyone inside and away from the nest. If someone is stung and struggles to breathe, call 911.”",
      "route": "Priority same-day slot, then your recurring plan is offered once the visit is booked."
    },
    "eyebrow": "AI receptionist for pest control companies",
    "h1": "Turn one-time pest calls into recurring plans.",
    "sub": "Pest calls are emotional and urgent — and every one is a chance at a recurring plan. Jobline answers instantly, identifies the pest, notes kids and pets, books the inspection and flags callers for your quarterly program.",
    "hero": {
      "when": "MON 7:58 AM",
      "initial": "G",
      "caller": "Grace L.",
      "req": "Mice in pantry & ceiling",
      "quote": "We found mouse droppings in the pantry this morning.",
      "chips": [
        "Rodent",
        "Dog on site",
        "Interested in plan",
        "Single-family"
      ],
      "kind": "✓ INSPECTION BOOKED",
      "out": "Rodent inspection · Tue 9–11 AM"
    },
    "momentsHead": "Every first call is a recurring customer — if you answer.",
    "moments": [
      {
        "t": "Swarm season",
        "d": "Termite and ant swarms spike spring call volume. Every caller still gets an answer.",
        "tag": "HIGHEST VOLUME",
        "tagC": "#2B66E0"
      },
      {
        "t": "Bed bugs and stinging insects",
        "d": "Higher-urgency pests routed and booked per your protocol.",
        "tag": "URGENT",
        "tagC": "#B54708"
      },
      {
        "t": "One-time to recurring",
        "d": "Every booked caller hears your service plan, in your words.",
        "tag": "HIGHEST VALUE",
        "tagC": "#2B66E0"
      }
    ],
    "roi": [
      12,
      250,
      40
    ],
    "roiNote": "First-service value only; recurring plans add lifetime value on top.",
    "prompts": [
      "We found mouse droppings in the pantry.",
      "There’s a termite swarm in our living room.",
      "There’s a wasp nest by our front door."
    ],
    "demo": [
      "pest",
      "landscaping",
      "hvac"
    ],
    "caps": [
      {
        "t": "Pest identification",
        "d": "Asks the right questions to tell carpenter ants from termites."
      },
      {
        "t": "Kids, pets and allergies",
        "d": "Captured so technicians plan the treatment."
      },
      {
        "t": "Recurring plan offers",
        "d": "Your plan, your wording, offered on every new-customer call."
      },
      {
        "t": "Termite inspections",
        "d": "Booked with the right window and real-estate deadlines noted."
      },
      {
        "t": "Commercial accounts",
        "d": "Restaurants and property managers routed to your commercial team."
      },
      {
        "t": "Re-service requests",
        "d": "Existing customers rebooked without tying up the office."
      }
    ],
    "integrations": [
      "FieldRoutes",
      "PestPac",
      "Jobber",
      "Google Calendar"
    ],
    "cs": {
      "size": "5 ROUTES · RESIDENTIAL",
      "ch": "Spring call spikes and one-time callers never offered a plan.",
      "so": "Instant answering with pest ID, plan offers on every call and re-service handling for existing customers."
    },
    "faqs": [
      {
        "q": "Can it offer our recurring plans?",
        "a": "Yes, using the plan names, prices and wording you approve. Interested callers are booked or flagged for your sales team."
      },
      {
        "q": "Can it handle re-service requests?",
        "a": "Yes. Existing customers can request a re-service, and the AI books it under your guarantee rules."
      },
      {
        "q": "Does it ask about pets and children?",
        "a": "Yes, on every call — so technicians can plan treatment and the customer feels taken care of."
      },
      {
        "q": "Can it work with FieldRoutes or PestPac?",
        "a": "Bookings land in Jobline’s built-in calendar and CRM. We can connect FieldRoutes or PestPac through Zapier or webhooks where the platform allows, and we confirm exactly what syncs before you sign."
      }
    ],
    "cta": "Turn this season’s calls into next year’s routes."
  },
  "landscaping": {
    "name": "Landscaping",
    "short": "LANDSCAPING",
    "lower": "landscaping",
    "heroCta": "WATCH IT HANDLE A QUOTE CALL",
    "ticket": "Weekly maintenance runs about $200 a month; design-build projects can reach $20,000.",
    "play": {
      "triggers": [
        "Broken irrigation line flooding",
        "Fallen tree or limb on the property",
        "Storm debris blocking a driveway"
      ],
      "questions": [
        "Is water still running?",
        "Is anything blocking a driveway or entry?",
        "Is a limb touching a power line?"
      ],
      "safety": "Limb on a power line: “Please stay well away and call your utility right away.”",
      "route": "Crew lead texted with photos requested from the customer, then the next priority slot is booked."
    },
    "eyebrow": "AI answering service for landscapers",
    "h1": "Win the spring quotes while your crews are mowing.",
    "sub": "In spring the phone rings all day while you’re running crews. Jobline answers every quote request, qualifies property size and services, books estimate walks and follows up so seasonal leads become year-round contracts.",
    "hero": {
      "when": "THU 12:40 PM",
      "initial": "R",
      "caller": "Rob K.",
      "req": "Weekly mowing + spring cleanup",
      "quote": "Can I get a quote for weekly mowing and spring cleanup?",
      "chips": [
        "Maintenance",
        "⅓ acre",
        "April start",
        "Recurring"
      ],
      "kind": "✓ ESTIMATE BOOKED",
      "out": "Property walk · Fri 11 AM"
    },
    "momentsHead": "Spring rush leads don’t wait for you to get off the mower.",
    "moments": [
      {
        "t": "Spring rush",
        "d": "Quote calls answered all day while crews are out, booked by route.",
        "tag": "HIGHEST VOLUME",
        "tagC": "#2B66E0"
      },
      {
        "t": "Irrigation and storm cleanup",
        "d": "Broken heads and fallen limbs routed per your priorities.",
        "tag": "URGENT",
        "tagC": "#B54708"
      },
      {
        "t": "Design/build projects",
        "d": "Hardscape and install leads captured with budget and timeline.",
        "tag": "HIGHEST VALUE",
        "tagC": "#2B66E0"
      }
    ],
    "roi": [
      10,
      300,
      30
    ],
    "roiNote": "First-month value; annual maintenance contracts are worth far more.",
    "prompts": [
      "Can I get a quote for weekly mowing and spring cleanup?",
      "Our sprinkler line is broken.",
      "We want a quote on a paver patio."
    ],
    "demo": [
      "landscaping",
      "pest",
      "roofing"
    ],
    "caps": [
      {
        "t": "Property qualification",
        "d": "Lot size, services and gate or pet details captured before the walk."
      },
      {
        "t": "Route-aware booking",
        "d": "Estimate walks grouped by area so you’re not crossing town."
      },
      {
        "t": "Recurring contract capture",
        "d": "Maintenance callers flagged for weekly or bi-weekly programs."
      },
      {
        "t": "Irrigation and snow",
        "d": "Seasonal service requests routed to the right crew lead."
      },
      {
        "t": "Design/build qualification",
        "d": "Budget range and timeline captured for bigger projects."
      },
      {
        "t": "Seasonal follow-up",
        "d": "Approved SMS check-ins for fall cleanup and next spring."
      }
    ],
    "integrations": [
      "Jobber",
      "Aspire",
      "LMN",
      "Google Calendar"
    ],
    "cs": {
      "size": "5 CREWS · RESIDENTIAL MAINTENANCE",
      "ch": "Owner too busy in-season to return quote calls quickly.",
      "so": "Every quote request answered and booked as a route-grouped property walk, with recurring contracts flagged."
    },
    "faqs": [
      {
        "q": "Can it quote prices?",
        "a": "It can share starting prices or ranges you approve. Most landscapers prefer it to book a property walk for a firm quote."
      },
      {
        "q": "Can it book estimates by area?",
        "a": "Yes. Assign neighborhoods or zip codes to days so walks fit your routes."
      },
      {
        "q": "What about existing customers?",
        "a": "It can take skip requests, add-on services and billing questions and pass them to your office."
      },
      {
        "q": "Does it work for snow removal?",
        "a": "Yes. Seasonal call flows can switch on when you need them."
      }
    ],
    "cta": "Fill the calendar without leaving the job."
  },
  "restoration": {
    "name": "Restoration",
    "short": "RESTORATION",
    "lower": "restoration",
    "heroCta": "WATCH IT HANDLE A WATER-DAMAGE CALL",
    "ticket": "Mitigation and rebuild projects run $5,000–$50,000, often insurance-funded.",
    "play": {
      "triggers": [
        "Any active water loss",
        "Sewage or contaminated water",
        "Fire or smoke damage",
        "Mold after a leak"
      ],
      "questions": [
        "Is water still coming in, and from where?",
        "Is it clean water, gray water or sewage?",
        "How large is the area, and how deep is the water?",
        "Is power to that area off?"
      ],
      "safety": "“Please stay out of standing water if outlets or appliances may be under water.”",
      "route": "Crew lead paged by call and text → text alerts to your backup contacts until someone confirms → caller told when to expect a callback."
    },
    "eyebrow": "24/7 answering for restoration companies",
    "h1": "At 3 AM, the first company to answer gets the loss.",
    "sub": "Water, fire and mold losses happen at 3 AM, and the first company to answer usually gets the job. Jobline answers instantly, captures loss and insurance details, and pages your on-call crew lead within minutes.",
    "hero": {
      "when": "SUN 3:22 AM",
      "initial": "N",
      "caller": "The Nguyen family",
      "req": "Basement flood · sump failure",
      "quote": "Our basement flooded overnight. Do you work with insurance?",
      "chips": [
        "Active water loss",
        "Clean water",
        "Insurance: yes",
        "Power off ✓"
      ],
      "kind": "⚠ ON-CALL PAGED",
      "out": "Crew lead callback confirmed · 6 min"
    },
    "momentsHead": "In restoration, speed to answer is speed to the job.",
    "moments": [
      {
        "t": "Insurance and adjuster calls",
        "d": "Captured with carrier, claim number and adjuster contact for the job file.",
        "tag": "EVERY JOB",
        "tagC": "#2B66E0"
      },
      {
        "t": "Overnight water losses",
        "d": "Paged to your on-call crew lead with source, category and depth recorded.",
        "tag": "URGENT",
        "tagC": "#B54708"
      },
      {
        "t": "Fire and mold assessments",
        "d": "Booked as assessments, with photos requested by SMS before arrival.",
        "tag": "HIGHEST VALUE",
        "tagC": "#2B66E0"
      }
    ],
    "roi": [
      5,
      3500,
      30
    ],
    "roiNote": "Mitigation-job average; reconstruction work raises it.",
    "prompts": [
      "Our basement flooded overnight. Do you work with insurance?",
      "We had a kitchen fire and there’s smoke everywhere.",
      "I think there’s mold behind the drywall."
    ],
    "demo": [
      "restoration",
      "plumbing",
      "roofing"
    ],
    "caps": [
      {
        "t": "Loss intake",
        "d": "Source, category, affected area and standing-water depth captured on every call."
      },
      {
        "t": "Insurance capture",
        "d": "Carrier, claim number and adjuster contact added to the job file."
      },
      {
        "t": "On-call paging chain",
        "d": "Pages your crew lead, then backups, until someone confirms."
      },
      {
        "t": "Photo upload link",
        "d": "Homeowners send photos before you arrive so the right equipment rolls."
      },
      {
        "t": "Property managers",
        "d": "Multi-unit and commercial losses routed to your commercial lead."
      },
      {
        "t": "Referral partner lines",
        "d": "Plumber, agent and adjuster referrals tracked by source."
      }
    ],
    "integrations": [
      "Encircle",
      "Xcelerate",
      "Jobber",
      "Google Calendar"
    ],
    "cs": {
      "size": "2 CREWS · WATER MITIGATION",
      "ch": "Overnight losses reaching voicemail and going to the next company on the list.",
      "so": "Instant loss intake, insurance capture and on-call paging with confirmed callbacks."
    },
    "faqs": [
      {
        "q": "How fast does the on-call crew get notified?",
        "a": "Immediately. The AI pages your crew lead by call and text, then works down your backup list until someone confirms."
      },
      {
        "q": "Does it capture insurance details?",
        "a": "Yes — carrier, claim number if one exists, and adjuster contact. It doesn’t give coverage advice."
      },
      {
        "q": "Can it handle referral partners?",
        "a": "Yes. Calls from plumbers, agents and adjusters can be tagged by source so you can see who sends work."
      },
      {
        "q": "What safety guidance does it give?",
        "a": "Only what you approve — for example, staying out of standing water when electrical equipment may be affected."
      }
    ],
    "cta": "Be the first call they reach — at any hour."
  }
} as const;
