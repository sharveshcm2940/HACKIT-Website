import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Check, Link2, Search, X } from 'lucide-react';

export interface ProblemStatement {
  code: string;
  title: string;
  domain: string;
  track: string;
  category: string;
  contributor: string;
  suggestedDomain: boolean;
  description: string;
}

export interface ProblemStatementsArenaProps {
  onSelectProblem?: (ps: ProblemStatement) => void;
  selectedCode?: string;
  onContinue?: () => void;
}

const PROBLEM_STATEMENTS: ProblemStatement[] = [
  {
    code: 'PS-01', title: 'Machines Don’t Warn Twice',
    domain: 'AI & Intelligent Systems', track: 'Track 01',
    category: 'HackIT Originals', contributor: 'HackIT 5.0 Team',
    suggestedDomain: false,
    description: `In manufacturing industries, unexpected machine failures can bring entire production lines to a halt, resulting in costly downtime, delayed deliveries, and expensive repairs. Traditional maintenance approaches are often reactive, addressing problems only after a machine breaks down, even though warning signs may have been present much earlier in its sensor readings.

Develop an AI-powered predictive maintenance system that continuously monitors industrial machine sensor data, such as temperature, vibration, and pressure, to identify abnormal behaviour and predict potential equipment failures before they occur.

The system should be capable of:

• Analysing real-time or historical machine sensor data to detect anomalies and unusual operating patterns.

• Identifying which machines are at risk and predicting potential failures based on sensor trends.

• Providing explainable AI insights by highlighting the sensor readings and patterns that contributed to each prediction.

• Estimating the severity or urgency of potential failures to help prioritize maintenance activities.

• Recommending suitable preventive maintenance actions based on the identified risks.

• Presenting machine health, risk levels, historical trends, and maintenance alerts through an intuitive monitoring dashboard.

The solution should move beyond simple threshold-based alerts and demonstrate how intelligent systems can proactively support maintenance decisions, reduce unexpected downtime, and improve overall operational efficiency.

EXPECTED OUTCOME:

A smart, explainable predictive maintenance platform that enables industries to identify equipment issues early and take preventive action before they disrupt production.`,
  },
  {
    code: 'PS-02', title: 'Before the Harvest Is Lost',
    domain: 'AI & Intelligent Systems', track: 'Track 01',
    category: 'HackIT Originals', contributor: 'HackIT 5.0 Team',
    suggestedDomain: false,
    description: `Farmers often notice disease only after it has spread. Crop varieties, weather and poor photo quality make early identification harder. A wrong guess can lead to needless pesticide use, higher costs and a smaller harvest.

Let farmers photograph a sick crop, identify the disease or pest, check weather risk and get simple advice in Tamil or English. Your system should show how serious the damage is, explain what it saw in the photo, and send uncertain cases to an agriculture expert.

The system should be capable of:

• Accept crop photos from users.

• Identify at least 5 crop types and 5 diseases or pests.

• Rate severity and explain the visible signs.

• Use weather data to show outbreak risk.

• Give advice in Tamil and English and keep observation history.

• Send uncertain results for expert verification.

The solution should move beyond simple image labelling and combine what is seen with local conditions.

EXPECTED OUTCOME:

A farmer-friendly crop health platform that helps spot problems early, explains them clearly and supports safer decisions before the harvest is lost.`,
  },
  {
    code: 'PS-03', title: 'When the Streets Flood',
    domain: 'AI & Intelligent Systems', track: 'Track 01',
    category: 'HackIT Originals', contributor: 'HackIT 5.0 Team',
    suggestedDomain: false,
    description: `Heavy rain can flood streets within hours, yet rainfall forecasts alone do not show which roads are unsafe. Authorities act late, and vehicles and ambulances get stranded in flooded stretches.

Develop a flood prediction and safe routing platform that forecasts waterlogging for each zone and road, helps officials decide where to act first and guides vehicles around flooded roads.

The system should be capable of:

• Combine rainfall, drainage, terrain and water-level data.

• Forecast flood risk by zone and road segment.

• Verify citizen reports and expire old ones.

• Show alerts and risk on a city map and rank response priorities.

• Route by vehicle type, with priority for emergency vehicles, and explain reroutes.

• Let officials verify urgent alerts and keep working from a cached map offline.

The solution should move beyond city-wide rain warnings and give street-level action and safe routes.

EXPECTED OUTCOME:

One flood platform that helps authorities act early and people travel safely.`,
  },
  {
    code: 'PS-04', title: 'FabTrace and TierLens: Manufacturing Risk Radar',
    domain: 'AI & Intelligent Systems', track: 'Track 01',
    category: 'Partner Challenges', contributor: 'OneSash',
    suggestedDomain: true,
    description: `A factory can lose output because of hidden process problems inside it or a hidden supplier failure outside it. Both are usually found too late.

Develop a manufacturing risk platform that finds wafer lots likely to fail and uncovers supplier dependencies that could stop production.

The system should be capable of:

• Combine equipment, test and supplier data.

• Predict at-risk lots and rank likely causes with evidence.

• Map suppliers beyond the first level and mark guessed links.

• Rank supply risks by business impact and time.

• Suggest backup options with trade-offs.

• Let engineers and buyers confirm or reject findings.

The solution should move beyond separate factory and supplier checks and show one clear view of production risk.

EXPECTED OUTCOME:

A single view that warns of yield and supply problems before they stop production.`,
  },
  {
    code: 'PS-05', title: 'ThermoGuard: Smart Cold-Chain Tracker',
    domain: 'IoT & Embedded Intelligence', track: 'Track 02',
    category: 'Partner Challenges', contributor: 'OneSash and HackIT 5.0 Team',
    suggestedDomain: true,
    description: `Food and medicines can be damaged by temperature changes during transport. A simple alarm can waste good stock or miss real damage.

Develop a cold-chain system that tracks each consignment, estimates the effect of temperature exposure and helps a responsible person accept, check or reject it.

The system should be capable of:

• Log temperature and humidity for different products.

• Detect missing, faulty or tampered readings and ignore false spikes.

• Assess each product against its own approved limits and estimate remaining shelf life.

• Advise with a clear reason, leaving medicine decisions to a quality expert.

• Keep a tamper-evident log that works offline.

• Show summaries in Tamil and English.

The solution should move beyond fixed temperature alarms and estimate the real effect on each product.

EXPECTED OUTCOME:

A trusted tracker that reduces waste and protects food and medicine safety.`,
  },
  {
    code: 'PS-06', title: 'HackPilot: Smarter Hackathons',
    domain: 'AI & Intelligent Systems', track: 'Track 01',
    category: 'Partner Challenges', contributor: 'OneSash',
    suggestedDomain: true,
    description: `Organisers struggle with fake sign-ups, busy mentors and uneven scoring. Small volunteer teams rely on forms, spreadsheets and chat groups. Problems such as a stuck team or an idle mentor are often noticed too late.

Build one platform for registration, teams, mentors, submissions and fair judging, with people making the final decisions. Your system should match teammates, flag stuck teams, check for copied work and keep a clear record of scores.

The system should be capable of:

• Handle registration, check-in and duplicate detection.

• Suggest teammates and route mentor requests.

• Flag stalled teams.

• Enforce submission deadlines and check originality.

• Support fair judging with a leaderboard and audit trail.

• Leave disqualification and winners to people.

The solution should move beyond separate forms and spreadsheets while keeping every major decision with people.

EXPECTED OUTCOME:

A single hackathon platform that reduces confusion and makes results fair and easy to defend.`,
  },
  {
    code: 'PS-07', title: 'Candidate Intelligence and Talent Scoring',
    domain: 'AI & Intelligent Systems', track: 'Track 01',
    category: 'Partner Challenges', contributor: 'Aperture Intelligence Pvt. Ltd.',
    suggestedDomain: true,
    description: `Keyword screening often misses a person’s real ability. A resume shows claims, while tests show only part of a candidate’s ability. Recruiters need a consistent way to bring both together.

Combine resumes, coding tests and other assessments into one fair, explainable and repeatable candidate score. Your system should compare resume claims with test results, show how sure it is, and explain the evidence behind every score.

The system should be capable of:

• Accept resumes, test results and coding results.

• Score candidates on technical, coding, communication, behaviour and experience.

• Compare resume claims with test performance.

• Explain every score with evidence and confidence.

• Show a dashboard for comparing candidates.

The solution should move beyond keyword matching and give reasons a recruiter can check.

EXPECTED OUTCOME:

A transparent scoring platform that helps recruiters compare candidates fairly and confidently.`,
  },
  {
    code: 'PS-08', title: 'Smart Exam Proctoring',
    domain: 'AI & Intelligent Systems', track: 'Track 01',
    category: 'Partner Challenges', contributor: 'Aperture Intelligence Pvt. Ltd.',
    suggestedDomain: true,
    description: `Online exams have no one in the room to watch. Phones, extra people or absence can go unnoticed, while simple checks raise unfair alarms.

Develop a webcam proctoring system that detects suspicious behaviour and unauthorised objects and sends evidence to a human reviewer.

The system should be capable of:

• Process a live webcam feed.

• Detect absence, extra faces and unusual head or gaze movement.

• Detect phones and other unauthorised objects.

• Track events over time and ignore brief natural movements.

• Save a timeline with evidence and confidence.

• Protect privacy and leave decisions to a reviewer.

The solution should move beyond single-frame checks and study behaviour across the whole exam.

EXPECTED OUTCOME:

A fair and reliable proctoring system with clear evidence.`,
  },
  {
    code: 'PS-09', title: 'Requirement-to-Test-Case Generator',
    domain: 'AI & Intelligent Systems', track: 'Track 01',
    category: 'Alumni Edge', contributor: 'Sasi Kala C (Alumnus)',
    suggestedDomain: true,
    description: `Writing test cases by hand takes time and misses unusual situations. Requirements are often long, unclear or incomplete. Missed cases lead to defects that are found late and cost more to fix.

Turn software requirement documents into clear test cases and show which requirements are unclear or not covered. Your system should cover normal, wrong-input and limit cases, link each test to its requirement and allow review and export.

The system should be capable of:

• Read requirement documents.

• Extract features and business rules.

• Generate normal, negative and edge test cases.

• Flag unclear requirements.

• Link tests to requirements and show coverage.

• Let users review, edit and export.

The solution should move beyond copying text into templates and show what is covered and what is unclear.

EXPECTED OUTCOME:

A test generation assistant that saves effort, improves coverage and reveals weak requirements early.`,
  },
  {
    code: 'PS-10', title: 'Self-Healing Test Automation',
    domain: 'AI & Intelligent Systems', track: 'Track 01',
    category: 'Alumni Edge', contributor: 'Sasi Kala C (Alumnus)',
    suggestedDomain: true,
    description: `Small screen changes can break test scripts and waste hours. Teams spend much of their time repairing tests instead of checking new features. Frequent false failures also reduce trust in automation.

Fix or suggest fixes for automated tests that break when buttons or page layouts change. Your system should work with Selenium or Playwright, find the closest matching element, check the fix and record every change.

The system should be capable of:

• Detect broken element locators in Selenium or Playwright tests.

• Find the closest matching element.

• Score confidence and fix or suggest a fix.

• Re-run to validate the fix.

• Record every change and show a report.

The solution should move beyond blind retries and make every repair visible and verified.

EXPECTED OUTCOME:

A self-healing test tool that keeps automation reliable and reduces maintenance work.`,
  },
  {
    code: 'PS-11', title: 'Heat-Stress Guard',
    domain: 'IoT & Embedded Intelligence', track: 'Track 02',
    category: 'HackIT Originals', contributor: 'HackIT 5.0 Team',
    suggestedDomain: false,
    description: `Heat illness is easily mistaken for tiredness. Delivery riders and outdoor workers often continue through the hottest hours. Area-wide weather alerts cannot tell how much strain one person is facing.

Warn outdoor workers before heat becomes dangerous, using body and weather readings, even without internet. Your system should label each worker safe, caution or danger, give clear advice in Tamil or English, and alert a supervisor when needed.

The system should be capable of:

• Collect or simulate body temperature, heart rate, weather and motion.

• Show safe, caution or danger for each worker.

• Give alerts in Tamil and English with reasons.

• Reject faulty readings.

• Provide a supervisor view and an “I feel unwell” button.

• Always alert on extreme readings and work offline.

The solution should move beyond general weather alerts and respond to each worker’s condition.

EXPECTED OUTCOME:

An offline early warning system that helps protect workers with clear and timely advice.`,
  },
  {
    code: 'PS-12', title: 'Electrical Fire Early Warning',
    domain: 'IoT & Embedded Intelligence', track: 'Track 02',
    category: 'HackIT Originals', contributor: 'HackIT 5.0 Team',
    suggestedDomain: false,
    description: `Normal fuses act only after a serious fault. Loose connections and overloaded circuits can worsen slowly for weeks. Manual inspections are infrequent and may miss these signs.

Detect early signs of overheating or faulty wiring in electrical boards before they cause a fire. Your system should watch current and heat, rank each circuit’s risk, explain the warning and leave any power cut to a person.

The system should be capable of:

• Monitor current and temperature on several circuits.

• Detect overload, loose connections and arcing patterns.

• Show a risk score with reasons.

• Send graded alerts and log them.

• Cut power only after human confirmation.

• Work without internet using simulated or low-voltage setups.

The solution should move beyond devices that react only after a fault and warn while there is still time to act.

EXPECTED OUTCOME:

An early warning system that helps prevent electrical fires without unsafe automatic cut-offs.`,
  },
  {
    code: 'PS-13', title: 'Scam and Account Takeover Shield',
    domain: 'Cybersecurity & Digital Trust', track: 'Track 03',
    category: 'HackIT Originals', contributor: 'HackIT 5.0 Team',
    suggestedDomain: false,
    description: `A fake message can steal a password or OTP, and the stolen login then looks normal. Ordinary users and small organisations often notice too late.

Develop a protection system that checks suspicious messages and detects unusual logins that may follow.

The system should be capable of:

• Label messages as likely scam, looks safe or not sure, with reasons.

• Handle Tamil, English and Tanglish.

• Learn each user’s normal login time, place and device.

• Show login risk with reasons and group related events.

• Allow for real travel and new devices.

• Suggest a safe next step without locking accounts automatically.

The solution should move beyond keyword blocking and fixed login rules.

EXPECTED OUTCOME:

Early, explainable protection from scams and account theft.`,
  },
  {
    code: 'PS-14', title: 'Fix This First: Small-Office Security Auditor',
    domain: 'Cybersecurity & Digital Trust', track: 'Track 03',
    category: 'HackIT Originals', contributor: 'HackIT 5.0 Team',
    suggestedDomain: false,
    description: `Small offices often have unsafe settings and many known weaknesses, but little time or expertise to fix them.

Develop an auditor that finds misconfigurations and vulnerabilities and turns them into a ranked, practical fix plan.

The system should be capable of:

• Read setting files, asset lists and vulnerability findings.

• Detect common misconfigurations.

• Rank by active attacks, exposure, damage and importance.

• Build a weekly fix plan within limited time.

• Give fix steps or workarounds in Tamil and English.

• Say “not sure” when data is missing, without scanning live networks.

The solution should move beyond long checklists and severity scores alone.

EXPECTED OUTCOME:

A short security plan that reduces the biggest risks first.`,
  },
  {
    code: 'PS-15', title: 'One Story, Not 500 Alerts',
    domain: 'Cybersecurity & Digital Trust', track: 'Track 03',
    category: 'HackIT Originals', contributor: 'HackIT 5.0 Team',
    suggestedDomain: false,
    description: `Real attacks happen in small steps that are easy to miss. Security tools raise far more alerts than a small team can read. The important connection between events is easily lost.

Join scattered security alerts into a few clear attack stories with a timeline and next steps. Your system should link related events, show the evidence and confidence level, and say “unknown” when it is not sure.

The system should be capable of:

• Combine network, login and device alerts.

• Group related alerts into a timeline.

• Label attack stages with reasons.

• Show confidence and evidence.

• Mark unfamiliar patterns as unknown.

• Suggest next steps without automatic blocking.

The solution should move beyond alert-by-alert review and admit when a pattern is unknown.

EXPECTED OUTCOME:

An incident analysis platform that turns alert noise into clear, reviewable stories.`,
  },
    {
    code: 'PS-16', title: 'EV Charger Reliability Predictor',
    domain: 'Smart Mobility & Urban Systems', track: 'Track 04',
    category: 'HackIT Originals', contributor: 'HackIT 5.0 Team',
    suggestedDomain: false,
    description: `Drivers often reach chargers that are broken or busy. A listed charger may be offline, occupied or slower than expected. This causes lost time, range anxiety and lost income for fleets.

Predict whether an EV charger will work and how long the wait will be, and plan a backup stop. Your system should learn from past charging records and driver reports, show how sure it is and explain each recommended stop.

The system should be capable of:

• Predict whether a charger will work, the wait and charging power.

• Plan trips by reliability and battery level.

• Add a backup stop when needed.

• Use driver reports.

• Explain recommendations and show uncertainty.

The solution should move beyond a map of charger locations and predict what the driver will find.

EXPECTED OUTCOME:

A reliable trip planner that reduces failed charging stops and waiting time.`,
  },
  {
    code: 'PS-17', title: 'City Delivery Planner',
    domain: 'Smart Mobility & Urban Systems', track: 'Track 04',
    category: 'HackIT Originals', contributor: 'HackIT 5.0 Team',
    suggestedDomain: false,
    description: `Goods vehicles face fines and delays when entry rules are missed. Rules differ by zone, vehicle and time, and often exist only as notices. Poor planning leads to fines, idle vehicles and late deliveries.

Plan delivery routes that follow city entry timings and update them when delays or road closures happen. Your system should manage several vehicles and stops, warn the dispatcher before a rule is broken and explain each change.

The system should be capable of:

• Store city zone and timing rules.

• Plan routes for multiple vehicles and stops.

• Warn of rule violations before dispatch.

• Re-plan after delays or closures.

• Provide dispatcher and driver views in Tamil and English.

The solution should move beyond static route planning and adapt as the day changes.

EXPECTED OUTCOME:

A delivery planner that follows city rules and keeps operations on schedule.`,
  },
  {
    code: 'PS-18', title: 'Road Near-Miss Mapper',
    domain: 'Smart Mobility & Urban Systems', track: 'Track 04',
    category: 'HackIT Originals', contributor: 'HackIT 5.0 Team',
    suggestedDomain: false,
    description: `Dangerous spots are often noticed only after a crash. Near misses happen far more often than crashes but are rarely recorded. People will not share trip data if it exposes where they go.

Use phone sensors to find risky road spots from sudden braking or swerving, without revealing anyone’s trips. Your system should process events on the phone, combine reports from many riders and give city officials a ranked list.

The system should be capable of:

• Detect hard braking and swerving on the phone.

• Classify routine events and possible hazards.

• Show hotspots only after several independent reports.

• Rank locations for civic officials.

• Never upload raw trips.

The solution should move beyond waiting for crash records while protecting privacy by design.

EXPECTED OUTCOME:

A road safety map that helps cities fix dangerous places before more people are harmed.`,
  },
  {
    code: 'PS-19', title: 'Smart ICU Alarms',
    domain: 'HealthTech & Assistive Technology', track: 'Track 05',
    category: 'HackIT Originals', contributor: 'HackIT 5.0 Team',
    suggestedDomain: false,
    description: `Too many false alarms can make nurses miss important ones. Many monitor alarms need no action, and staff can become used to the noise. This may delay the response to a real emergency.

Reduce unnecessary ICU alarms and rank the urgent ones for nurses, while never hiding life-threatening events. Your system should combine patient readings, show a short reason for each alert and record every alarm it holds back.

The system should be capable of:

• Stream vital signs and device alarms for at least 4 simulated beds.

• Label alarms as actionable, false or advisory.

• Show a ranked nurse queue with reasons.

• Never suppress life-threatening events.

• Log held alarms and allow nurse override.

The solution should move beyond separate device thresholds while keeping a fixed safety floor.

EXPECTED OUTCOME:

A smarter alarm system that helps nurses focus on patients who need urgent care.`,
  },
  {
    code: 'PS-20', title: 'Voice Without Barriers',
    domain: 'HealthTech & Assistive Technology', track: 'Track 05',
    category: 'HackIT Originals', contributor: 'HackIT 5.0 Team',
    suggestedDomain: false,
    description: `Common voice assistants often fail for people with speech difficulties. Slurred or strained speech varies greatly from person to person, and Tamil data is very limited. Users often depend on a caregiver to be understood.

Understand unclear speech in Tamil and English and speak it clearly, asking the user to confirm when unsure. Your system should learn personal phrases from a few recordings, keep voice data on the device and help call for assistance.

The system should be capable of:

• Recognise 30 to 100 personal phrases.

• Learn new phrases from a few recordings.

• Show choices for confirmation when unsure.

• Speak the result and support call or SOS.

• Let caregivers manage phrases, and work offline.

The solution should move beyond general voice assistants and adapt to each user.

EXPECTED OUTCOME:

A personal speech aid that helps users communicate more independently and safely.`,
  },
  {
    code: 'PS-21', title: 'Accessible Hospital Navigation',
    domain: 'HealthTech & Assistive Technology', track: 'Track 05',
    category: 'HackIT Originals', contributor: 'HackIT 5.0 Team',
    suggestedDomain: false,
    description: `Indoor signs and maps are hard for many patients to use. Patients often depend on others to find a lab or ward. Ordinary maps ignore stairs, narrow doors and broken lifts.

Guide blind, elderly and wheelchair users inside hospitals with safe routes and voice directions. Your system should avoid stairs or hazards as needed, change the route when a lift fails and offer a help button.

The system should be capable of:

• Accept the destination by voice in Tamil or English.

• Plan routes for blind, wheelchair and elderly users.

• Give audio or vibration directions.

• Reroute when lifts or corridors are closed.

• Provide a help button and work offline.

The solution should move beyond shortest-path maps and plan around each person’s needs.

EXPECTED OUTCOME:

An accessible navigation guide that helps patients reach places safely and with dignity.`,
  },
  {
    code: 'PS-22', title: 'Smart Energy Manager',
    domain: 'AgriTech, Climate & Sustainable Innovation', track: 'Track 07',
    category: 'HackIT Originals', contributor: 'HackIT 5.0 Team',
    suggestedDomain: false,
    description: `Institutions, homes and small units waste electricity, lose essential backup during power cuts and struggle to prove that energy-saving work has paid off.

Develop an energy platform that finds waste, plans battery backup during power cuts and verifies real savings.

The system should be capable of:

• Read power use, timetables, weather and production data.

• Flag waste in unused rooms with estimated cost.

• Estimate backup time and power cut length.

• Decide which loads to keep on, never switching off medical loads.

• Compare actual use with expected use and show savings with an uncertainty range.

• Say when savings cannot be verified.

The solution should move beyond simple consumption charts and bill comparisons.

EXPECTED OUTCOME:

One platform that cuts waste, protects essential loads and gives trusted savings figures.`,
  },
  {
    code: 'PS-23', title: 'Explainable Financial Decision Assistant',
    domain: 'FinTech & Digital Finance', track: 'Track 06',
    category: 'HackIT Originals', contributor: 'HackIT 5.0 Team',
    suggestedDomain: false,
    description: `Borrowers, investors and small businesses make money decisions with unclear information, such as hidden loan fees, confusing price moves and sudden cash shortages.

Develop one assistant with three connected tools: loan comparison, stock movement explanation and cash-flow forecasting for small businesses.

The system should be capable of:

• Compare loan offers by true cost and affordability.

• Separate market movement from company news and cite sources.

• Forecast 30 days of cash and warn of shortfalls.

• Explain every result in Tamil and English.

• Show confidence and say “not sure” when data is weak.

• State that results are not financial or investment advice.

The solution should move beyond separate calculators and unsupported predictions.

EXPECTED OUTCOME:

A clear, trustworthy assistant for everyday financial decisions.`,
  },
  {
    code: 'PS-24', title: 'RevenueOS: Sales-to-Payment Platform',
    domain: 'Open Innovation', track: 'Track to be confirmed',
    category: 'Partner Challenges', contributor: 'OneSash',
    suggestedDomain: true,
    description: `Sales, approvals, stock and billing are often kept in separate tools. Teams copy information between tools and wait for approvals by email. This causes lost margin, delayed orders and billing errors.

Manage a business sale from first enquiry to payment in one system, including discount approvals, stock and invoices. Your system should route large discounts to a manager, avoid selling the same stock twice and let customers review quotes.

The system should be capable of:

• Manage leads, quotations, orders, invoices and payments.

• Send large discounts for approval.

• Manage warehouse stock without double selling.

• Provide a customer portal.

• Keep an audit trail and alert on delays or overdue bills.

The solution should move beyond disconnected tools and enforce business rules automatically.

EXPECTED OUTCOME:

A unified sales platform that makes every deal controlled and traceable.`,
  },
  {
    code: 'PS-25', title: 'Secure Code Execution System',
    domain: 'Open Innovation', track: 'Track to be confirmed',
    category: 'Partner Challenges', contributor: 'Aperture Intelligence Pvt. Ltd.',
    suggestedDomain: true,
    description: `Test takers may submit unsafe code at the same time. Submitted code can be faulty or harmful, and many candidates may run it at once. Weak isolation can put tests and data at risk.

Safely run and score code from many test takers at once, in several programming languages. Your system should isolate every run, limit time and memory, recover from failures and prevent access to other people’s data.

The system should be capable of:

• Run code in isolated sandboxes.

• Support multiple languages and simultaneous submissions.

• Limit time and memory.

• Handle errors and timeouts safely.

• Protect tests and candidate data.

The solution should move beyond simply running code and contain every submission safely.

EXPECTED OUTCOME:

A secure execution service that scores code reliably during large assessments.`,
  },
  {
    code: 'PS-26', title: 'Multi-Organisation Assessment Platform',
    domain: 'Open Innovation', track: 'Track to be confirmed',
    category: 'Partner Challenges', contributor: 'Aperture Intelligence Pvt. Ltd.',
    suggestedDomain: true,
    description: `Each organisation needs its own users, tests and reports. Colleges and companies need shared software but must never see each other’s data. Heavy exam traffic can also cause failures.

Let many colleges or companies run online tests on one platform while keeping their data separate. Your system should control who sees what, prevent duplicate submissions and stay reliable when many people take tests together.

The system should be capable of:

• Keep each organisation’s data separate.

• Give access by user role.

• Manage assessments and many active candidates.

• Prevent duplicate submissions.

• Track results and recover from failures.

The solution should move beyond a single-organisation test app and remain reliable under load.

EXPECTED OUTCOME:

A scalable assessment platform with private, well-controlled space for every organisation.`,
  },
  {
    code: 'PS-27', title: 'Data Migration Checker',
    domain: 'Open Innovation', track: 'Track to be confirmed',
    category: 'Alumni Edge', contributor: 'Sasi Kala C (Alumnus)',
    suggestedDomain: true,
    description: `Checking large datasets by hand is slow and error-prone. Records may be lost, duplicated or changed while moving between systems. Manual checking cannot cover large datasets reliably.

Compare old and new data after a system move, and report anything missing or changed. Your tool should read CSV and Excel files, find duplicates and mismatches, and show a clear pass or fail report.

The system should be capable of:

• Accept CSV and Excel files.

• Map and compare fields between old and new data.

• Find missing, duplicate and mismatched records.

• Validate formats and business rules.

• Show pass or fail, export errors and keep run history.

The solution should move beyond row counts and explain exactly what differs.

EXPECTED OUTCOME:

A validation tool that proves migrated data is complete and accurate.`,
  },
  {
    code: 'PS-28', title: 'Answers With Proof',
    domain: 'AI & Intelligent Systems', track: 'Track 01',
    category: 'Partner Challenges', contributor: 'UpCheck Technologies Pvt Ltd',
    suggestedDomain: false,
    description: `AI answers without a source must be checked by hand. Staff must search policy documents to verify fluent answers. An unsupported answer can lead to costly decisions.

Build a question-answering system over company documents that cites its source or says it cannot answer.

The system should be capable of:

• Search documents by keywords and meaning.

• Rerank passages and cite them.

• Check that the source supports the answer.

• Abstain with a reason when support is weak.

• Report supported answers against a simple top-k search baseline.

The solution should move beyond plain document search and refuse to guess.

EXPECTED OUTCOME:

A trusted document assistant whose answers can be checked at the source.`,
  },
  {
    code: 'PS-29', title: 'Answers That Join Correctly',
    domain: 'AI & Intelligent Systems', track: 'Track 01',
    category: 'Partner Challenges', contributor: 'UpCheck Technologies Pvt Ltd',
    suggestedDomain: false,
    description: `AI can combine business data wrongly when definitions differ. The same business term may mean different things across tables. A confident answer can therefore be completely wrong.

Build a typed data layer that checks how tables can be joined before answering a business question.

The system should be capable of:

• Map each question to defined business terms.

• Block invalid joins and abstain.

• Run the query on the data.

• Show the join path with every answer.

• Measure join-correct answers against plain text-to-SQL.

The solution should move beyond direct text-to-SQL and check meaning before running a query.

EXPECTED OUTCOME:

A governed data assistant that gives correct and traceable business answers.`,
  },
  {
    code: 'PS-30', title: 'More AI in 16 GB',
    domain: 'AI & Intelligent Systems', track: 'Track 01',
    category: 'Partner Challenges', contributor: 'UpCheck Technologies Pvt Ltd',
    suggestedDomain: false,
    description: `Model weights and working memory must share limited GPU memory. A 16 GB GPU limits model size, context length and batch size. Teams need measurements to know whether a change truly helps.

Modify a small language model to run more efficiently on one 16 GB T4 GPU while keeping its quality.

The system should be capable of:

• Start from the given baseline model.

• Make and record changes to attention, memory cache or layers.

• Test each change separately.

• Compare on the same held-out data.

• Report speed, memory use and quality retained.

The solution should move beyond untested model changes and prove each improvement.

EXPECTED OUTCOME:

An efficient model that does more within limited hardware while keeping quality.`,
  },
    {
    code: 'PS-31', title: 'Cheaper AI Serving',
    domain: 'AI & Intelligent Systems', track: 'Track 01',
    category: 'Partner Challenges', contributor: 'UpCheck Technologies Pvt Ltd',
    suggestedDomain: false,
    description: `Idle or poorly used GPUs make AI costly. Companies pay for reserved GPUs even when they produce little output. Better serving can lower cost without buying more hardware.

Tune how a model is served so that it produces more output for each unit of GPU energy.

The system should be capable of:

• Serve a 4-bit model with batching and cache management.

• Measure generated tokens and GPU energy.

• Report tokens per joule.

• Compare with FP16 serving at batch size one.

• Check that output quality is maintained.

The solution should move beyond default settings and measure energy and output.

EXPECTED OUTCOME:

A measured serving setup that delivers more useful output at lower cost.`,
  },
  {
    code: 'PS-32', title: 'Safe AI Agents',
    domain: 'AI & Intelligent Systems', track: 'Track 01',
    category: 'Partner Challenges', contributor: 'UpCheck Technologies Pvt Ltd',
    suggestedDomain: false,
    description: `Companies cannot safely give AI unlimited power to change data. An agent with unlimited access can make harmful or repeated changes. Companies need control and proof before trusting it.

Build an AI agent that checks every tool call before running it and keeps a replayable record.

The system should be capable of:

• Validate tool inputs and preconditions.

• Limit the number of calls.

• Require approval for actions that change data.

• Repair once or abstain on a rejected call.

• Log every step and replay it to verify results.

The solution should move beyond free-form agent loops and check actions before they happen.

EXPECTED OUTCOME:

A bounded agent that completes tasks safely and leaves a verifiable record.`,
  },
  {
    code: 'PS-33', title: 'Release Safety Gate',
    domain: 'AI & Intelligent Systems', track: 'Track 01',
    category: 'Partner Challenges', contributor: 'UpCheck Technologies Pvt Ltd',
    suggestedDomain: false,
    description: `One average score can hide serious AI failures. Average accuracy can hide questions the system should never answer. Incoming data can also change before anyone notices.

Build an automated test that blocks an AI release when answer errors are too high or incoming data has changed.

The system should be capable of:

• Allow the model to abstain.

• Measure errors on answered questions at 70% coverage.

• Detect changes in incoming data.

• Block the release when a check fails.

• Compare with answering every question with no gate.

The solution should move beyond after-release reports and stop problems before deployment.

EXPECTED OUTCOME:

An automated release gate that lets teams deploy AI with greater confidence.`,
  },
];

type PathwayFilter = 'all' | 'originals' | 'industry' | 'open';

interface ParsedBrief {
  theProblem: string;
  whoFacesIt: string;
  whatToBuildIntro: string;
  capabilities: string[];
  moveBeyond: string;
  expectedOutcome: string;
}

const OPEN_INNOVATION_SELECTION: ProblemStatement = {
  code: 'OPEN-INNOVATION',
  title: 'Open Innovation',
  domain: 'Open Innovation',
  track: 'Open Innovation',
  category: 'Open Innovation',
  contributor: 'Participant-proposed',
  suggestedDomain: false,
  description:
    'Bring a problem you have identified yourself and propose your own solution. There is no predefined problem statement in this pathway. Explain who experiences the problem, why it matters, and how your solution could create measurable impact.',
};

const ALL_PROBLEMS: ProblemStatement[] = [
  ...PROBLEM_STATEMENTS,
  OPEN_INNOVATION_SELECTION,
];

const ORIGINALS_COUNT = PROBLEM_STATEMENTS.filter(
  (ps) => ps.category === 'HackIT Originals'
).length;

const INDUSTRY_COUNT = PROBLEM_STATEMENTS.filter(
  (ps) =>
    ps.category === 'Partner Challenges' || ps.category === 'Alumni Edge'
).length;

const ALL_DOMAINS: string[] = Array.from(
  new Set(ALL_PROBLEMS.map((ps) => ps.domain))
);

const PATHWAY_OPTIONS: Array<{
  id: PathwayFilter;
  label: string;
  count: number;
}> = [
  { id: 'all', label: 'All', count: ALL_PROBLEMS.length },
  { id: 'originals', label: 'Hackit Originals', count: ORIGINALS_COUNT },
  { id: 'industry', label: 'Industry Frontiers', count: INDUSTRY_COUNT },
  { id: 'open', label: 'Open Innovation', count: 1 },
];

const displayNumber = (code: string) =>
  code === 'OPEN-INNOVATION' ? 'OPEN' : code;

const getPathwayLabel = (category: string) => {
  if (category === 'HackIT Originals') return 'Hackit Originals';
  if (category === 'Partner Challenges') return 'Industry Partner';
  if (category === 'Alumni Edge') return 'Alumni Edge';
  return 'Open Innovation';
};

const matchesPathway = (ps: ProblemStatement, pathway: PathwayFilter) => {
  if (pathway === 'all') return true;
  if (pathway === 'originals') return ps.category === 'HackIT Originals';
  if (pathway === 'industry') {
    return (
      ps.category === 'Partner Challenges' || ps.category === 'Alumni Edge'
    );
  }
  return ps.category === 'Open Innovation';
};

const parseBrief = (ps: ProblemStatement): ParsedBrief => {
  if (ps.code === 'OPEN-INNOVATION') {
    return {
      theProblem:
        'Bring a problem you have identified yourself and propose your own solution. There is no predefined problem statement in this pathway.',
      whoFacesIt: '[TO BE ADDED]',
      whatToBuildIntro:
        'Explain who experiences the problem, why it matters, and how your solution could create measurable impact.',
      capabilities: [],
      moveBeyond: '',
      expectedOutcome: '',
    };
  }

  const paragraphs = (ps.description ?? '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const theProblem = paragraphs[0] ?? '[TO BE ADDED]';
  const capableIdx = paragraphs.findIndex((p) =>
    p.toLowerCase().includes('capable of')
  );
  const moveIdx = paragraphs.findIndex((p) =>
    p.toLowerCase().startsWith('the solution should move beyond')
  );
  const outcomeIdx = paragraphs.findIndex((p) =>
    p.toUpperCase().startsWith('EXPECTED OUTCOME')
  );

  const whatToBuildIntro =
    capableIdx > 1
      ? paragraphs.slice(1, capableIdx).join(' ')
      : (paragraphs[1] ?? '');

  const bulletStart = capableIdx >= 0 ? capableIdx + 1 : 2;
  const bulletEnd =
    moveIdx >= 0 ? moveIdx : outcomeIdx >= 0 ? outcomeIdx : paragraphs.length;

  const capabilities = paragraphs
    .slice(bulletStart, bulletEnd)
    .flatMap((block) => block.split(/\r?\n/))
    .map((line) => line.trim())
    .filter((line) => line.startsWith('•'))
    .map((line) => line.replace(/^•\s*/, ''));

  const moveBeyond = moveIdx >= 0 ? paragraphs[moveIdx] : '';
  const expectedOutcome =
    outcomeIdx >= 0 ? paragraphs.slice(outcomeIdx + 1).join(' ') : '';

  return {
    theProblem,
    whoFacesIt: '[TO BE ADDED]',
    whatToBuildIntro,
    capabilities,
    moveBeyond,
    expectedOutcome,
  };
};

const getOneLineSummary = (ps: ProblemStatement): string => {
  const firstPara = (ps.description ?? '').split(/\n\s*\n/)[0]?.trim() ?? '';
  const firstSentenceMatch = firstPara.match(/^[^.!?]+[.!?]/);
  return firstSentenceMatch ? firstSentenceMatch[0].trim() : firstPara;
};

const buildShareUrl = (code: string) => {
  if (typeof window === 'undefined') {
    return `?ps=${encodeURIComponent(code)}#problem-statements`;
  }
  const url = new URL(window.location.href);
  url.searchParams.set('ps', code);
  url.hash = 'problem-statements';
  return url.toString();
};

const copyTextToClipboard = async (text: string): Promise<boolean> => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
};

interface BriefSheetProps {
  problem: ProblemStatement;
  isChosen: boolean;
  copiedCode: string | null;
  onCopyLink: (code: string) => void;
  onChoose: (ps: ProblemStatement) => void;
  onContinue: () => void;
  headingId?: string;
}

const BriefSheet: React.FC<BriefSheetProps> = ({
  problem,
  isChosen,
  copiedCode,
  onCopyLink,
  onChoose,
  onContinue,
  headingId,
}) => {
  const brief = useMemo(() => parseBrief(problem), [problem]);
  const isCopied = copiedCode === problem.code;
  const sharePath = `?ps=${problem.code}#problem-statements`;

  return (
    <article className="flex h-full flex-col bg-[#E9DFC8] text-[#17120E]">
      {/* Scrollable dossier content */}
      <div className="flex-1 overflow-y-auto p-5 sm:px-6 sm:py-5">
        {/* Top index metadata bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#17120E] pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-block bg-[#17120E] px-2.5 py-1 text-xs font-semibold tabular-nums text-[#C8932F]">
              {displayNumber(problem.code)}
            </span>
            <span className="inline-block border border-[#17120E] bg-[#C8932F] px-2.5 py-1 text-xs font-semibold text-[#17120E]">
              {getPathwayLabel(problem.category)}
            </span>
            <span className="text-sm font-medium text-[#17120E]">
              {problem.domain}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onCopyLink(problem.code)}
            className="inline-flex items-center gap-1.5 border border-[#17120E] bg-[#E9DFC8] px-3 py-1.5 text-xs font-semibold text-[#17120E] transition-colors hover:bg-[#17120E] hover:text-[#E9DFC8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8201A]"
            aria-label={`Copy shareable link for ${problem.title}`}
          >
            {isCopied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Link copied</span>
              </>
            ) : (
              <>
                <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy link</span>
              </>
            )}
          </button>
        </div>

        {/* Title & permalink reference */}
        <div className="border-b border-[#17120E]/25 py-3.5">
          <h3
            id={headingId}
            className="script-library-heading text-3xl leading-[1.08] text-[#17120E] sm:text-4xl"
          >
            {problem.title}
          </h3>
          <p className="mt-1.5 break-all text-xs font-medium text-[#17120E]/80">
            Shareable link:{' '}
            <a
              href={sharePath}
              onClick={(e) => {
                e.preventDefault();
                onCopyLink(problem.code);
              }}
              className="font-semibold underline decoration-[#A8201A] underline-offset-2 hover:text-[#A8201A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8201A]"
            >
              {sharePath}
            </a>
          </p>
        </div>

        {/* Brief sections */}
        <div className="divide-y divide-[#17120E]/20">
          <div className="py-3.5">
            <h4 className="script-library-heading text-lg text-[#A8201A]">
              The problem
            </h4>
            <p className="mt-1.5 max-w-[65ch] text-sm leading-6 text-[#17120E] sm:text-base sm:leading-7">
              {brief.theProblem}
            </p>
          </div>

          <div className="py-3.5">
            <h4 className="script-library-heading text-lg text-[#A8201A]">
              Who faces it
            </h4>
            <p className="mt-1.5 inline-block border border-[#17120E] bg-[#C8932F] px-2.5 py-0.5 text-xs font-bold text-[#17120E]">
              {brief.whoFacesIt}
            </p>
          </div>

          <div className="py-3.5">
            <h4 className="script-library-heading text-lg text-[#A8201A]">
              What to build
            </h4>
            {brief.whatToBuildIntro && (
              <p className="mt-1.5 max-w-[65ch] text-sm leading-6 text-[#17120E] sm:text-base sm:leading-7">
                {brief.whatToBuildIntro}
              </p>
            )}

            {brief.capabilities.length > 0 && (
              <ul className="mt-4 max-w-[65ch] space-y-2 border-l-2 border-[#17120E] pl-4">
                {brief.capabilities.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-6 text-[#17120E] sm:text-base"
                  >
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#A8201A]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {brief.moveBeyond && (
              <p className="mt-4 max-w-[65ch] border-l-4 border-[#C8932F] bg-[#17120E] px-4 py-3 text-sm leading-6 text-[#E9DFC8]">
                {brief.moveBeyond}
              </p>
            )}

            {brief.expectedOutcome && (
              <div className="mt-4 max-w-[65ch] border border-[#17120E] p-4">
                <p className="text-xs font-bold text-[#A8201A]">
                  Expected outcome
                </p>
                <p className="mt-1 text-sm leading-6 text-[#17120E] sm:text-base">
                  {brief.expectedOutcome}
                </p>
              </div>
            )}
          </div>

          <div className="py-3.5">
            <h4 className="script-library-heading text-lg text-[#A8201A]">
              Contributed by
            </h4>
            <p className="mt-1.5 text-sm font-semibold text-[#17120E] sm:text-base">
              {problem.contributor}
            </p>
          </div>
        </div>
      </div>

      {/* Action footer */}
      <div className="border-t-2 border-[#17120E] bg-[#E9DFC8] px-5 py-3.5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onChoose(problem)}
              className={
                isChosen
                  ? 'inline-flex items-center gap-2 border-2 border-[#17120E] bg-[#17120E] px-5 py-2.5 text-sm font-semibold text-[#C8932F] transition-colors hover:bg-[#A8201A] hover:text-[#E9DFC8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8201A]'
                  : 'inline-flex items-center gap-2 border-2 border-[#17120E] bg-[#A8201A] px-5 py-2.5 text-sm font-semibold text-[#E9DFC8] transition-colors hover:bg-[#17120E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17120E]'
              }
            >
              {isChosen ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Chosen for your team</span>
                </>
              ) : (
                <span>Choose this problem</span>
              )}
            </button>

            {isChosen && (
              <button
                type="button"
                onClick={onContinue}
                className="inline-flex items-center border-2 border-[#17120E] bg-[#C8932F] px-4 py-2.5 text-sm font-semibold text-[#17120E] transition-colors hover:bg-[#17120E] hover:text-[#E9DFC8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8201A]"
              >
                Continue to registration
              </button>
            )}
          </div>

          <p className="text-xs font-medium text-[#17120E]/85" role="status">
            {isCopied
              ? 'Shareable link copied to clipboard.'
              : isChosen
                ? `Selected: ${displayNumber(problem.code)}`
                : 'Select this script for registration.'}
          </p>
        </div>
      </div>
    </article>
  );
};

export const ProblemStatementsArena: React.FC<
  ProblemStatementsArenaProps
> = ({ onSelectProblem, selectedCode: controlledCode, onContinue }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [pathway, setPathway] = useState<PathwayFilter>('all');
  const [domainFilter, setDomainFilter] = useState<string>('all');
  const [activeCode, setActiveCode] = useState<string>(ALL_PROBLEMS[0].code);
  const [internalSelected, setInternalSelected] = useState<string | null>(null);
  const [mobileBriefOpen, setMobileBriefOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const rowRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const mobileBackBtnRef = useRef<HTMLButtonElement | null>(null);
  const savedScrollYRef = useRef<number>(0);
  const lastOpenedCodeRef = useRef<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const chosenCode = controlledCode ?? internalSelected;

  // Read shareable ?ps= query parameter on initial load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramCode = params.get('ps');
    if (!paramCode) return;

    const match = ALL_PROBLEMS.find(
      (ps) => ps.code.toLowerCase() === paramCode.trim().toLowerCase()
    );
    if (!match) return;

    setActiveCode(match.code);
    setPathway('all');
    setDomainFilter('all');
    setSearchQuery('');

    window.setTimeout(() => {
      sectionRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, 50);

    if (window.matchMedia('(max-width: 1023px)').matches) {
      savedScrollYRef.current = window.scrollY;
      lastOpenedCodeRef.current = match.code;
      setMobileBriefOpen(true);
    }
  }, []);

  // Lock body scroll & manage Escape/focus when mobile brief is open
  useEffect(() => {
    if (!mobileBriefOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    mobileBackBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMobileBrief();
      }
    };

    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileBriefOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    mediaQuery.addEventListener?.('change', handleViewportChange);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      mediaQuery.removeEventListener?.('change', handleViewportChange);
    };
  }, [mobileBriefOpen]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const filteredProblems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return ALL_PROBLEMS.filter((ps) => {
      if (!matchesPathway(ps, pathway)) return false;
      if (domainFilter !== 'all' && ps.domain !== domainFilter) return false;
      if (!query) return true;

      const haystack = [
        ps.code,
        displayNumber(ps.code),
        ps.title,
        ps.domain,
        ps.contributor,
        getPathwayLabel(ps.category),
        ps.description,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [searchQuery, pathway, domainFilter]);

  const activeProblem = useMemo(() => {
    if (filteredProblems.length === 0) return null;
    return (
      filteredProblems.find((ps) => ps.code === activeCode) ??
      filteredProblems[0]
    );
  }, [filteredProblems, activeCode]);

  const hasActiveFilters =
    searchQuery.trim() !== '' || pathway !== 'all' || domainFilter !== 'all';

  const syncUrlWithProblem = (code: string) => {
    try {
      const nextUrl = buildShareUrl(code);
      window.history.replaceState(null, '', nextUrl);
    } catch {
      // Ignore history errors in restricted environments
    }
  };

  const openProblem = (ps: ProblemStatement, openOverlayIfMobile: boolean) => {
    setActiveCode(ps.code);
    syncUrlWithProblem(ps.code);

    if (
      openOverlayIfMobile &&
      window.matchMedia('(max-width: 1023px)').matches
    ) {
      savedScrollYRef.current = window.scrollY;
      lastOpenedCodeRef.current = ps.code;
      setMobileBriefOpen(true);
    }
  };

  const closeMobileBrief = () => {
    setMobileBriefOpen(false);
    const restoreY = savedScrollYRef.current;
    const restoreCode = lastOpenedCodeRef.current;

    window.requestAnimationFrame(() => {
      window.scrollTo({ top: restoreY, behavior: 'auto' });
      if (restoreCode) {
        rowRefs.current[restoreCode]?.focus({ preventScroll: true });
      }
    });
  };

  const handleListKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = -1;
    if (event.key === 'ArrowDown') {
      nextIndex = Math.min(filteredProblems.length - 1, index + 1);
    } else if (event.key === 'ArrowUp') {
      nextIndex = Math.max(0, index - 1);
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = filteredProblems.length - 1;
    }

    if (nextIndex >= 0 && nextIndex !== index) {
      event.preventDefault();
      const target = filteredProblems[nextIndex];
      if (!target) return;
      setActiveCode(target.code);
      syncUrlWithProblem(target.code);
      rowRefs.current[target.code]?.focus();
    }
  };

  const handleCopyLink = async (code: string) => {
    const shareUrl = buildShareUrl(code);
    syncUrlWithProblem(code);
    const ok = await copyTextToClipboard(shareUrl);
    if (ok) {
      setCopiedCode(code);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedCode(null);
      }, 2500);
    }
  };

  const handleChooseProblem = (ps: ProblemStatement) => {
    setInternalSelected(ps.code);
    syncUrlWithProblem(ps.code);
    onSelectProblem?.(ps);
  };

  const handleContinue = () => {
    if (mobileBriefOpen) {
      setMobileBriefOpen(false);
      document.body.style.overflow = '';
    }
    if (onContinue) {
      onContinue();
    } else {
      document.getElementById('register')?.scrollIntoView({
        behavior: 'smooth',
      });
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setPathway('all');
    setDomainFilter('all');
  };

  const chosenProblem = chosenCode
    ? (ALL_PROBLEMS.find((ps) => ps.code === chosenCode) ?? null)
    : null;

  return (
    <section
      ref={sectionRef}
      id="problem-statements"
      aria-labelledby="script-library-title"
      className="script-library-body w-full border-y-4 border-[#17120E] bg-[#E9DFC8] text-[#17120E]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
        {/* Masthead */}
        <header className="flex flex-col gap-3 border-b-2 border-[#17120E] pb-3.5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-block bg-[#A8201A] px-2.5 py-0.5 text-xs font-semibold text-[#E9DFC8]">
              Script Library · Hackit 5.0
            </p>
            <h2
              id="script-library-title"
              className="script-library-heading mt-1.5 text-4xl leading-[1.02] text-[#17120E] sm:text-5xl"
            >
              Problem Statements Arena
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {chosenProblem ? (
              <div className="flex flex-wrap items-center gap-2 border-2 border-[#17120E] bg-[#17120E] px-3 py-2 text-xs font-semibold text-[#E9DFC8]">
                <span className="text-[#C8932F]">
                  Chosen: {displayNumber(chosenProblem.code)}
                </span>
                <span className="hidden sm:inline">— {chosenProblem.title}</span>
              </div>
            ) : (
              <p className="text-sm font-medium text-[#17120E]/85">
                {ALL_PROBLEMS.length} scripts indexed · Choose one for your team
              </p>
            )}
          </div>
        </header>

        {/* Top controls: search, domain select, pathway tabs */}
        <div className="border-b-2 border-[#17120E] py-3">
          <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_300px]">
            {/* Search box */}
            <div className="relative">
              <label htmlFor="script-search" className="sr-only">
                Search problem statements
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#17120E]"
                aria-hidden="true"
              />
              <input
                id="script-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by number, title, domain, contributor or keyword"
                className="w-full border-2 border-[#17120E] bg-[#E9DFC8] py-2.5 pl-10 pr-10 text-sm font-medium text-[#17120E] placeholder:text-[#17120E]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8201A]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#17120E] hover:text-[#A8201A] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#A8201A]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Domain filter */}
            <div>
              <label htmlFor="script-domain-filter" className="sr-only">
                Filter by domain
              </label>
              <select
                id="script-domain-filter"
                value={domainFilter}
                onChange={(e) => setDomainFilter(e.target.value)}
                className="w-full border-2 border-[#17120E] bg-[#E9DFC8] px-3 py-2.5 text-sm font-semibold text-[#17120E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8201A]"
              >
                <option value="all">All domains</option>
                {ALL_DOMAINS.map((domain) => (
                  <option key={domain} value={domain}>
                    {domain}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Pathway filter strip */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter by pathway"
            >
              {PATHWAY_OPTIONS.map((opt) => {
                const isActive = pathway === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setPathway(opt.id)}
                    className={
                      isActive
                        ? 'inline-flex items-center gap-2 border-2 border-[#17120E] bg-[#17120E] px-3 py-1.5 text-sm font-semibold text-[#E9DFC8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8201A]'
                        : 'inline-flex items-center gap-2 border-2 border-[#17120E] bg-[#E9DFC8] px-3 py-1.5 text-sm font-semibold text-[#17120E] transition-colors hover:bg-[#C8932F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8201A]'
                    }
                  >
                    <span>{opt.label}</span>
                    <span
                      className={
                        isActive
                          ? 'bg-[#C8932F] px-1.5 py-0.5 text-xs font-bold tabular-nums text-[#17120E]'
                          : 'bg-[#17120E] px-1.5 py-0.5 text-xs font-bold tabular-nums text-[#E9DFC8]'
                      }
                    >
                      {opt.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold tabular-nums text-[#17120E]">
                Showing {filteredProblems.length} of {ALL_PROBLEMS.length}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="border border-[#A8201A] px-2.5 py-1 text-xs font-semibold text-[#A8201A] transition-colors hover:bg-[#A8201A] hover:text-[#E9DFC8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8201A]"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Main single-screen workspace */}
        {filteredProblems.length === 0 ? (
          <div className="mt-6 border-2 border-[#17120E] bg-[#E9DFC8] px-6 py-12 text-center">
            <p className="script-library-heading text-3xl text-[#17120E]">
              No matching scripts found
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#17120E]/85">
              Nothing in the library matches your current search or filter
              combination. Reset the filters to browse all {ALL_PROBLEMS.length}{' '}
              problem statements.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 inline-flex items-center border-2 border-[#17120E] bg-[#A8201A] px-5 py-2.5 text-sm font-semibold text-[#E9DFC8] transition-colors hover:bg-[#17120E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17120E]"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid border-x-2 border-b-2 border-[#17120E] lg:h-[calc(100vh-260px)] lg:min-h-[480px] lg:max-h-[650px] lg:grid-cols-[minmax(320px,42%)_minmax(0,58%)]">
            {/* Left index list */}
            <div
              className="lg:overflow-y-auto lg:border-r-2 lg:border-[#17120E]"
              aria-label="Problem statements list"
            >
              <div className="divide-y divide-[#17120E]/25">
                {filteredProblems.map((ps, index) => {
                  const isActive = activeProblem?.code === ps.code;
                  const isChosen = chosenCode === ps.code;
                  const summary = getOneLineSummary(ps);

                  return (
                    <button
                      key={ps.code}
                      ref={(el) => {
                        rowRefs.current[ps.code] = el;
                      }}
                      type="button"
                      onClick={() => openProblem(ps, true)}
                      onKeyDown={(e) => handleListKeyDown(e, index)}
                      aria-current={isActive ? 'true' : undefined}
                      className={
                        isActive
                          ? 'block w-full border-l-4 border-[#A8201A] bg-[#17120E] px-4 py-4 text-left text-[#E9DFC8] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C8932F]'
                          : 'block w-full border-l-4 border-transparent bg-[#E9DFC8] px-4 py-4 text-left text-[#17120E] transition-colors hover:border-[#C8932F] hover:bg-[#C8932F]/20 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#A8201A]'
                      }
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span
                            className={
                              isActive
                                ? 'text-xs font-bold tabular-nums text-[#C8932F]'
                                : 'text-xs font-bold tabular-nums text-[#A8201A]'
                            }
                          >
                            {displayNumber(ps.code)}
                          </span>
                          <span
                            className={
                              isActive
                                ? 'text-xs font-medium text-[#E9DFC8]/80'
                                : 'text-xs font-medium text-[#17120E]/80'
                            }
                          >
                            {ps.domain}
                          </span>
                        </div>

                        {isChosen && (
                          <span className="shrink-0 bg-[#C8932F] px-1.5 py-0.5 text-xs font-bold text-[#17120E]">
                            Chosen
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-base font-bold leading-snug">
                        {ps.title}
                      </p>

                      <p
                        className={
                          isActive
                            ? 'mt-1 text-xs font-medium text-[#E9DFC8]/80'
                            : 'mt-1 text-xs font-medium text-[#17120E]/80'
                        }
                      >
                        {ps.contributor}
                      </p>

                      <p
                        className={
                          isActive
                            ? 'mt-1.5 line-clamp-1 text-sm text-[#E9DFC8]/90'
                            : 'mt-1.5 line-clamp-1 text-sm text-[#17120E]/85'
                        }
                      >
                        {summary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right desktop brief pane */}
            <div className="hidden h-full overflow-hidden lg:block">
              {activeProblem && (
                <BriefSheet
                  problem={activeProblem}
                  isChosen={chosenCode === activeProblem.code}
                  copiedCode={copiedCode}
                  onCopyLink={handleCopyLink}
                  onChoose={handleChooseProblem}
                  onContinue={handleContinue}
                  headingId="script-desktop-brief-title"
                />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mobile full-screen brief overlay */}
      {mobileBriefOpen && activeProblem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="script-mobile-brief-title"
          className="script-library-body fixed inset-0 z-50 flex flex-col bg-[#E9DFC8] text-[#17120E] lg:hidden"
        >
          <div className="flex items-center justify-between gap-3 border-b-2 border-[#17120E] bg-[#17120E] px-4 py-3 text-[#E9DFC8]">
            <button
              ref={mobileBackBtnRef}
              type="button"
              onClick={closeMobileBrief}
              className="inline-flex items-center gap-1.5 border border-[#E9DFC8] px-3 py-1.5 text-sm font-semibold text-[#E9DFC8] hover:bg-[#E9DFC8] hover:text-[#17120E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8932F]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back</span>
            </button>

            <span className="text-xs font-bold tabular-nums text-[#C8932F]">
              {displayNumber(activeProblem.code)}
            </span>
          </div>

          <div className="min-h-0 flex-1 overflow-hidden">
            <BriefSheet
              problem={activeProblem}
              isChosen={chosenCode === activeProblem.code}
              copiedCode={copiedCode}
              onCopyLink={handleCopyLink}
              onChoose={handleChooseProblem}
              onContinue={handleContinue}
              headingId="script-mobile-brief-title"
            />
          </div>
        </div>
      )}
    </section>
  );
};
