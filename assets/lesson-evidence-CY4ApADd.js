import{n as e,r as t}from"./evidence-BZFAJmc1.js";import{a as n,i as r,n as i,o as a,r as o}from"./standalone-3f0-1CyO.js";import{t as s}from"./verified-Df0pf-Xi.js";function c(e){return e&&typeof e==`object`&&(Object.values(e).forEach(c),Object.freeze(e)),e}var l=c({10:{offer:{fullText:`Check this schedule:
The workplace is Harbor Kitchen.
Our schedule uses the America/Chicago time zone.
Currency: USD
The workweek starts at 2026-06-08T00:00.
Use basic shift requirements.

Luis is a Server.
Luis can work Saturday, 17:00 to 23:00.
Luis has no additional capabilities.
Luis's fee is USD 80.00 per complete shift.
Luis has already worked 0 minutes this workweek.
Luis can work up to 40 hours this workweek.
Luis's previous shift ended at 2026-06-08T00:00.

Nora is qualified as a Server.
Nora has no additional capabilities.
Nora's fee is USD 80.00 per complete shift.
Nora has already worked 0 minutes this workweek.
Nora can work up to 40 hours this workweek.
Nora's previous shift ended at 2026-06-08T00:00.

Add Ben as a Server.
Ben is available from 2026-06-13T18:00 to 2026-06-13T22:00.
Ben has no additional capabilities.
Ben's fee is USD 95.00 per complete shift.
Ben has already worked 0 minutes this workweek.
Ben can work up to 40 hours this workweek.
Ben's previous shift ended at 2026-06-08T00:00.

Saturday dinner needs 2 Servers from 2026-06-13T18:00 to 2026-06-13T22:00.
Saturday dinner requires no additional capabilities.
Assign Luis to Saturday dinner's Server position 1.
Assign Nora to Saturday dinner's Server position 2.
The payroll limit is USD 180.00.
Require at least 10 hours between shifts.
No reported changes.
No prior cancellations.
All assignments may change.
Nora can probably work Saturday if childcare works out.`,line:40,modality:`tentative`,condition:`childcare works out`,turns:[{speaker:`user`,text:`Nora can probably work Saturday if childcare works out.`},{speaker:`assistant`,text:`I’ve recorded those details.

The offer depends on whether childcare works out. The offer is still tentative. Can Nora work Saturday? Give confirmed dates and times, or leave availability open.`}]},childcare:{turns:[{speaker:`user`,text:`Childcare is arranged.`},{speaker:`assistant`,text:`I’ve recorded that detail.

Childcare was reported arranged. The offer is still tentative. Can Nora work Saturday? Give confirmed dates and times, or leave availability open.`}]},hours:{turns:[{speaker:`user`,text:`Nora is available from 2026-06-13T18:00 to 2026-06-13T22:00.`},{speaker:`assistant`,text:`I’ve recorded that detail. The information for a coverage check is complete. Coverage has not been calculated yet.`},{speaker:`assistant`,text:`The recorded schedule meets every assessed requirement.`}],people:`Luis + Nora`,pay:160}},11:{compare:{turns:[{speaker:`user`,text:`Compare both outcomes for Nora`},{speaker:`assistant`,text:`Luis and Ben could cover the shift for $175.00 whether or not Nora is available. Luis and Nora would cost $160.00 if Nora is available. The option that works in both cases costs $15.00 more. The recorded schedule is unchanged.`}],report:[{people:`Luis + Nora`,pay:160,available:!0,unavailable:!1},{people:`Luis + Ben`,pay:175,available:!0,unavailable:!0},{people:`Nora + Ben`,pay:175,available:!0,unavailable:!1}],deltaMinor:1500},available:{turns:[{speaker:`user`,text:`What if Nora is available?`},{speaker:`assistant`,text:`If Nora is available, Luis and Nora ($160.00), Luis and Ben ($175.00), or Nora and Ben ($175.00) could cover the shift within the permitted changes.

This is a what-if check for 2026-06-13 18:00 to 22:00. Nora’s actual availability is still open.`}]},unavailable:{turns:[{speaker:`user`,text:`What if Nora is unavailable?`},{speaker:`assistant`,text:`If Nora is unavailable, Luis and Ben ($175.00) could cover the shift within the permitted changes.

This is a what-if check for 2026-06-13 18:00 to 22:00. Nora’s actual availability is still open.`}]}},12:{unknown:{turns:[{speaker:`user`,text:`Can we wait for Nora?`},{speaker:`assistant`,text:`I can’t tell yet. Please provide a deadline for Nora’s reply, the publication deadline, the backup’s booking deadline, the time needed to arrange cover, and a decision on who can confirm assignments after the reply.`}],verdicts:{each:`yes`,fixed:`yes`,wait:`unknown`},readyAt:null,policy:{questions:[{kind:`separate`,label:`Is there a team for each outcome?`,status:`yes`,explanation:`At least one assignment works in each case. The people may differ.`},{kind:`fixed`,label:`Can one team cover both?`,status:`yes`,explanation:`One option in both cases is Luis and Ben at $175.00.`},{kind:`wait`,label:`Can we wait for Nora?`,status:`unknown`,explanation:`Please provide a deadline for Nora’s reply, the publication deadline, the backup’s booking deadline, the time needed to arrange cover, and a decision on who can confirm assignments after the reply.`}],conditions:[{label:`Local time`,value:`America/Chicago`},{label:`Nora replies by`,value:`Unknown`},{label:`Publish by`,value:`Unknown`},{label:`Backup must be booked by`,value:`Unknown`},{label:`Time to arrange cover`,value:`Unknown`},{label:`Authority after the reply`,value:`Unknown`}],responses:[],limits:[`These two cases assume a definite yes or an explicit decline. Silence leaves the question open.`,`Only the stated deadlines and permissions are considered. Verify that people accept the work before publishing.`],actions:[{text:`How do I test the timing?`,label:`How do I test the timing?`}]}},late:{turns:[{speaker:`user`,text:`Nora will answer by Thursday 15:00.
Publish by Thursday 16:00.
Ben must be booked by Thursday 12:00.
I can confirm assignments after Nora replies.
Allow 15 minutes to arrange cover.`},{speaker:`assistant`,text:`One option in both cases is Luis and Ben at $175.00. The booking deadline for Ben is 2026-06-11 12:00. Can we wait? No. Ben must be booked by 2026-06-11 12:00. Waiting for Nora could leave you without cover. The earlier booking is still a separate option.`}],verdicts:{each:`yes`,fixed:`yes`,wait:`no`},readyAt:`15:15`,policy:{questions:[{kind:`separate`,label:`Is there a team for each outcome?`,status:`yes`,explanation:`At least one assignment works in each case. The people may differ.`},{kind:`fixed`,label:`Can one team cover both?`,status:`yes`,explanation:`One option in both cases is Luis and Ben at $175.00. The booking deadline for Ben is 2026-06-11 12:00.`},{kind:`wait`,label:`Can we wait for Nora?`,status:`no`,explanation:`Ben must be booked by 2026-06-11 12:00. Waiting for Nora could leave you without cover. The earlier booking is still a separate option.`}],conditions:[{label:`Local time`,value:`America/Chicago`},{label:`Nora replies by`,value:`2026-06-11 15:00`},{label:`Publish by`,value:`2026-06-11 16:00`},{label:`Ben must be booked by`,value:`2026-06-11 12:00`},{label:`Time to arrange cover`,value:`15 min`},{label:`Authority after the reply`,value:`Confirmed by you`},{label:`Ready by`,value:`2026-06-11 15:15`}],responses:[],limits:[`These two cases assume a definite yes or an explicit decline. Silence leaves the question open.`,`Only the stated deadlines and permissions are considered. Verify that people accept the work before publishing.`],actions:[{text:`How do I test the timing?`,label:`How do I test the timing?`},{text:`Clear timing assumptions`,label:`Clear timing assumptions`}]}},restricted:{turns:[{speaker:`user`,text:`Ben can only be booked if Nora declines.`},{speaker:`assistant`,text:`No single permitted assignment works in both cases. Ben can only be booked if Nora declines. Can we wait? No. Ben must be booked by 2026-06-11 12:00. Waiting for Nora could leave you without cover.`}],verdicts:{each:`yes`,fixed:`no`,wait:`no`},readyAt:`15:15`,policy:{questions:[{kind:`separate`,label:`Is there a team for each outcome?`,status:`yes`,explanation:`At least one assignment works in each case. The people may differ.`},{kind:`fixed`,label:`Can one team cover both?`,status:`no`,explanation:`No single permitted assignment works in both cases. Ben can only be booked if Nora declines.`},{kind:`wait`,label:`Can we wait for Nora?`,status:`no`,explanation:`Ben must be booked by 2026-06-11 12:00. Waiting for Nora could leave you without cover.`}],conditions:[{label:`Local time`,value:`America/Chicago`},{label:`Nora replies by`,value:`2026-06-11 15:00`},{label:`Publish by`,value:`2026-06-11 16:00`},{label:`Ben must be booked by`,value:`2026-06-11 12:00`},{label:`Time to arrange cover`,value:`15 min`},{label:`Authority after the reply`,value:`Confirmed by you`},{label:`Ben can be booked`,value:`Only after Nora explicitly declines`},{label:`Ready by`,value:`2026-06-11 15:15`}],responses:[],limits:[`These two cases assume a definite yes or an explicit decline. Silence leaves the question open.`,`Only the stated deadlines and permissions are considered. Verify that people accept the work before publishing.`,`Ben can only be booked if Nora declines.`],actions:[{text:`How do I test the timing?`,label:`How do I test the timing?`},{text:`Clear timing assumptions`,label:`Clear timing assumptions`}]}},exact:{turns:[{speaker:`user`,text:`Nora will answer by Thursday 11:45.`},{speaker:`assistant`,text:`No single permitted assignment works in both cases. Ben can only be booked if Nora declines. Can we wait? Yes. With a definite reply by 2026-06-11 11:45, you could finish by 2026-06-11 12:00 within the stated deadlines. If Nora confirms, one option is Luis and Nora at $160.00. If Nora declines, one option is Luis and Ben at $175.00. A missing reply leaves the question open.`}],verdicts:{each:`yes`,fixed:`no`,wait:`yes`},readyAt:`12:00`,policy:{questions:[{kind:`separate`,label:`Is there a team for each outcome?`,status:`yes`,explanation:`At least one assignment works in each case. The people may differ.`},{kind:`fixed`,label:`Can one team cover both?`,status:`no`,explanation:`No single permitted assignment works in both cases. Ben can only be booked if Nora declines.`},{kind:`wait`,label:`Can we wait for Nora?`,status:`yes`,explanation:`With a definite reply by 2026-06-11 11:45, you could finish by 2026-06-11 12:00 within the stated deadlines.`}],conditions:[{label:`Local time`,value:`America/Chicago`},{label:`Nora replies by`,value:`2026-06-11 11:45`},{label:`Publish by`,value:`2026-06-11 16:00`},{label:`Ben must be booked by`,value:`2026-06-11 12:00`},{label:`Time to arrange cover`,value:`15 min`},{label:`Authority after the reply`,value:`Confirmed by you`},{label:`Ben can be booked`,value:`Only after Nora explicitly declines`},{label:`Ready by`,value:`2026-06-11 12:00`}],responses:[{outcome:`Nora confirms`,assignment:`Luis and Nora at $160.00`,detail:`Nora · Saturday dinner · Server position 2, Luis · Saturday dinner · Server position 1`},{outcome:`Nora declines`,assignment:`Luis and Ben at $175.00`,detail:`Ben · Saturday dinner · Server position 2, Luis · Saturday dinner · Server position 1`}],limits:[`These two cases assume a definite yes or an explicit decline. Silence leaves the question open.`,`Only the stated deadlines and permissions are considered. Verify that people accept the work before publishing.`,`Ben can only be booked if Nora declines.`],actions:[{text:`How do I test the timing?`,label:`How do I test the timing?`},{text:`Clear timing assumptions`,label:`Clear timing assumptions`}]}},missed:{turns:[{speaker:`user`,text:`Nora will answer by Thursday 11:46.`},{speaker:`assistant`,text:`No single permitted assignment works in both cases. Ben can only be booked if Nora declines. Can we wait? No. Ben must be booked by 2026-06-11 12:00. Waiting for Nora could leave you without cover.`}],verdicts:{each:`yes`,fixed:`no`,wait:`no`},readyAt:`12:01`,policy:{questions:[{kind:`separate`,label:`Is there a team for each outcome?`,status:`yes`,explanation:`At least one assignment works in each case. The people may differ.`},{kind:`fixed`,label:`Can one team cover both?`,status:`no`,explanation:`No single permitted assignment works in both cases. Ben can only be booked if Nora declines.`},{kind:`wait`,label:`Can we wait for Nora?`,status:`no`,explanation:`Ben must be booked by 2026-06-11 12:00. Waiting for Nora could leave you without cover.`}],conditions:[{label:`Local time`,value:`America/Chicago`},{label:`Nora replies by`,value:`2026-06-11 11:46`},{label:`Publish by`,value:`2026-06-11 16:00`},{label:`Ben must be booked by`,value:`2026-06-11 12:00`},{label:`Time to arrange cover`,value:`15 min`},{label:`Authority after the reply`,value:`Confirmed by you`},{label:`Ben can be booked`,value:`Only after Nora explicitly declines`},{label:`Ready by`,value:`2026-06-11 12:01`}],responses:[],limits:[`These two cases assume a definite yes or an explicit decline. Silence leaves the question open.`,`Only the stated deadlines and permissions are considered. Verify that people accept the work before publishing.`,`Ben can only be booked if Nora declines.`],actions:[{text:`How do I test the timing?`,label:`How do I test the timing?`},{text:`Clear timing assumptions`,label:`Clear timing assumptions`}]}}},13:{alternatives:{turns:[{speaker:`user`,text:`Check permitted alternatives`},{speaker:`assistant`,text:`Yes, I found a schedule that meets the checked requirements.`}],fullText:`Check this schedule:
The workplace is Pier Bistro.
Our schedule uses the America/Chicago time zone.
Currency: USD
The workweek starts at 2026-06-08T00:00.
Use basic shift requirements.

Ava is a Server.
Ava has no availability.
Ava has no additional capabilities.
Ava's fee is USD 78.00 per complete shift.
Ava has already worked 0 minutes this workweek.
Ava can work up to 40 hours this workweek.
Ava's previous shift ended at 2026-06-08T00:00.

Maya is a Server.
Maya is a Host.
Maya can work Friday, 17:00 to 23:00.
Maya has no additional capabilities.
Maya's fee is USD 75.00 per complete shift.
Maya has already worked 0 minutes this workweek.
Maya can work up to 40 hours this workweek.
Maya's previous shift ended at 2026-06-08T00:00.

Sam is a Host.
Sam is a Runner.
Sam can work Friday, 17:00 to 23:00.
Sam has no additional capabilities.
Sam's fee is USD 75.00 per complete shift.
Sam has already worked 0 minutes this workweek.
Sam can work up to 40 hours this workweek.
Sam's previous shift ended at 2026-06-08T00:00.

Iris is a Runner.
Iris can work Friday, 17:00 to 23:00.
Iris has no additional capabilities.
Iris's fee is USD 90.00 per complete shift.
Iris has already worked 0 minutes this workweek.
Iris can work up to 40 hours this workweek.
Iris's previous shift ended at 2026-06-08T00:00.

Mateo is a Server.
Mateo can work Friday, 17:00 to 23:00.
Mateo has no additional capabilities.
Mateo's fee is USD 102.00 per complete shift.
Mateo has already worked 0 minutes this workweek.
Mateo can work up to 40 hours this workweek.
Mateo's previous shift ended at 2026-06-08T00:00.

Friday tables needs 1 Server from 2026-06-12T18:00 to 2026-06-12T22:00.
Friday tables requires no additional capabilities.
Friday entrance needs 1 Host from 2026-06-12T18:00 to 2026-06-12T22:00.
Friday entrance requires no additional capabilities.
Friday pass needs 1 Runner from 2026-06-12T18:00 to 2026-06-12T22:00.
Friday pass requires no additional capabilities.
Assign Ava to Friday tables.
Assign Maya to Friday entrance.
Assign Sam to Friday pass.
The payroll limit is USD 252.00.
Require at least 10 hours between shifts.
No reported changes.
No prior cancellations.
All assignments may change.`,report:[{people:`Mateo + Maya + Sam`,pay:252,changes:1},{people:`Maya + Sam + Iris`,pay:240,changes:3}]},compare:{turns:[{speaker:`user`,text:`Compare options 1 and 2`},{speaker:`assistant`,text:`Option 1 costs $12.00 more than Option 2 and avoids 2 assignment changes. Is the smaller disruption worth it to you?`}]},equal:{turns:[{speaker:`user`,text:`Assume every assignment change costs the same`},{speaker:`assistant`,text:`$12.00 ÷ 2 assignment changes. The two totals tie at $6.00 per change. Below that, Option 2 has the lower adjusted cost. Above it, Option 1 does.`}],thresholdMinor:600},six:{turns:[{speaker:`user`,text:`What if each assignment change costs $6?`},{speaker:`assistant`,text:`At $6.00 per change, Option 1 totals $258.00 and Option 2 totals $258.00. The two schedules tie. Payroll stays the same.`}],adjustedMinor:[25800,25800]},ten:{turns:[{speaker:`user`,text:`What if each assignment change costs $10?`},{speaker:`assistant`,text:`At $10.00 per change, Option 1 totals $262.00 and Option 2 totals $270.00. Option 1 has the lower adjusted cost. Payroll stays the same.`}],adjustedMinor:[26200,27e3]}},14:{either:{turns:[{speaker:`user`,text:`Ben can be booked in either case.`},{speaker:`assistant`,text:`One option in both cases is Luis and Ben at $175.00. The booking deadline for Ben is 2026-06-11 12:00. Can we wait? No. Ben must be booked by 2026-06-11 12:00. Waiting for Nora could leave you without cover. The earlier booking is still a separate option.`}]},choice:{turns:[{speaker:`user`,text:`Record a provisional choice of Luis and Ben because I need coverage by noon and Nora expects a childcare answer at three.`},{speaker:`assistant`,text:`Record Luis and Ben (Ben for Saturday dinner · Server position 2, Luis for Saturday dinner · Server position 1) at $175.00 as a provisional choice because I need coverage by noon and Nora expects a childcare answer at three.

This team passed both availability checks. Nora’s availability stays unresolved and the schedule stays unchanged.`}]},confirm:{turns:[{speaker:`user`,text:`Confirm provisional choice`},{speaker:`assistant`,text:`I recorded provisional choice 1 for Luis and Ben. No assignments changed.`}]},owner:{turns:[{speaker:`user`,text:`Add decision owner for provisional choice 1: Alex`},{speaker:`assistant`,text:`I added the decision owner to provisional choice 1. The schedule and checks are unchanged.`}]},trigger:{turns:[{speaker:`user`,text:`Add review trigger for provisional choice 1: Contact Ben by noon and reconsider if he declines.`},{speaker:`assistant`,text:`I added the review trigger to provisional choice 1. The schedule and checks are unchanged.`}]},handoff:{turns:[{speaker:`user`,text:`Prepare a decision handoff`},{speaker:`assistant`,text:`The handoff is ready. It separates what supported each choice then, what the current records show and what happened afterward.`}],owner:`Alex`,reason:`I need coverage by noon and Nora expects a childcare answer at three.`,trigger:`Contact Ben by noon and reconsider if he declines.`},childcare:{turns:[{speaker:`user`,text:`Childcare is arranged.`},{speaker:`assistant`,text:`I’ve recorded that detail.

Childcare was reported arranged. The offer is still tentative. Can Nora work Saturday? Give confirmed dates and times, or leave availability open.`}]},hours:{turns:[{speaker:`user`,text:`Nora is available from 2026-06-13T18:00 to 2026-06-13T22:00.`},{speaker:`assistant`,text:`I’ve recorded that detail. The information for a coverage check is complete. Coverage has not been calculated yet.`},{speaker:`assistant`,text:`The recorded schedule meets every assessed requirement.`}],people:`Luis + Nora`,pay:160},review:{turns:[{speaker:`user`,text:`Does provisional choice 1 still hold?`},{speaker:`assistant`,text:`For provisional choice 1, the recorded reason was “I need coverage by noon and Nora expects a childcare answer at three.”

The recorded schedule at revision 5 differs from the provisional choice of Luis and Ben. Checking that schedule cannot verify this choice. Condition update · conversation-24.txt line 1 · “Childcare is arranged.” Later availability · conversation-26.txt line 1 · “Nora is available from 2026-06-13T18:00 to 2026-06-13T22:00.”

Review trigger — Contact Ben by noon and reconsider if he declines.`}]}},15:{expects:{turns:[{speaker:`user`,text:`Nora expects to reply by Thursday 11:45.`},{speaker:`assistant`,text:`No single permitted assignment works in both cases. Ben can only be booked if Nora declines. Can we wait? I can’t tell yet. Nora’s expected reply at 2026-06-11 11:45 is only an estimate. When will you have a definite answer?`}],reading:`estimate`,verdicts:{each:`yes`,fixed:`no`,wait:`unknown`},readyAt:null,setup:`Publish by Thursday 16:00.
Ben must be booked by Thursday 12:00.
I can confirm assignments after Nora replies.
Allow 15 minutes to arrange cover.
Ben can only be booked if Nora declines.`},will:{turns:[{speaker:`user`,text:`Nora will reply by Thursday 11:45.`},{speaker:`assistant`,text:`No single permitted assignment works in both cases. Ben can only be booked if Nora declines. Can we wait? Yes. With a definite reply by 2026-06-11 11:45, you could finish by 2026-06-11 12:00 within the stated deadlines. If Nora confirms, one option is Luis and Nora at $160.00. If Nora declines, one option is Luis and Ben at $175.00. A missing reply leaves the question open.`}],reading:`firm`,verdicts:{each:`yes`,fixed:`no`,wait:`yes`},readyAt:`12:00`},trial:{turns:[],rows:[{name:`Standard parser`,total:17,meaning:7,decision:4,responses:1,certainty:0},{name:`Qwen2.5 0.5B`,total:17,meaning:13,decision:9,responses:3,certainty:3},{name:`Qwen2.5 1.5B`,total:17,meaning:12,decision:8,responses:3,certainty:0}],total:22,withheld:5}}}),u={format:`payment-walkthrough/1`,taskId:`tipout-review`,purpose:`actual`,revision:1,historyCount:0,status:`verified`,paymentReviewStatus:`matches`,workplace:`Maple Street Bistro`,shift:{label:`Friday dinner`,date:`2026-10-09`,start:`17:00`,end:`23:00`,timeZone:`America/Chicago`},currency:`USD`,receipts:{cardMinor:54e3,cashMinor:18e3},poolMinor:72e3,weightedMinutes:720,people:[{name:`Maya`,role:`Server`,start:`17:00`,end:`23:00`,minutes:360,weight:1,weightedMinutes:360,expectedMinor:36e3,paidMinor:36e3,differenceMinor:0,payoutStatus:`meets`},{name:`Eli`,role:`Server`,start:`18:00`,end:`22:00`,minutes:240,weight:1,weightedMinutes:240,expectedMinor:24e3,paidMinor:24e3,differenceMinor:0,payoutStatus:`meets`},{name:`June`,role:`Bar support`,start:`18:00`,end:`22:00`,minutes:240,weight:.5,weightedMinutes:120,expectedMinor:12e3,paidMinor:12e3,differenceMinor:0,payoutStatus:`meets`}],checks:[{id:`policy-method`,label:`The selected policy uses supported weighted actual hours`,status:`meets`},{id:`policy-adopted`,label:`A human has adopted this policy`,status:`meets`},{id:`policy-period`,label:`The policy covers the complete shift`,status:`meets`},{id:`citation-policy`,label:`The cited passage matches the retained original record`,status:`meets`},{id:`citation-eligibility-person-maya`,label:`The cited passage matches the retained original record`,status:`meets`},{id:`citation-hours-person-maya`,label:`The cited passage matches the retained original record`,status:`meets`},{id:`citation-eligibility-person-eli`,label:`The cited passage matches the retained original record`,status:`meets`},{id:`citation-hours-person-eli`,label:`The cited passage matches the retained original record`,status:`meets`},{id:`citation-eligibility-person-june`,label:`The cited passage matches the retained original record`,status:`meets`},{id:`citation-hours-person-june`,label:`The cited passage matches the retained original record`,status:`meets`},{id:`citation-contributions-contribution-card`,label:`The cited passage matches the retained original record`,status:`meets`},{id:`citation-contributions-contribution-cash`,label:`The cited passage matches the retained original record`,status:`meets`},{id:`citation-payouts-payout-person-maya`,label:`The cited passage matches the retained original record`,status:`meets`},{id:`citation-payouts-payout-person-eli`,label:`The cited passage matches the retained original record`,status:`meets`},{id:`citation-payouts-payout-person-june`,label:`The cited passage matches the retained original record`,status:`meets`},{id:`source-identity-0`,label:`Original source conversation-5.txt is counted once`,status:`meets`},{id:`source-identity-1`,label:`Original source conversation-7.txt is counted once`,status:`meets`},{id:`source-identity-2`,label:`Original source conversation-9.txt is counted once`,status:`meets`},{id:`contribution-identity-0`,label:`Pool contribution Card is counted once`,status:`meets`},{id:`contribution-identity-1`,label:`Pool contribution Cash is counted once`,status:`meets`},{id:`payout-identity-0`,label:`Each recorded payout is counted once`,status:`meets`},{id:`payout-identity-1`,label:`Each recorded payout is counted once`,status:`meets`},{id:`payout-identity-2`,label:`Each recorded payout is counted once`,status:`meets`},{id:`eligibility-known-person-maya`,label:`Maya's eligibility has been explicitly established`,status:`meets`},{id:`hours-known-person-maya`,label:`Maya's actual worked time is established`,status:`meets`},{id:`weight-known-person-maya`,label:`Maya's role has an explicit policy weight`,status:`meets`},{id:`interval-scope-person-maya`,label:`Maya's actual work belongs to this shift`,status:`meets`},{id:`eligible-payout-person-maya`,label:`Maya's recorded payout follows the declared eligibility`,status:`meets`},{id:`payout-agreement-person-maya`,label:`Maya's recorded payout agrees with the weighted-hours allocation`,status:`meets`},{id:`eligibility-known-person-eli`,label:`Eli's eligibility has been explicitly established`,status:`meets`},{id:`hours-known-person-eli`,label:`Eli's actual worked time is established`,status:`meets`},{id:`weight-known-person-eli`,label:`Eli's role has an explicit policy weight`,status:`meets`},{id:`interval-scope-person-eli`,label:`Eli's actual work belongs to this shift`,status:`meets`},{id:`eligible-payout-person-eli`,label:`Eli's recorded payout follows the declared eligibility`,status:`meets`},{id:`payout-agreement-person-eli`,label:`Eli's recorded payout agrees with the weighted-hours allocation`,status:`meets`},{id:`eligibility-known-person-june`,label:`June's eligibility has been explicitly established`,status:`meets`},{id:`hours-known-person-june`,label:`June's actual worked time is established`,status:`meets`},{id:`weight-known-person-june`,label:`June's role has an explicit policy weight`,status:`meets`},{id:`interval-scope-person-june`,label:`June's actual work belongs to this shift`,status:`meets`},{id:`eligible-payout-person-june`,label:`June's recorded payout follows the declared eligibility`,status:`meets`},{id:`payout-agreement-person-june`,label:`June's recorded payout agrees with the weighted-hours allocation`,status:`meets`},{id:`pool-known`,label:`Every pool contribution amount is established`,status:`meets`},{id:`payouts-known`,label:`The recorded payout ledger is established`,status:`meets`},{id:`allocation-conserves-pool`,label:`Expected participant amounts distribute the complete pool`,status:`meets`},{id:`payouts-reconcile-pool`,label:`Recorded payouts reconcile with all pool contributions`,status:`meets`}],steps:[{id:`start`,turns:[{speaker:`user`,text:`Start a payment review`},{speaker:`assistant`,text:`Let’s compare each payment with the actual work and the pool received.

Would you like one question at a time, or to describe the situation together?`},{speaker:`user`,text:`Expert mode`},{speaker:`assistant`,text:`Describe the situation together; I’ll ask about missing details.

Describe the shift, policy, people, dated work and pool together. I’ll ask about missing or unclear details.`}]},{id:`records`,turns:[{speaker:`user`,text:`Workplace: Maple Street Bistro
Shift: Friday dinner on 2026-10-09 from 17:00 to 23:00
Time zone: America/Chicago
Currency: USD
Policy: weighted worked hours
Servers receive 1 point per hour
Bar support receives 1/2 point per hour
Maya is a Server
Eli is a Server
Add June as Bar support
Maya worked from 17:00 to 23:00 on 2026-10-09, no unpaid breaks
Eli worked from 18:00 to 22:00 on 2026-10-09, no unpaid breaks
June worked from 18:00 to 22:00 on 2026-10-09, no unpaid breaks
Card contributions: USD 540.00
Cash contributions: USD 180.00
Recorded payout for Maya: USD 360.00
Recorded payout for Eli: USD 240.00
Recorded payout for June: USD 120.00`},{speaker:`assistant`,text:`I’ve recorded those meanings.

Should Maya participate in this pool?`}]},{id:`participation`,turns:[{speaker:`user`,text:`Include Maya in this pool
Include Eli in this pool
Include June in this pool`},{speaker:`assistant`,text:`I’ve recorded those meanings.

Do you want to adopt the recorded weighted-hours points policy for this shift?`}]},{id:`policy`,turns:[{speaker:`user`,text:`Adopt this policy
No minimum shares`},{speaker:`assistant`,text:`I’ve recorded those meanings.`}]},{id:`check`,turns:[{speaker:`user`,text:`Check this tip-out`},{speaker:`assistant`,text:`Yes—the recorded distribution matches the selected policy.

The $720.00 pool reconciles with the recorded payouts.`}]},{id:`handover`,turns:[{speaker:`user`,text:`Generate a review record`},{speaker:`assistant`,text:`I’ve opened the formatted review. You can inspect it before downloading.`}]}],reviewExcerpt:`| Person | Actual worked minutes | Role weight | Expected | Recorded payout | Expected minus recorded |
| --- | ---: | --- | ---: | ---: | ---: |
| Maya | 360 | 1/1 | $360.00 | $360.00 | $0.00 |
| Eli | 240 | 1/1 | $240.00 | $240.00 | $0.00 |
| June | 240 | 1/2 | $120.00 | $120.00 | $0.00 |

Pool: $720.00. Expected allocations: $720.00. Recorded payouts: $720.00.`},d=s.implementations[e(t(`shift-coverage`))],f=e=>d.examples.find(t=>t.id===e),p=e=>[d.schedules[f(e).schedule],...f(e).setup];function m(e,t,n){let r={};for(let t of e.steps.flatMap(e=>e.shots)){if(t.view!==`exchange`)continue;let{prompt:e,answer:n,questionId:i}=f(t.key);r[t.key]={questionId:i,turns:[{speaker:`user`,text:e},{speaker:`assistant`,text:n}]}}return{[e.number]:r,practice:{instructions:t,messages:n}}}var h={17:n,18:m(o,`Use two fresh staff coverage cases in Expert mode. Message 1 is the first draft. Ask what conflicts are visible. In the second case send message 2, the complete revised roster, and generate a review record. Ask which shift Nora can cover, name the terrace, then ask who cannot stay.`,[...p(`early-conflicts`),d.schedules.short]),19:m(r,`Start a fresh staff coverage case in Expert mode. Send the schedule below. Generate a review record and ask about cost. Try the incomplete correction, then supply the amount. Confirm only when you are ready to test the new fee and check the recorded schedule again.`,p(`prepare-review`)),20:m(i,`Start a fresh staff coverage case in Expert mode. Send messages 1 to 3 separately. Try the cutoff and noon questions in that case. For the one-minute miss, repeat messages 1 to 3 in a separate case, then send message 4 to record the dated promise before asking why it is too late.`,[...p(`latest-usable-reply`),f(`late-reply`).setup.at(-1).split(`
`).at(-1)])};function g(e){return e.id===a.id?u:h[e.number]??l}var _=u;function v(e){let t=u.steps.find(t=>t.id===e.key).turns;return e.pair==null?e.excerpt?{turns:[{speaker:`user`,text:t[0].text.split(`
`).slice(...e.excerpt).join(`
`)},...e.hideReply?[]:t.slice(1)]}:{turns:t}:{turns:t.slice(e.pair*2,e.pair*2+2)}}export{l as a,h as i,_ as n,v as r,g as t};