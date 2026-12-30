export const workflowGuides = [
  {
    "slug": "admin-mfa-security-questionnaire",
    "category": "governance",
    "related": "services/cloud-security/",
    "published": "2026-12-30",
    "title": "Maya left in September. Can she still sign in?",
    "searchTitle": "Does every admin account require MFA? What to check first",
    "summary": "Learn how to check a former contractor’s access and answer a customer’s security question when one account is still a mystery.",
    "image": "/assets/brand-home/admin-mfa.webp",
    "alt": "Nineteen of twenty administrator accounts require MFA. Maya’s account still needs checking.",
    "caption": "The empty box could mean the list is out of date. It could also mean Maya still has access.",
    "intro": "A customer sends you a security questionnaire. The first question asks, “Does every administrator need more than a password to sign in?” You have 20 names on a list and 19 ticks. Would you answer “Yes”?",
    "opening": "Imagine you run a small company. Maya helped set up your online shop. As an administrator, she could change who had access to it. Her contract ended in September. The empty box on your list is next to her name.",
    "sections": [
      [
        "What does that extra step do?",
        [
          "Think of the last time you typed a password and then approved the sign-in on your phone. That’s one way to use multi-factor authentication, or MFA. Someone who knows your password still needs a second way to prove they’re you.",
          "In a 2023 study, Microsoft researchers looked at 7,861 accounts protected by MFA where attackers had tried to use leaked passwords. MFA stopped 98.6% of the attacks in that group."
        ]
      ],
      [
        "What should you check first?",
        [
          "Ask whoever manages the shop, “Can Maya’s account still sign in and change settings?” If Maya still has access she no longer needs, ask your IT team to remove it and confirm the change. Then check which accounts still have administrator access.",
          "For each of those accounts, ask to see the sign-in rule and any exceptions. Setting up an app on a phone tells you someone can use it. The rule tells you when they have to."
        ]
      ],
      [
        "What can you tell the customer today?",
        [
          "“We’ve confirmed that 19 of the 20 accounts on our list require a second check. We’re checking whether the last account still has access. We’ll update you on 5 January.”",
          "Pick a date you can meet. If the form only offers “Yes” or “No”, ask the customer how to flag a question you’re still checking. If an active administrator can sign in with just a password, the answer to “every administrator” is “No”."
        ]
      ]
    ],
    "exercise": "Open “Try your own example” in the demo. In the first question, change “required” to “enabled”. Run the check again. What would you ask to see before answering?",
    "sources": [
      {
        "name": "Microsoft Research · How effective is multifactor authentication? (page 5)",
        "url": "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/final/en-us/microsoft-brand/documents/MFA-Microsoft-Research-Paper-update.pdf#page=5"
      },
      {
        "name": "Microsoft Entra · Authentication method registration",
        "url": "https://learn.microsoft.com/en-us/entra/identity/authentication/howto-authentication-methods-activity"
      },
      {
        "name": "Microsoft Entra · Check sign-in details and MFA requirements",
        "url": "https://learn.microsoft.com/en-us/entra/identity/authentication/howto-mfa-reporting"
      },
      {
        "name": "Cloud Security Alliance · The CAIQ security questionnaire",
        "url": "https://cloudsecurityalliance.org/blog/2021/09/01/what-is-caiq"
      }
    ],
    "sectionSources": {
      "0": [
        0
      ],
      "1": [
        1,
        2
      ],
      "2": [
        3
      ]
    },
    "cta": "Try the four-question review",
    "actionPath": "/services/security-questionnaires/#questionnaire",
    "more": [
      [
        "We write every reply ourselves. Are we still using AI?",
        "/read/ai-customer-message-summaries/"
      ]
    ]
  },
  {
    "slug": "ai-customer-message-summaries",
    "category": "governance",
    "related": "services/compliance-ai-governance/",
    "published": "2026-12-30",
    "title": "We write every reply ourselves. Are we still using AI?",
    "searchTitle": "Does AI read customer messages if people write every reply?",
    "summary": "See how AI summaries can change an answer on a customer questionnaire, and why the latest message matters before you act.",
    "image": "/assets/brand-home/ai-ticket-summary.webp",
    "alt": "09:00 AI summary says the parcel is missing. At 09:01 the customer finds it. At 09:02 a colleague considers sending a replacement.",
    "caption": "The summary was accurate when it was written. The customer’s next message changed the answer.",
    "intro": "At 9:00, a support agent uses AI to sum up a long conversation. The parcel is missing. At 9:01, the customer writes, “Found it next door. Thanks!”",
    "opening": "Imagine you start your shift at 9:02. The summary still says the parcel is missing. Do you send a replacement? A quick look at the latest message could save you a second delivery.",
    "sections": [
      [
        "Why would the summary be out of date?",
        [
          "In Zendesk, a customer support tool, an AI summary stays as it was when someone created it. You can refresh it by hand once every five minutes. Even a perfectly accurate summary at 9:00 can give you the wrong idea a minute later.",
          "Now think about what the AI needed to read to produce those few lines. That matters when a customer asks how you use their messages."
        ]
      ],
      [
        "Two questions that sound almost the same",
        [
          "“Does AI write your replies?” In our example, no. A person writes every word. “Does AI process my messages?” Yes. It reads the conversation to make the summary.",
          "In October, your sales team answered “No” to both questions on a customer’s security questionnaire. In December, you switched on AI summaries. If a new customer sends the same form today, what should you write?",
          "“We use AI to summarise customer messages when one shift hands over to the next. A member of our team checks the latest message, writes the reply and sends it.”"
        ]
      ],
      [
        "What about notes only your team can see?",
        "Try this with a made-up order. Add a private note for the next shift. Ask a colleague to show you whether the tool can include that note in a summary. In Zendesk, an administrator can include internal notes in summaries if your team has the Copilot add-on. Check the setting even if the note never appears in the summary."
      ]
    ],
    "exercise": "Before you reuse an old questionnaire, ask your support team what they’ve switched on since you last answered it. Save the new answer with the date and the name of the person who checked it.",
    "sources": [
      {
        "name": "Zendesk · Refreshing a ticket summary",
        "url": "https://support.zendesk.com/hc/en-us/articles/8037649972634-Summarizing-ticket-comments-using-generative-AI"
      },
      {
        "name": "Vanta · Managing your answer library",
        "url": "https://help.vanta.com/en/articles/11345465-managing-your-knowledge-base"
      },
      {
        "name": "Loopio · Reviewing saved answers",
        "url": "https://support.loopio.com/hc/en-us/articles/360051561813-How-Do-I-Create-a-Library-Review"
      },
      {
        "name": "Zendesk · Including internal notes in a summary",
        "url": "https://support.zendesk.com/hc/en-us/articles/8037565521946-Turning-on-and-configuring-AI-generated-ticket-summaries"
      }
    ],
    "sectionSources": {
      "0": [
        0
      ],
      "1": [
        1,
        2
      ],
      "2": [
        3
      ]
    },
    "cta": "Compare one-off and monthly reviews",
    "actionPath": "/services/security-questionnaires/#plans",
    "more": [
      [
        "Maya left in September. Can she still sign in?",
        "/read/admin-mfa-security-questionnaire/"
      ]
    ]
  },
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
