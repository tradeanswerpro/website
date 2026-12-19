// Generated from the canvas DemoSim component.
export const SCENARIOS = {
  "hvac": {
    "label": "HVAC",
    "caller": "Michael R.",
    "prompt": "My AC stopped working. Can someone come today?",
    "lines": [
      [
        "ai",
        "Thanks for calling Lone Star Comfort. How can I help?",
        1
      ],
      [
        "c",
        "My AC stopped working. Can someone come today?",
        2
      ],
      [
        "ai",
        "I can help with that. Is it running but blowing warm air, or not turning on at all?",
        2
      ],
      [
        "c",
        "It runs, but the air is warm. It is 88 inside.",
        2
      ],
      [
        "ai",
        "Got it. What is the service address?",
        3
      ],
      [
        "c",
        "4417 Ridgeview Drive, 78745.",
        3
      ],
      [
        "ai",
        "You are in our service area. Is anyone in the home elderly, an infant, or vulnerable to heat?",
        4
      ],
      [
        "c",
        "No, just me and my wife.",
        4
      ],
      [
        "ai",
        "Today is full. I can get a technician there tomorrow 8–10 AM and add you to the same-day cancellation list.",
        5
      ],
      [
        "c",
        "Book it and put me on the list.",
        5
      ],
      [
        "ai",
        "Done — Wednesday 8–10 AM, and you are on the cancellation list. I have texted you a confirmation.",
        6
      ]
    ],
    "wb": [
      [
        "Customer",
        "Michael R. · new"
      ],
      [
        "Address",
        "4417 Ridgeview Dr, 78745"
      ],
      [
        "Job type",
        "AC repair · no cool"
      ],
      [
        "Window",
        "Wed 8–10 AM"
      ],
      [
        "Tags",
        "Cancellation list"
      ],
      [
        "Recording",
        "Attached"
      ]
    ],
    "out": [
      "booked",
      "AC repair · Wed 8–10 AM",
      [
        "Diagnostic fee quoted from your price book",
        "Added to same-day cancellation list",
        "Job, address and notes sent to dispatch"
      ]
    ]
  },
  "plumbing": {
    "label": "PLUMBING · EMERGENCY",
    "caller": "Sarah T.",
    "prompt": "I have a burst pipe and need emergency service.",
    "lines": [
      [
        "ai",
        "Thanks for calling Riverside Plumbing. How can I help?",
        1
      ],
      [
        "c",
        "I have a burst pipe and need emergency service.",
        2
      ],
      [
        "ai",
        "I am sorry. Do you know where your main water shutoff is? Turning it off now limits the damage.",
        2
      ],
      [
        "c",
        "It is in the garage… okay, it is off.",
        2
      ],
      [
        "ai",
        "Good. What is the address, and is water near any outlets or the electrical panel?",
        3
      ],
      [
        "c",
        "1208 Elm Street. No, it is under the kitchen sink.",
        3
      ],
      [
        "ai",
        "This meets your plumber’s emergency criteria. I am connecting you to the on-call plumber now.",
        4
      ],
      [
        "sys",
        "Transferring to on-call: Marcus (Tech #4) · connected in 18s · summary texted",
        7
      ]
    ],
    "wb": [
      [
        "Customer",
        "Sarah T. · new"
      ],
      [
        "Address",
        "1208 Elm St"
      ],
      [
        "Job type",
        "Emergency · burst pipe"
      ],
      [
        "Priority",
        "Urgent · on-call"
      ],
      [
        "Notes",
        "Main off · rate accepted"
      ],
      [
        "Recording",
        "Attached"
      ]
    ],
    "out": [
      "escalated",
      "Emergency · live transfer to on-call plumber",
      [
        "Caller guided to shut off water per business protocol",
        "Call summary texted to the on-call tech before pickup",
        "Logged as urgent lead · recording saved"
      ]
    ]
  },
  "electrical": {
    "label": "ELECTRICAL",
    "caller": "Dev P.",
    "prompt": "My breaker keeps tripping. Can someone take a look?",
    "lines": [
      [
        "ai",
        "Thanks for calling Brightline Electric. How can I help?",
        1
      ],
      [
        "c",
        "My breaker keeps tripping. Can someone take a look?",
        2
      ],
      [
        "ai",
        "I can set that up. Any burning smell, scorch marks, buzzing, or warm outlets?",
        2
      ],
      [
        "c",
        "No. It trips when the dryer and microwave run together.",
        2
      ],
      [
        "ai",
        "Thanks. What is the address, and roughly how old is the home?",
        3
      ],
      [
        "c",
        "92 Cedar Lane. Built in 1978.",
        3
      ],
      [
        "ai",
        "This sounds like an overloaded circuit, not an emergency. If you ever smell burning, leave it off and call back — we treat that as urgent.",
        4
      ],
      [
        "ai",
        "I have Thursday 1–3 PM or Friday 9–11 AM for a diagnostic visit.",
        5
      ],
      [
        "c",
        "Thursday works.",
        5
      ],
      [
        "ai",
        "Booked for Thursday 1–3 PM. The electrician will also check whether a panel upgrade makes sense.",
        6
      ]
    ],
    "wb": [
      [
        "Customer",
        "Dev P. · new"
      ],
      [
        "Address",
        "92 Cedar Ln"
      ],
      [
        "Job type",
        "Breaker diagnostic"
      ],
      [
        "Window",
        "Thu 1–3 PM"
      ],
      [
        "Tags",
        "1978 home · panel?"
      ],
      [
        "Recording",
        "Attached"
      ]
    ],
    "out": [
      "booked",
      "Breaker diagnostic · Thu 1–3 PM",
      [
        "Safety screening logged with the job",
        "Flagged: 1978 home, possible panel upgrade",
        "SMS confirmation + reminder scheduled"
      ]
    ]
  },
  "roofing": {
    "label": "ROOFING",
    "caller": "Angela W.",
    "prompt": "I need an estimate for a roof replacement.",
    "lines": [
      [
        "ai",
        "Thanks for calling Summit Roofing. How can I help?",
        1
      ],
      [
        "c",
        "I need an estimate for a roof replacement.",
        2
      ],
      [
        "ai",
        "Happy to help. Is this storm damage, an active leak, or a planned replacement?",
        2
      ],
      [
        "c",
        "Planned. The roof is about 22 years old.",
        2
      ],
      [
        "ai",
        "Is it a single-family home, and what is the address?",
        3
      ],
      [
        "c",
        "Yes, two stories. 310 Oak Hollow.",
        3
      ],
      [
        "ai",
        "When are you hoping to have it done, and are you collecting other quotes?",
        4
      ],
      [
        "c",
        "This spring. Getting two or three quotes.",
        4
      ],
      [
        "ai",
        "Our estimator has Saturday 10 AM or Monday 4 PM for a free inspection.",
        5
      ],
      [
        "c",
        "Saturday.",
        5
      ],
      [
        "ai",
        "You are set for Saturday at 10 AM. I have texted you our project photos and what the estimator will check.",
        6
      ]
    ],
    "wb": [
      [
        "Customer",
        "Angela W. · new"
      ],
      [
        "Address",
        "310 Oak Hollow"
      ],
      [
        "Job type",
        "Replacement estimate"
      ],
      [
        "Window",
        "Sat 10 AM"
      ],
      [
        "Tags",
        "Spring · 2–3 quotes"
      ],
      [
        "Recording",
        "Attached"
      ]
    ],
    "out": [
      "booked",
      "Replacement estimate · Sat 10 AM",
      [
        "Tagged: planned replacement, spring timeline, 2–3 quotes",
        "Portfolio + financing link sent by SMS",
        "Estimator notified with roof age and home size"
      ]
    ]
  },
  "garage": {
    "label": "GARAGE DOORS",
    "caller": "Tom B.",
    "prompt": "The spring snapped and my car is stuck inside.",
    "lines": [
      [
        "ai",
        "Thanks for calling Precision Garage Doors. How can I help?",
        1
      ],
      [
        "c",
        "The spring snapped and my car is stuck inside.",
        2
      ],
      [
        "ai",
        "Please do not lift the door by hand — the spring was holding most of its weight. Is the door down right now?",
        2
      ],
      [
        "c",
        "Yes. I need my car by tomorrow morning.",
        2
      ],
      [
        "ai",
        "Understood. What is the address?",
        3
      ],
      [
        "c",
        "55 Birch Court.",
        3
      ],
      [
        "ai",
        "We cover your area. Single or double door?",
        4
      ],
      [
        "c",
        "Double.",
        4
      ],
      [
        "ai",
        "I can have a technician there today between 4 and 6 PM.",
        5
      ],
      [
        "c",
        "Perfect.",
        5
      ],
      [
        "ai",
        "Booked for today, 4–6 PM. The tech will bring double-door springs. Confirmation sent.",
        6
      ]
    ],
    "wb": [
      [
        "Customer",
        "Tom B. · new"
      ],
      [
        "Address",
        "55 Birch Ct"
      ],
      [
        "Job type",
        "Spring replacement"
      ],
      [
        "Window",
        "Today 4–6 PM"
      ],
      [
        "Parts",
        "Double-door torsion"
      ],
      [
        "Recording",
        "Attached"
      ]
    ],
    "out": [
      "booked",
      "Spring replacement · Today 4–6 PM",
      [
        "Same-day slot filled from open capacity",
        "Parts note: double-door torsion springs",
        "Caller given safety guidance per your script"
      ]
    ]
  },
  "pest": {
    "label": "PEST CONTROL",
    "caller": "Grace L.",
    "prompt": "We found mouse droppings in the pantry this morning.",
    "lines": [
      [
        "ai",
        "Thanks for calling Shield Pest Solutions. How can I help?",
        1
      ],
      [
        "c",
        "We found mouse droppings in the pantry this morning.",
        2
      ],
      [
        "ai",
        "Sorry to hear that. Have you heard scratching in the walls, ceiling or attic?",
        2
      ],
      [
        "c",
        "Yes, at night in the ceiling.",
        2
      ],
      [
        "ai",
        "What is the address, and is it a house or apartment?",
        3
      ],
      [
        "c",
        "House. 18 Maple Run.",
        3
      ],
      [
        "ai",
        "Any pets or children at home? The technician plans treatment around them.",
        4
      ],
      [
        "c",
        "One dog.",
        4
      ],
      [
        "ai",
        "I can book an inspection Tuesday 9–11 AM. The tech can also explain our quarterly prevention plan.",
        5
      ],
      [
        "c",
        "Sounds good.",
        5
      ],
      [
        "ai",
        "You are booked for Tuesday 9–11 AM. I have noted the dog for the technician.",
        6
      ]
    ],
    "wb": [
      [
        "Customer",
        "Grace L. · new"
      ],
      [
        "Address",
        "18 Maple Run"
      ],
      [
        "Job type",
        "Rodent inspection"
      ],
      [
        "Window",
        "Tue 9–11 AM"
      ],
      [
        "Tags",
        "Dog · plan interest"
      ],
      [
        "Recording",
        "Attached"
      ]
    ],
    "out": [
      "booked",
      "Rodent inspection · Tue 9–11 AM",
      [
        "Pet on site noted for treatment plan",
        "Upsell flag: interested in quarterly plan",
        "Reminder SMS scheduled the day before"
      ]
    ]
  },
  "landscaping": {
    "label": "LANDSCAPING",
    "caller": "Rob K.",
    "prompt": "Can I get a quote for weekly mowing and spring cleanup?",
    "lines": [
      [
        "ai",
        "Thanks for calling Greenway Landscapes. How can I help?",
        1
      ],
      [
        "c",
        "Can I get a quote for weekly mowing and spring cleanup?",
        2
      ],
      [
        "ai",
        "Absolutely. Roughly how big is the property?",
        2
      ],
      [
        "c",
        "About a third of an acre.",
        2
      ],
      [
        "ai",
        "And the address?",
        3
      ],
      [
        "c",
        "741 Willow Bend.",
        3
      ],
      [
        "ai",
        "We service your area. Are you looking for ongoing maintenance starting this season?",
        4
      ],
      [
        "c",
        "Yes, starting in April.",
        4
      ],
      [
        "ai",
        "Our estimator can walk the property Wednesday at 3 PM or Friday at 11 AM.",
        5
      ],
      [
        "c",
        "Friday.",
        5
      ],
      [
        "ai",
        "Booked for Friday at 11 AM. You will get a written quote for mowing and cleanup after the visit.",
        6
      ]
    ],
    "wb": [
      [
        "Customer",
        "Rob K. · new"
      ],
      [
        "Address",
        "741 Willow Bend"
      ],
      [
        "Job type",
        "Maintenance quote walk"
      ],
      [
        "Window",
        "Fri 11 AM"
      ],
      [
        "Tags",
        "⅓ acre · recurring"
      ],
      [
        "Recording",
        "Attached"
      ]
    ],
    "out": [
      "booked",
      "Maintenance quote walk · Fri 11 AM",
      [
        "Tagged: recurring contract, ⅓ acre, April start",
        "Added to estimator route for Friday",
        "Quote follow-up SMS scheduled"
      ]
    ]
  },
  "restoration": {
    "label": "RESTORATION · EMERGENCY",
    "caller": "The Nguyen family",
    "prompt": "Our basement flooded overnight. Do you work with insurance?",
    "lines": [
      [
        "ai",
        "Thanks for calling Rapid Response Restoration. How can I help?",
        1
      ],
      [
        "c",
        "Our basement flooded overnight. Do you work with insurance?",
        2
      ],
      [
        "ai",
        "Yes, we work with most insurance carriers. Is water still coming in, and is it clean water or sewage?",
        2
      ],
      [
        "c",
        "It stopped. The sump pump failed. Maybe three inches deep.",
        2
      ],
      [
        "ai",
        "What is the address?",
        3
      ],
      [
        "c",
        "2201 River Road.",
        3
      ],
      [
        "ai",
        "Please stay out of standing water if outlets or appliances are submerged. Is power to the basement off?",
        4
      ],
      [
        "c",
        "We flipped the breaker.",
        4
      ],
      [
        "ai",
        "This is an active water loss. I am paging our on-call crew lead now — expect a call back within 15 minutes.",
        4
      ],
      [
        "sys",
        "Paged on-call crew lead · callback confirmed in 6 min · insurance details captured",
        7
      ]
    ],
    "wb": [
      [
        "Customer",
        "Nguyen family · new"
      ],
      [
        "Address",
        "2201 River Rd"
      ],
      [
        "Job type",
        "Water mitigation"
      ],
      [
        "Priority",
        "Active loss · paged"
      ],
      [
        "Insurance",
        "Carrier captured"
      ],
      [
        "Recording",
        "Attached"
      ]
    ],
    "out": [
      "escalated",
      "Active water loss · on-call crew dispatched",
      [
        "Category of water and depth recorded",
        "Insurance carrier captured for the claim file",
        "Photo-upload link texted to homeowner"
      ]
    ]
  }
} as const;
