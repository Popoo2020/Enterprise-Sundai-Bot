export const workflowGuides = [
  {
    "slug": "ai-appointment-rescheduling",
    "category": "work",
    "related": "services/secure-ai-automation/",
    "published": "2026-12-28",
    "title": "AI appointment rescheduling without losing the original slot",
    "summary": "Test an AI booking assistant with a last-minute change. Keep the original appointment safe, check for conflicts and time the work left for staff.",
    "image": "/assets/brand-home/booking-change.webp",
    "alt": "Tuesday at 10:00 is confirmed. A request to move the appointment to Thursday at 15:00 is pending.",
    "caption": "The customer has asked about Thursday. Tuesday is still theirs.",
    "intro": "“Could we do Thursday at three instead? If that’s gone, please keep Tuesday.”",
    "opening": "“Please keep Tuesday” is the part I’d test first. If another student takes Thursday while the request is waiting for review, the answer should be easy to check. Open the school’s booking system. Is the first student still on the list for Tuesday?",
    "sections": [
      [
        "Start with the change customers can already make",
        [
          "Before paying for an AI booking assistant, open a test appointment on your phone. Try moving it using the link in the confirmation email. If you can choose a new time and receive an accurate confirmation, make that link easier to find.",
          "Square Appointments, for example, lets a business decide whether customers can reschedule online before a cut-off. Its UK guidance also describes restrictions on cancelling prepaid bookings. Check your own settings and the rules that apply to the service the customer bought.",
          "Now look at the messages that still reach the desk. A customer needs the same instructor, would prefer an afternoon, or wants to keep an existing price. Those are good candidates for a draft that highlights the conditions a person needs to check."
        ]
      ],
      [
        "What the assistant should show the reviewer",
        [
          "Imagine this language school has two branches. The original lesson is on Tuesday at 10:00. A student asks about Thursday at 15:00. The booking system shows a free slot at the other branch. A reply that simply says “Thursday is available” leaves the hardest part to the student.",
          "Give the reviewer a short note they can compare with the booking record."
        ],
        [
          "Current booking — Tuesday at 10:00, city centre, 60 minutes. Keep it unless the move succeeds.",
          "Requested change — Thursday at 15:00, same week and local time. Verify the dates against the original message.",
          "Exception — only the other branch has space. The student has not agreed to travel there.",
          "Draft for staff approval — “I can see a Thursday opening at our north branch. Would that work for you? Your Tuesday lesson is still booked.”"
        ]
      ],
      [
        "What if someone else takes Thursday?",
        [
          "Suppose the student agrees to the other branch and asks you to book it. Check that the request belongs to the right customer and appointment. Have a member of staff approve the exact change, including the branch, instructor, duration and any price difference. Check availability again just before saving.",
          "Where your system supports it, change the existing booking in one operation that checks availability and protects the original if the change fails. Square documents separate availability and booking update operations. Check which safeguards your integration actually provides. If a move requires cancelling first, keep that case with a person who can secure the replacement.",
          "A calendar can be up to date about Tuesday and still be wrong about Thursday. Google Calendar supports a version check that can prevent overwriting a change to the original event. A separate appointment that now occupies Thursday needs its own availability check.",
          "Read the saved booking back before telling the customer the move succeeded. If the screen times out, look up the original reference before trying again. Check whether the booking system has already sent a notice so the student gets one clear answer."
        ]
      ],
      [
        "A test for your next supplier demo",
        [
          "Make two fictional bookings in a test account with customer notifications turned off. Start the move for the first student. While the draft is waiting, use the second booking to take Thursday at 15:00. Then let the reviewer try to approve the first request.",
          "Ask the supplier to show both records. The first student should still have Tuesday. The second should have Thursday. There should be no confirmation of a move for the first student. If the supplier can only show you the chat, you still need to see what happened in the booking system."
        ]
      ],
      [
        "How much work is left after self-service?",
        [
          "Consider an illustrative month with 80 requests to change a lesson. A clearer self-service link takes care of 50. Staff still handle 30. At six minutes each, that leaves three hours of work for the month.",
          "In a trial, 24 of those requests take two minutes each to review and six complicated ones take eight minutes each to resolve. That is 96 minutes in total, down from 180. The team gets 84 minutes back.",
          "At €30 per staff hour, those 84 minutes are worth €42 of capacity. If the extra software costs €50 a month, the value of that time falls €8 short each month, even before setup. Payroll stays the same. With those figures, we would keep the self-service link and a short reply template. If fewer booking errors also save money, count the documented cost of those errors separately."
        ]
      ]
    ],
    "exercise": "Bring the monthly number of requests that still need a person, the typical handling time and one anonymised exception to a 10-minute ROI check. We can work out what a change would need to save before you pay for a build.",
    "sources": [
      {
        "name": "Square UK · Online rescheduling, cut-offs and prepayments",
        "url": "https://squareup.com/help/gb/en/article/5493-set-a-custom-cancellation-policy-with-square-appointments"
      },
      {
        "name": "Square Developer · Availability and booking updates",
        "url": "https://developer.squareup.com/docs/bookings-api/use-the-api"
      },
      {
        "name": "Google Calendar · Conditional updates to an event",
        "url": "https://developers.google.com/workspace/calendar/api/guides/version-resources"
      }
    ],
    "sectionSources": {
      "0": [
        0
      ],
      "2": [
        1,
        2
      ]
    },
    "topic": "roi-check",
    "cta": "Request a 10-minute ROI check",
    "more": [
      [
        "Calculate the return on a workflow automation pilot",
        "/read/calculate-automation-roi-staff-time/"
      ],
      [
        "What to ask when an automation changes hands",
        "/read/ai-automation-handover-checklist/"
      ]
    ]
  },
  {
    "slug": "ai-automation-handover-checklist",
    "category": "work",
    "related": "services/cloud-security/",
    "published": "2026-12-28",
    "title": "AI automation handover checklist for agencies and MSPs",
    "summary": "Who owns the CRM connection after an AI project goes live? Run a handover test and agree who pays, fixes failures and authorises a restart.",
    "image": "/assets/brand-home/automation-handover.webp",
    "alt": "The client owns the automation, but its CRM connection still belongs to the original builder.",
    "caption": "A change of owner can leave the workflow dependent on the original builder’s account.",
    "intro": "Your client owns the workflow. The consultant who built it leaves on Friday. On Monday, new enquiries reach the inbox, but the sales team sees an empty CRM.",
    "opening": "In this example, the consultant transferred the automation and left one connection behind. The quickest way to find that dependency is to let somebody else handle a failed enquiry before the project goes live.",
    "sections": [
      [
        "Which account actually runs the workflow?",
        [
          "Open a test enquiry with your client. Follow it from the form to the inbox, through the AI draft and into the CRM. At each step, ask the person taking over to show which account does the work. Look at the connection settings together. Keep passwords and tokens out of the handover notes.",
          "In Power Automate, check both the flow owner and the account behind each action. Changing the owner of a cloud flow can leave actions dependent on the original employee’s connections. Adding another owner can help someone edit the flow while the CRM action still depends on the person who left.",
          "There is a second question for the commercial lead. Whose usage allowance will the next enquiry consume? A builder raised exactly that concern in the Make community. Check the actual billing workspace and agree who gets the warning if usage rises."
        ]
      ],
      [
        "Put this checklist in the handover document",
        [
          "For every system, record the responsible person, their backup and the evidence you saw. Here is a compact example for an agency delivering an AI-assisted sales inbox."
        ],
        [
          "Client approval — the sales lead names who may approve a reply, change a price or release a held enquiry. Everyone else can prepare drafts only.",
          "Connections — the CRM administrator identifies the account that writes each record, its permitted fields, who can renew it and when the team last tested it.",
          "Billing — the account manager records who pays for model use and automation runs, the agreed spending threshold and who can approve an increase.",
          "Support — one named team receives the first ticket. Record its hours, escalation route and the person who will answer customers while the automation is paused.",
          "Recovery — one operator reconciles the queue with the CRM. A second person checks the result and the client names who can authorise a restart.",
          "Exit — the client records where to find the workflow, how to revoke partner access and how to continue manually if the agreement ends."
        ]
      ],
      [
        "Run a rehearsal without the original builder",
        [
          "Use a sandbox, synthetic enquiries and a test mailbox with outbound delivery disabled. Create three cases with different reference numbers. One is already in the CRM, one arrived while the connection was unavailable, and one reached the CRM just before the system stopped reporting success.",
          "Give the backup operator the handover sheet. Ask them to pause automatic retries, find the affected cases and show how the sales team can work the queue by hand. The authorised administrator can then restore the test connection.",
          "For the last enquiry, the operator should search for the original reference in the CRM before replaying anything. After recovery, you want three distinct records, one per enquiry, and no outbound messages. Record what the operator could do alone and where they had to call the original builder."
        ]
      ],
      [
        "Agree what the agency will say to the client",
        [
          "Here is a short status update for the point in the rehearsal when you have checked all three references. “We received three enquiries. Two are already in the CRM. We have paused retries and assigned the remaining enquiry to the sales desk. I’ll update you at 11:00 after we check the queue together.”",
          "That message gives the client a count, a way to keep working and a time to expect an update. Use a time your support team has agreed to meet. Keep customer names and message contents out of the ticket unless they are needed and the channel is approved."
        ]
      ],
      [
        "Choose the support arrangement before quoting",
        [
          "In a SundAI referral, you introduce us with the client’s permission. SundAI invoices the client, builds the workflow and supports it. In a white-label project, your agency sets the retail price, invoices the client and manages the account. We agree a delivery fee and build under your brand.",
          "For white-label work, agree who answers the first call, who handles technical faults and which changes require a separate quote. Put the support hours and the limits of access in the proposal. HubSpot’s partner tools, for example, let clients approve partner access and authorised administrators remove employees. Include an access review in your exit plan.",
          "Ask the backup operator to recover the three test enquiries, account for every record and show the client who authorised the restart. If that still requires the original builder’s personal login, keep the handover open."
        ]
      ]
    ],
    "exercise": "Bring a diagram of one workflow with the customer details removed. In a 10-minute partner conversation, we can identify the first connection to test and decide who should own the client conversation.",
    "sources": [
      {
        "name": "Microsoft Learn · Power Automate flow ownership and connections",
        "url": "https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/understand-access-to-flows"
      },
      {
        "name": "Make Community · A builder’s question about client accounts and credits",
        "url": "https://community.make.com/t/issuing-an-automation-to-a-company/105110"
      },
      {
        "name": "HubSpot · Managing partner employee access to client accounts",
        "url": "https://knowledge.hubspot.com/partner-tools/manage-partner-employee-access-to-client-accounts"
      }
    ],
    "sectionSources": {
      "0": [
        0,
        1
      ],
      "4": [
        2
      ]
    },
    "topic": "partner-chat",
    "cta": "Request a 10-minute partner chat",
    "more": [
      [
        "Compare SundAI referral and white-label delivery",
        "/partners/"
      ],
      [
        "Review AI access to client data",
        "/read/ai-client-access-review/"
      ],
      [
        "Test a booking change before release",
        "/read/ai-appointment-rescheduling/"
      ]
    ]
  }
];
