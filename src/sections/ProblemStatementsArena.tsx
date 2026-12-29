import React, { useMemo, useState } from 'react';
import { CinemaReveal } from '../components/CinemaReveal';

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

type MainPath = 'home' | 'originals' | 'industry' | 'open';
type IndustryPath = 'partners' | 'alumni';

const ORIGINALS = PROBLEM_STATEMENTS.filter(
  (ps) => ps.category === 'HackIT Originals'
);

const PARTNERS = PROBLEM_STATEMENTS.filter(
  (ps) => ps.category === 'Partner Challenges'
);

const ALUMNI = PROBLEM_STATEMENTS.filter(
  (ps) => ps.category === 'Alumni Edge'
);

const PARTNER_NAMES = Array.from(
  new Set(PARTNERS.map((ps) => ps.contributor))
);

const ALUMNI_NAMES = Array.from(
  new Set(ALUMNI.map((ps) => ps.contributor))
);

const OPEN_INNOVATION_SELECTION: ProblemStatement = {
  code: 'OPEN-INNOVATION',
  title: 'Open Innovation',
  domain: 'Your own problem statement',
  track: 'Open Innovation',
  category: 'Open Innovation',
  contributor: 'Participant-proposed',
  suggestedDomain: false,
  description:
    'Bring a problem you have identified yourself and propose your own solution. There is no predefined problem statement in this pathway. Explain who experiences the problem, why it matters, and how your solution could create measurable impact.',
};

const DOMAIN_INFO: Record<string, string> = {
  'AI & Intelligent Systems':
    'Build intelligent systems using machine learning, computer vision, language technologies and data-driven decision support.',
  'IoT & Embedded Intelligence':
    'Create connected devices and embedded systems using sensors, firmware, edge computing and real-time monitoring.',
  'Cybersecurity & Digital Trust':
    'Address digital safety through threat detection, secure systems, privacy, identity and fraud prevention.',
  'Smart Mobility & Urban Systems':
    'Solve transport, logistics and city infrastructure challenges with mapping, prediction and optimisation.',
  'HealthTech & Assistive Technology':
    'Improve healthcare workflows, accessibility, patient support and assistive technologies.',
  'FinTech & Digital Finance':
    'Explore transparent financial tools, payments, fraud prevention and data-backed financial decisions.',
  'AgriTech, Climate & Sustainable Innovation':
    'Apply technology to agriculture, energy, climate resilience, resource efficiency and sustainability.',
};

const SURFACE =
  'border border-[#E5A93C]/35 bg-black/85 text-left shadow-lg shadow-black/40';

const ACTION =
  'inline-flex items-center justify-center border border-[#E5A93C] bg-black/85 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#F2ECE1] transition-colors hover:bg-[#E5A93C] hover:text-[#1A1814]';

const shortDescription = (text: string) => {
  const first = text.split(/\n\s*\n/)[0] || text;
  return first.length > 230
    ? `${first.slice(0, 227).trim()}…`
    : first;
};

const DescriptionContent: React.FC<{ text: string }> = ({ text }) => {
  const lines = (text ?? '').split(/\r?\n/);

  return (
    <div className="space-y-2 text-[#F2ECE1]">
      {lines.map((line, index) => {
        const value = line.trim();

        if (!value) {
          return <div key={index} className="h-2" />;
        }

        if (value === 'EXPECTED OUTCOME:') {
          return (
            <h4
              key={index}
              className="pt-4 font-bold tracking-wider text-[#E5A93C]"
            >
              EXPECTED OUTCOME
            </h4>
          );
        }

        if (value.startsWith('• ')) {
          return (
            <p
              key={index}
              className="pl-3 text-sm leading-7 text-[#F2ECE1]"
            >
              <span className="mr-2 text-[#E5A93C]">•</span>
              {value.slice(2)}
            </p>
          );
        }

        return (
          <p
            key={index}
            className="text-sm leading-7 text-[#F2ECE1]"
          >
            {value}
          </p>
        );
      })}
    </div>
  );
};

export const ProblemStatementsArena: React.FC<
  ProblemStatementsArenaProps
> = ({
  onSelectProblem,
  selectedCode: controlledCode,
  onContinue,
}) => {
  const [path, setPath] = useState<MainPath>('home');
  const [industryPath, setIndustryPath] =
    useState<IndustryPath>('partners');
  const [activeDomain, setActiveDomain] = useState<string | null>(null);
  const [activeContributor, setActiveContributor] =
    useState<string | null>(null);
  const [selectedPartner, setSelectedPartner] =
    useState<string | null>(null);
  const [activeProblem, setActiveProblem] =
    useState<ProblemStatement | null>(null);
  const [internalSelected, setInternalSelected] =
    useState<string | null>(null);
  const [openSelected, setOpenSelected] = useState(false);

  const activeCode = controlledCode ?? internalSelected;

  const selectedProblem =
    PROBLEM_STATEMENTS.find((ps) => ps.code === activeCode) ?? null;

  const isOpenSelected =
    activeCode === OPEN_INNOVATION_SELECTION.code || openSelected;

  const domains = useMemo(
    () => Array.from(new Set(ORIGINALS.map((ps) => ps.domain))),
    []
  );

  const visibleOriginals = activeDomain
    ? ORIGINALS.filter((ps) => ps.domain === activeDomain)
    : [];

  const contributorProblems =
    industryPath === 'partners' ? PARTNERS : ALUMNI;

  const contributors =
    industryPath === 'partners' ? PARTNER_NAMES : ALUMNI_NAMES;

  const selectProblem = (ps: ProblemStatement) => {
    setInternalSelected(ps.code);
    setOpenSelected(false);
    onSelectProblem?.(ps);
    setActiveProblem(null);
  };

  const selectOpenInnovation = () => {
    setInternalSelected(OPEN_INNOVATION_SELECTION.code);
    setOpenSelected(true);
    onSelectProblem?.(OPEN_INNOVATION_SELECTION);
  };

  const goHome = () => {
    setPath('home');
    setActiveDomain(null);
    setActiveContributor(null);
    setSelectedPartner(null);
    setActiveProblem(null);
  };

  const continueToRegistration = () => {
    if (onContinue) {
      onContinue();
    } else {
      document.getElementById('register')?.scrollIntoView({
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="problem-statements"
      className="relative isolate w-full overflow-hidden border-b-4 border-[#1A1814] py-14 sm:py-18"
    >
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/assets/backgrounds/kollywood-poster-collage1.webp')",
        }}
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 -z-10 bg-black/75"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <CinemaReveal variant="fade">
          <header className="mb-8 border-b border-[#E5A93C]/45 pb-5">
            <p className="mb-2 text-[11px] font-bold tracking-[0.25em] text-[#E5A93C]">
              HACKIT 5.0 · CHALLENGES
            </p>

            <h2 className="text-3xl font-semibold uppercase leading-tight tracking-wide text-[#F2ECE1] sm:text-5xl">
              Problem Statements Arena
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#F2ECE1]">
              Explore the available pathways, read the problem briefs and
              select the challenge your team wants to work on.
            </p>
          </header>
        </CinemaReveal>

        {path !== 'home' && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={goHome}
              className="text-xs font-semibold tracking-[0.14em] text-[#F2ECE1] hover:text-[#E5A93C]"
            >
              ← ALL PATHWAYS
            </button>

            {activeCode && (
              <span className="text-xs text-[#F2ECE1]">
                Selected:{' '}
                <span className="font-semibold text-[#E5A93C]">
                  {activeCode}
                </span>
              </span>
            )}
          </div>
        )}

        {path === 'home' && (
          <div className="grid gap-4 md:grid-cols-3">
            <button
              type="button"
              onClick={() => {
                setPath('originals');
                setActiveDomain(null);
              }}
              className={`${SURFACE} rounded-sm p-5 sm:p-6`}
            >
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">
                01 · HACKIT CURATED
              </span>

              <h3 className="mt-3 text-xl font-bold uppercase tracking-wide text-[#F2ECE1]">
                HACKIT Originals
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#F2ECE1]/95">
                Explore {ORIGINALS.length} challenges created by the HACKIT
                team, grouped by technical domain.
              </p>

              <span className="mt-5 block text-xs font-bold tracking-[0.15em] text-[#E5A93C]">
                EXPLORE CHALLENGES →
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setPath('industry');
                setIndustryPath('partners');
                setActiveContributor(null);
              }}
              className={`${SURFACE} rounded-sm p-5 sm:p-6`}
            >
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">
                02 · INDUSTRY + ALUMNI
              </span>

              <h3 className="mt-3 text-xl font-bold uppercase tracking-wide text-[#F2ECE1]">
                Industry Frontiers
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#F2ECE1]/95">
                Work on {PARTNERS.length + ALUMNI.length} real-world challenges
                contributed by industry partners and SVCE alumni.
              </p>

              <span className="mt-5 block text-xs font-bold tracking-[0.15em] text-[#E5A93C]">
                EXPLORE CHALLENGES →
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPath('open')}
              className={`${SURFACE} rounded-sm p-5 sm:p-6`}
            >
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">
                03 · BRING YOUR OWN IDEA
              </span>

              <h3 className="mt-3 text-xl font-bold uppercase tracking-wide text-[#F2ECE1]">
                Open Innovation
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#F2ECE1]/95">
                Start with a problem of your own. There is no predefined problem
                statement in this pathway.
              </p>

              <span className="mt-5 block text-xs font-bold tracking-[0.15em] text-[#E5A93C]">
                EXPLORE THIS PATH →
              </span>
            </button>
          </div>
        )}

        {path === 'originals' && (
          <div className="rounded-sm border border-[#E5A93C]/35 bg-black/85 p-5 sm:p-6">
            <div className="mb-5">
              <h3 className="text-xl font-bold uppercase tracking-wide text-[#F2ECE1]">
                HACKIT Originals
              </h3>

              <p className="mt-1 text-sm text-[#F2ECE1]/95">
                Choose a domain to see its problem statements.
              </p>
            </div>

            {!activeDomain ? (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {domains.map((domain) => {
                  const domainPS = ORIGINALS.filter(
                    (ps) => ps.domain === domain
                  );

                  return (
                    <button
                      key={domain}
                      type="button"
                      onClick={() => setActiveDomain(domain)}
                      className="rounded-sm border border-[#E5A93C]/25 bg-black/85 p-5 text-left transition-colors hover:border-[#E5A93C] hover:bg-black/95"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-sm font-bold text-[#F2ECE1]">
                          {domain}
                        </span>

                        <span className="shrink-0 font-mono text-xs text-[#E5A93C]">
                          {domainPS.length} PS
                        </span>
                      </div>

                      <span className="mt-4 block text-xs font-bold tracking-[0.13em] text-[#E5A93C]">
                        VIEW PROBLEM STATEMENTS →
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div>
                <button
                  type="button"
                  onClick={() => setActiveDomain(null)}
                  className="mb-4 text-xs font-bold tracking-[0.12em] text-[#E5A93C]"
                >
                  ← ALL DOMAINS
                </button>

                <h4 className="mb-4 text-lg font-bold text-[#F2ECE1]">
                  {activeDomain}
                </h4>

                <div className="grid gap-3 md:grid-cols-2">
                  {visibleOriginals.map((ps) => (
                    <article
                      key={ps.code}
                      className="rounded-sm border border-[#F2ECE1]/20 bg-black/85 p-4"
                    >
                      <p className="font-mono text-xs font-bold text-[#E5A93C]">
                        {ps.code} · {ps.track}
                      </p>

                      <h5 className="mt-2 text-base font-bold text-[#F2ECE1]">
                        {ps.title}
                      </h5>

                      <p className="mt-2 text-sm leading-6 text-[#F2ECE1]/90">
                        {shortDescription(ps.description)}
                      </p>

                      <button
                        type="button"
                        onClick={() => setActiveProblem(ps)}
                        className={`${ACTION} mt-4`}
                      >
                        READ FULL BRIEF
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {path === 'industry' && (
          <div className="rounded-sm border border-[#E5A93C]/35 bg-black/85 p-5 sm:p-6">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold uppercase tracking-wide text-[#F2ECE1]">
                  Industry Frontiers
                </h3>

                <p className="mt-1 max-w-xl text-sm leading-6 text-[#F2ECE1]/95">
                  Explore partner-led industry briefs and challenges
                  contributed by alumni.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => { setIndustryPath('partners'); setSelectedPartner(null); }}
                  className={`border px-3 py-2 text-xs font-bold tracking-[0.12em] ${
                    industryPath === 'partners'
                      ? 'border-[#E5A93C] bg-black/85 text-[#E5A93C]'
                      : 'border-[#F2ECE1]/30 text-[#F2ECE1]'
                  }`}
                >
                  PARTNER CHALLENGES ({PARTNERS.length})
                </button>

                <button
                  type="button"
                  onClick={() => { setIndustryPath('alumni'); setSelectedPartner(null); }}
                  className={`border px-3 py-2 text-xs font-bold tracking-[0.12em] ${
                    industryPath === 'alumni'
                      ? 'border-[#E5A93C] bg-black/85 text-[#E5A93C]'
                      : 'border-[#F2ECE1]/30 text-[#F2ECE1]'
                  }`}
                >
                  ALUMNI EDGE ({ALUMNI.length})
                </button>
              </div>
            </div>

            <p className="mb-4 text-sm leading-6 text-[#F2ECE1]/90">
              {industryPath === 'partners'
                ? 'Choose an industry partner to explore their problem statements or view their profile.'
                : 'Explore problem statements contributed by HACKIT alumni, drawing on practical experience from software and enterprise projects.'}
            </p>

            {industryPath === 'partners' && !selectedPartner && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {PARTNER_NAMES.map((partner) => {
                  const partnerProblems = PARTNERS.filter(
                    (ps) => ps.contributor === partner
                  );

                  return (
                    <article
                      key={partner}
                      className="flex h-full flex-col rounded-sm border border-[#E5A93C]/35 bg-black/85 p-5 transition-colors hover:border-[#E5A93C]"
                    >
                      <p className="text-[10px] font-bold tracking-[0.18em] text-[#E5A93C]">
                        INDUSTRY PARTNER
                      </p>

                      <h4 className="mt-3 text-lg font-bold leading-snug text-[#F2ECE1]">
                        {partner}
                      </h4>

                      <p className="mt-2 flex-1 text-sm text-[#F2ECE1]/75">
                        {partnerProblems.length} problem statement{partnerProblems.length === 1 ? '' : 's'} contributed
                      </p>

                      <div className="mt-5 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedPartner(partner)}
                          className={ACTION}
                        >
                          VIEW PS ({partnerProblems.length})
                        </button>

                        <button
                          type="button"
                          onClick={() => setActiveContributor(partner)}
                          className="inline-flex items-center justify-center border border-[#E5A93C]/60 bg-black/85 px-3 py-2 text-xs font-semibold tracking-[0.1em] text-[#E5A93C] transition-colors hover:bg-black/95 hover:text-[#F2ECE1]"
                        >
                          VIEW PROFILE
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {industryPath === 'partners' && selectedPartner && (
              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5A93C]/30 pb-4">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.18em] text-[#E5A93C]">
                      PARTNER CHALLENGES
                    </p>
                    <h4 className="mt-1 text-lg font-bold text-[#F2ECE1]">
                      {selectedPartner}
                    </h4>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedPartner(null)}
                    className="text-xs font-bold tracking-[0.12em] text-[#E5A93C] hover:text-[#F2ECE1]"
                  >
                    ← ALL PARTNERS
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {PARTNERS.filter((ps) => ps.contributor === selectedPartner).map((ps) => (
                    <article
                      key={ps.code}
                      className="flex h-full flex-col rounded-sm border border-[#E5A93C]/30 bg-black/85 p-5 transition-colors hover:border-[#E5A93C]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[#E5A93C]">
                          {ps.code}
                        </span>
                        <span className="text-xs text-[#E5A93C]">
                          {ps.track}
                        </span>
                      </div>

                      <h5 className="mt-4 text-base font-bold leading-snug text-[#F2ECE1]">
                        {ps.title}
                      </h5>

                      {ps.suggestedDomain && (
                        <p className="mt-2 text-[11px] text-[#F2ECE1]/60">
                          Suggested domain · Confirmation pending
                        </p>
                      )}

                      <p className="mt-4 flex-1 text-sm leading-6 text-[#F2ECE1]/90">
                        {shortDescription(ps.description)}
                      </p>

                      <button
                        type="button"
                        onClick={() => setActiveProblem(ps)}
                        className={`${ACTION} mt-5 w-full`}
                      >
                        READ FULL BRIEF →
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {industryPath === 'alumni' && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {ALUMNI.map((ps) => (
                  <article
                    key={ps.code}
                    className="flex h-full flex-col rounded-sm border border-[#E5A93C]/30 bg-black/85 p-5 transition-colors hover:border-[#E5A93C]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#E5A93C]">
                        {ps.code}
                      </span>
                      <span className="text-xs text-[#E5A93C]">
                        {ps.track}
                      </span>
                    </div>

                    <h4 className="mt-4 text-base font-bold leading-snug text-[#F2ECE1]">
                      {ps.title}
                    </h4>

                    <p className="mt-2 text-xs font-semibold text-[#E5A93C]/90">
                      {ps.contributor}
                    </p>

                    {ps.suggestedDomain && (
                      <p className="mt-2 text-[11px] text-[#F2ECE1]/60">
                        Suggested domain · Confirmation pending
                      </p>
                    )}

                    <p className="mt-4 flex-1 text-sm leading-6 text-[#F2ECE1]/90">
                      {shortDescription(ps.description)}
                    </p>

                    <button
                      type="button"
                      onClick={() => setActiveProblem(ps)}
                      className={`${ACTION} mt-5 w-full`}
                    >
                      READ FULL BRIEF →
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveContributor(ps.contributor)}
                      className="mt-3 text-center text-xs font-bold tracking-[0.12em] text-[#E5A93C] hover:text-[#F2ECE1]"
                    >
                      VIEW CONTRIBUTOR →
                    </button>
                  </article>
                ))}
              </div>
            )}

          </div>
        )}

        {path === 'open' && (
          <div className="max-w-3xl rounded-sm border border-[#E5A93C]/40 bg-black/85 p-6 sm:p-8">
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">
              OPEN INNOVATION · NO PREDEFINED PS
            </p>

            <h3 className="mt-3 text-2xl font-bold text-[#F2ECE1]">
              Bring a problem. Build your solution.
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#F2ECE1]/95">
              {OPEN_INNOVATION_SELECTION.description}
            </p>

            <button
              type="button"
              onClick={selectOpenInnovation}
              className={`${ACTION} mt-6`}
            >
              {isOpenSelected ? 'SELECTED' : 'SELECT OPEN INNOVATION'}
            </button>
          </div>
        )}

        {(selectedProblem || isOpenSelected) && (
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#E5A93C]/50 bg-black/85 p-4">
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-[#E5A93C]">
                YOUR SELECTION
              </p>

              <p className="mt-1 text-sm font-bold text-[#F2ECE1]">
                {selectedProblem?.code ?? 'OPEN INNOVATION'} ·{' '}
                {selectedProblem?.title ?? OPEN_INNOVATION_SELECTION.title}
              </p>
            </div>

            <button
              type="button"
              onClick={continueToRegistration}
              className={ACTION}
            >
              REGISTER →
            </button>
          </div>
        )}
      </div>

      {activeProblem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setActiveProblem(null);
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="problem-modal-title"
            className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-[#E5A93C]/60 bg-black/90 p-5 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#F2ECE1]/25 pb-4">
              <div>
                <p className="font-mono text-xs font-bold text-[#E5A93C]">
                  {activeProblem!.code} · {activeProblem!.track}
                </p>

                <h3
                  id="problem-modal-title"
                  className="mt-2 text-xl font-bold text-[#F2ECE1] sm:text-2xl"
                >
                  {activeProblem!.title}
                </h3>

                <p className="mt-2 text-xs text-[#F2ECE1]/80">
                  {activeProblem!.domain}
                  {activeProblem!.suggestedDomain
                    ? ' · Suggested domain — confirmation pending'
                    : ''}
                  {' · '}
                  {activeProblem!.contributor}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveProblem(null)}
                aria-label="Close details"
                className="text-2xl leading-none text-[#F2ECE1] hover:text-[#E5A93C]"
              >
                ×
              </button>
            </div>

            <div className="my-5 max-h-[55vh] min-h-[180px] overflow-y-auto rounded-sm border border-[#E5A93C]/25 bg-black/85 p-5">
              <DescriptionContent text={activeProblem!.description} />
            </div>

            <div className="flex flex-wrap justify-end gap-3 border-t border-[#F2ECE1]/25 pt-4">
              <button
                type="button"
                onClick={() => setActiveProblem(null)}
                className="px-4 py-2 text-xs font-bold tracking-[0.12em] text-[#F2ECE1]"
              >
                CLOSE
              </button>

              <button
                type="button"
                onClick={() => selectProblem(activeProblem!)}
                className={ACTION}
              >
                SELECT THIS PS
              </button>
            </div>
          </section>
        </div>
      )}

      {activeContributor && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setActiveContributor(null);
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="contributor-modal-title"
            className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-[#E5A93C]/60 bg-black/95 p-5 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#F2ECE1]/20 pb-5">
              <div>
                <p className="text-[10px] font-bold tracking-[0.22em] text-[#E5A93C]">
                  {industryPath === 'partners' ? 'INDUSTRY PARTNER PROFILE' : 'ALUMNI CONTRIBUTOR'}
                </p>

                {activeContributor === 'OneSash' && (
                  <div className="mt-3 inline-flex max-w-[220px] items-center rounded-sm border border-[#E5A93C]/25 bg-[#242424] p-2">
                    <img src="/assets/partners/onesash-logo.png" alt="OneSash logo" className="h-auto max-h-20 w-full object-contain" />
                  </div>
                )}
                {activeContributor === 'Aperture Intelligence Pvt. Ltd.' && (
                  <div className="mt-3 inline-flex max-w-[220px] items-center rounded-sm border border-[#E5A93C]/25 bg-white p-2">
                    <img src="/assets/partners/aperture-logo.png" alt="Aperture Intelligence logo" className="h-auto max-h-14 w-full object-contain" />
                  </div>
                )}
                {activeContributor === 'UpCheck Technologies Pvt Ltd' && (
                  <div className="mt-3 inline-flex max-w-[180px] items-center rounded-sm border border-[#E5A93C]/25 bg-[#4EA3C7] p-2">
                    <img src="/assets/partners/upcheck-logo.png" alt="Upcheck logo" className="h-auto max-h-14 w-full object-contain" />
                  </div>
                )}
                <h3
                  id="contributor-modal-title"
                  className="mt-2 text-2xl font-bold uppercase tracking-wide text-[#F2ECE1] sm:text-3xl"
                >
                  {activeContributor}
                </h3>
                {activeContributor === 'OneSash' && (
                  <p className="mt-2 text-xs font-semibold tracking-[0.16em] text-[#E5A93C]">
                    DIGITAL PRODUCT DEVELOPMENT · CUSTOM SOFTWARE
                  </p>
                )}
                {activeContributor === 'Aperture Intelligence Pvt. Ltd.' && (
                  <p className="mt-2 text-xs font-semibold tracking-[0.16em] text-[#E5A93C]">
                    ASSESSMENT INTELLIGENCE · EDUCATION · WORKFORCE OPPORTUNITY
                  </p>
                )}
                {activeContributor === 'UpCheck Technologies Pvt Ltd' && (
                  <p className="mt-2 text-xs font-semibold tracking-[0.16em] text-[#E5A93C]">
                    AQUACULTURE TECHNOLOGY · SHRIMP FARMING
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setActiveContributor(null)}
                aria-label="Close profile"
                className="shrink-0 text-2xl leading-none text-[#F2ECE1] hover:text-[#E5A93C]"
              >
                ×
              </button>
            </div>

            {activeContributor === 'OneSash' ? (
              <div className="mt-6 space-y-7 text-[#F2ECE1]">
                <div>
                  <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">ABOUT THE COMPANY</p>
                  <p className="text-sm leading-7 text-[#F2ECE1]/95">
                    OneSash is a digital product development company founded by Sharvesh CM and Sarveshvaran A, student entrepreneurs from Sri Venkateswara College of Engineering (SVCE). The company designs and builds websites, web applications, mobile apps and custom software for businesses looking to simplify operations, strengthen their digital presence and turn ideas into practical products.
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[#F2ECE1]/95">
                    Guided by its philosophy, “One Vision. One Force. One Identity.”, OneSash brings strategy, design and engineering together under one team. Its focus is on using technology to address everyday business challenges, reduce repetitive work and create meaningful value for the organisations it serves.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="border border-[#E5A93C]/30 bg-black/70 p-4">
                    <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">FOUNDERS</p>
                    <h4 className="text-base font-bold text-[#F2ECE1]">Sharvesh CM</h4>
                    <p className="mt-1 text-xs leading-5 text-[#F2ECE1]/75">Co-founder · SVCE student</p>
                    <div className="my-3 border-t border-[#F2ECE1]/15" />
                    <h4 className="text-base font-bold text-[#F2ECE1]">Sarveshvaran A</h4>
                    <p className="mt-1 text-xs leading-5 text-[#F2ECE1]/75">Co-founder · SVCE student</p>
                  </div>

                  <div className="border border-[#E5A93C]/30 bg-black/70 p-4">
                    <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">CORE SERVICES</p>
                    <ul className="space-y-2 text-sm leading-6 text-[#F2ECE1]/90">
                      <li>— Web development</li>
                      <li>— Mobile applications</li>
                      <li>— Product and interface design</li>
                      <li>— Custom business software</li>
                      <li>— Cloud and delivery</li>
                      <li>— Digital identity systems</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">AREAS OF FOCUS</p>
                  <p className="text-sm leading-7 text-[#F2ECE1]/95">
                    From CRM and ERP platforms to business workflow automation, OneSash develops solutions intended to reduce manual effort, improve efficiency and help teams manage their operations. Its work also includes digital platforms and interfaces designed to provide a consistent experience across a business’s products and services.
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">HOW THEY WORK</p>
                  <p className="text-sm leading-7 text-[#F2ECE1]/95">
                    Each engagement begins with understanding the client’s goals and constraints, then agreeing on a written scope, timeline and estimate. Design and development progress through regular demonstrations and feedback, followed by launch, documentation and a clear support or hand-over plan.
                  </p>
                </div>

                <div className="border-l-2 border-[#E5A93C] bg-black/70 px-4 py-3">
                  <p className="text-sm font-semibold tracking-wide text-[#E5A93C]">
                    ONE VISION. ONE FORCE. ONE IDENTITY.
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#F2ECE1]/70">
                    One team bringing strategy, design and engineering together to build practical digital products.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F2ECE1]/20 pt-5">
                  <a
                    href="https://www.onesash.co.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold tracking-[0.12em] text-[#E5A93C] underline decoration-[#E5A93C]/50 underline-offset-4 hover:text-[#F2ECE1]"
                  >
                    VISIT ONESASH.CO.IN ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveContributor(null)}
                    className={ACTION}
                  >
                    CLOSE PROFILE
                  </button>
                </div>
              </div>
            ) : activeContributor === 'Aperture Intelligence Pvt. Ltd.' ? (
              <div className="mt-6 space-y-7 text-[#F2ECE1]">
                <div>
                  <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">ABOUT THE COMPANY</p>
                  <p className="text-sm leading-7 text-[#F2ECE1]/95">
                    Aperture Intelligence Private Limited is a technology company building intelligent systems for education, assessment and workforce opportunity. Its stated aim is to connect demonstrated capability with meaningful opportunities through assessment, competency intelligence and evidence-led decision-making.
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[#F2ECE1]/95">
                    Its platform, Beacon, is positioned as a career and hiring operating system, bringing students, educational institutions and companies into a connected assessment and opportunity workflow.
                  </p>
                </div>

                <div className="border border-[#E5A93C]/30 bg-black/70 p-5">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">FLAGSHIP PLATFORM</p>
                  <h4 className="mt-2 text-2xl font-bold text-[#F2ECE1]">BEACON</h4>
                  <p className="mt-2 text-sm leading-7 text-[#F2ECE1]/90">
                    A career and hiring operating system designed to assess capability, understand performance, build evidence and connect people with relevant opportunities.
                  </p>
                  <p className="mt-3 text-xs font-semibold tracking-[0.12em] text-[#E5A93C]">
                    ASSESS → UNDERSTAND → VERIFY → MATCH
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="border border-[#E5A93C]/30 bg-black/70 p-4">
                    <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">PLATFORM CAPABILITIES</p>
                    <ul className="space-y-2 text-sm leading-6 text-[#F2ECE1]/90">
                      <li>— Secure MCQ and coding assessments</li>
                      <li>— Beacon Score and capability signals</li>
                      <li>— Competency intelligence</li>
                      <li>— Company-specific assessment tracks</li>
                      <li>— Secure proctoring and audit trails</li>
                      <li>— Capability-to-opportunity matching</li>
                    </ul>
                  </div>
                  <div className="border border-[#E5A93C]/30 bg-black/70 p-4">
                    <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">WHO IT SERVES</p>
                    <h4 className="text-sm font-bold text-[#F2ECE1]">STUDENTS</h4>
                    <p className="mt-1 text-xs leading-6 text-[#F2ECE1]/75">Assigned sessions, assessment history, skill trends and career readiness.</p>
                    <div className="my-3 border-t border-[#F2ECE1]/15" />
                    <h4 className="text-sm font-bold text-[#F2ECE1]">INSTITUTIONS</h4>
                    <p className="mt-1 text-xs leading-6 text-[#F2ECE1]/75">Session setup, question sets, submissions and integrity review in a shared faculty workspace.</p>
                    <div className="my-3 border-t border-[#F2ECE1]/15" />
                    <h4 className="text-sm font-bold text-[#F2ECE1]">COMPANIES</h4>
                    <p className="mt-1 text-xs leading-6 text-[#F2ECE1]/75">Assessment and hiring pathways to qualify candidates and connect capability with opportunity.</p>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">ASSESSMENT WITH EVIDENCE</p>
                  <p className="text-sm leading-7 text-[#F2ECE1]/95">
                    Beacon is presented as more than a score. Its assessment workflow connects submitted code, test results and recorded session events, giving faculty context to review how a result was produced. The platform also describes submission history, integrity events and cohort-level results as part of the faculty workflow.
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">FOUNDER & CEO</p>
                  <h4 className="text-base font-bold text-[#F2ECE1]">Sanjeev Sriram</h4>
                  <p className="mt-1 text-xs leading-5 text-[#F2ECE1]/70">Founder & CEO · Aperture Intelligence Private Limited</p>
                </div>

                <div>
                  <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">ECOSYSTEM & RECOGNITION</p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="border border-[#E5A93C]/30 bg-black/70 p-4">
                      <p className="text-sm font-bold text-[#F2ECE1]">DPIIT</p>
                      <p className="mt-1 text-xs leading-5 text-[#F2ECE1]/75">Recognised Startup India company</p>
                    </div>
                    <div className="border border-[#E5A93C]/30 bg-black/70 p-4">
                      <p className="text-sm font-bold text-[#F2ECE1]">Zoho</p>
                      <p className="mt-1 text-xs leading-5 text-[#F2ECE1]/75">Zoho for Startups · Official Programme Member</p>
                    </div>
                    <div className="border border-[#E5A93C]/30 bg-black/70 p-4">
                      <p className="text-sm font-bold text-[#F2ECE1]">NVIDIA</p>
                      <p className="mt-1 text-xs leading-5 text-[#F2ECE1]/75">NVIDIA Inception · Programme Member</p>
                    </div>
                  </div>
                </div>

                <div className="border-l-2 border-[#E5A93C] bg-black/70 px-4 py-3">
                  <p className="text-sm font-semibold tracking-wide text-[#E5A93C]">
                    DECOUPLING HUMAN ERROR. INTELLIGENCE, BUILT INTO INFRASTRUCTURE.
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#F2ECE1]/70">
                    Connecting assessment, evidence and opportunity in one system.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F2ECE1]/20 pt-5">
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    <a href="https://www.apertureintelligence.in/" target="_blank" rel="noreferrer"
                      className="text-xs font-bold tracking-[0.12em] text-[#E5A93C] underline decoration-[#E5A93C]/50 underline-offset-4 hover:text-[#F2ECE1]">
                      APERTURE WEBSITE ↗
                    </a>
                  </div>
                  <button type="button" onClick={() => setActiveContributor(null)} className={ACTION}>
                    CLOSE PROFILE
                  </button>
                </div>
              </div>
            ) : activeContributor === 'UpCheck Technologies Pvt Ltd' ? (
              <div className="mt-6 space-y-7 text-[#F2ECE1]">
                <div>
                  <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">ABOUT THE COMPANY</p>
                  <p className="text-sm leading-7 text-[#F2ECE1]/95">
                    Upcheck Technologies is focused on transforming shrimp farming through practical technology that empowers farmers. Its work aims to support sustainable aquaculture, improve yields and reduce environmental impact through real-time data, better pond management and market connectivity.
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[#F2ECE1]/95">
                    The company’s mission is to make shrimp farming more informed and manageable by helping farmers understand pond conditions, make better decisions and build a more sustainable aquaculture operation.
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">HOW IT BEGAN</p>
                  <p className="text-sm leading-7 text-[#F2ECE1]/95">
                    Upcheck began after its team spoke with a shrimp farmer from a small town near their neighbourhood. Hearing about the everyday challenges he faced made the team realise that farmers deserved better tools, better support and more control over their ponds. That conversation inspired the company’s goal: to help shrimp farmers make informed decisions about their farms and their future.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="border border-[#E5A93C]/30 bg-black/70 p-4">
                    <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">PRODUCTS</p>
                    <h4 className="text-base font-bold text-[#F2ECE1]">Neerani</h4>
                    <p className="mt-1 text-xs leading-6 text-[#F2ECE1]/80">
                      A farm-management app that brings pond water readings, feeding, growth, health treatments and farm finances into one record. It uses that information to provide feeding guidance, disease-risk checks and end-of-crop insights such as FCR and cost per kilo.
                    </p>
                    <div className="my-3 border-t border-[#F2ECE1]/15" />
                    <h4 className="text-base font-bold text-[#F2ECE1]">Neero</h4>
                    <p className="mt-1 text-xs leading-6 text-[#F2ECE1]/80">
                      A solar-powered floating sensor, currently in development, intended to collect pond water readings automatically.
                    </p>
                  </div>
                  <div className="border border-[#E5A93C]/30 bg-black/70 p-4">
                    <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">CORE VALUES</p>
                    <h4 className="text-sm font-bold text-[#F2ECE1]">WELFARE & SUSTAINABILITY</h4>
                    <p className="mt-1 text-xs leading-6 text-[#F2ECE1]/75">Healthier shrimp, cleaner ponds and fewer blind treatments to support repeated, sustainable production.</p>
                    <div className="my-3 border-t border-[#F2ECE1]/15" />
                    <h4 className="text-sm font-bold text-[#F2ECE1]">EMPOWERMENT</h4>
                    <p className="mt-1 text-xs leading-6 text-[#F2ECE1]/75">Actionable data and tools that help farmers make informed decisions.</p>
                    <div className="my-3 border-t border-[#F2ECE1]/15" />
                    <h4 className="text-sm font-bold text-[#F2ECE1]">AFFORDABILITY</h4>
                    <p className="mt-1 text-xs leading-6 text-[#F2ECE1]/75">Accessible solutions designed with farmers’ needs in mind.</p>
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">TEAM</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="border border-[#E5A93C]/30 bg-black/70 p-4">
                      <h4 className="text-sm font-bold text-[#F2ECE1]">Kiran Sekar S</h4>
                      <p className="mt-1 text-xs text-[#F2ECE1]/75">Co-Founder</p>
                    </div>
                    <div className="border border-[#E5A93C]/30 bg-black/70 p-4">
                      <h4 className="text-sm font-bold text-[#F2ECE1]">Robinkumar J</h4>
                      <p className="mt-1 text-xs text-[#F2ECE1]/75">Co-Founder & Director</p>
                    </div>
                    <div className="border border-[#E5A93C]/30 bg-black/70 p-4">
                      <h4 className="text-sm font-bold text-[#F2ECE1]">Nithish Kumar B</h4>
                      <p className="mt-1 text-xs text-[#F2ECE1]/75">Core Member</p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-5 text-[#F2ECE1]/60">
                    Team roles are shown only where provided; no additional designation is assigned.
                  </p>
                </div>

                <div className="border-l-2 border-[#E5A93C] bg-black/70 px-4 py-3">
                  <p className="text-sm font-semibold tracking-wide text-[#E5A93C]">SMARTER PONDS. STRONGER FARMING. A MORE SUSTAINABLE FUTURE.</p>
                  <p className="mt-1 text-xs leading-5 text-[#F2ECE1]/70">
                    Technology and actionable information to support the people at the heart of aquaculture.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F2ECE1]/20 pt-5">
                  <a
                    href="https://www.upcheck.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold tracking-[0.12em] text-[#E5A93C] underline decoration-[#E5A93C]/50 underline-offset-4 hover:text-[#F2ECE1]"
                  >
                    VISIT UPCHECK.IN ↗
                  </a>
                  <button type="button" onClick={() => setActiveContributor(null)} className={ACTION}>
                    CLOSE PROFILE
                  </button>
                </div>
              </div>
            ) : activeContributor === 'OneSash and HackIT 5.0 Team' ? (
              <div className="mt-6 space-y-6 text-[#F2ECE1]">
                <div>
                  <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">
                    INDUSTRY COLLABORATION
                  </p>
                  <h4 className="text-xl font-bold text-[#F2ECE1]">
                    OneSash × HACKIT 5.0
                  </h4>
                  <p className="mt-3 text-sm leading-7 text-[#F2ECE1]/90">
                    A collaborative problem statement brought forward by OneSash
                    and the HACKIT 5.0 organising team. The collaboration brings
                    an industry-oriented use case into the event, inviting
                    participants to explore practical solutions.
                  </p>
                </div>
                <div className="border border-[#E5A93C]/30 bg-black/70 p-5">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#E5A93C]">
                    COLLABORATIVE CHALLENGE
                  </p>
                  <h4 className="mt-2 text-lg font-bold text-[#F2ECE1]">
                    PS-05 · ThermoGuard
                  </h4>
                  <p className="mt-2 text-sm text-[#F2ECE1]/85">
                    Smart Cold-Chain Tracker
                  </p>
                  <p className="mt-3 text-xs leading-6 text-[#F2ECE1]/65">
                    A jointly contributed problem statement for HACKIT 5.0.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F2ECE1]/20 pt-5">
                  <a
                    href="https://www.onesash.co.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold tracking-[0.12em] text-[#E5A93C] underline decoration-[#E5A93C]/50 underline-offset-4 hover:text-[#F2ECE1]"
                  >
                    VISIT ONESASH.CO.IN ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveContributor(null)}
                    className={ACTION}
                  >
                    CLOSE PROFILE
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="mt-5 text-sm leading-7 text-[#F2ECE1]/95">
                  {industryPath === 'partners'
                    ? 'Industry partner contributing problem statements to HACKIT 5.0. The challenge briefs shown on this page are the information supplied for the event; no additional company biography has been assumed.'
                    : 'SVCE alumnus contributing problem statements to HACKIT 5.0. The profile is limited to the contribution information supplied for the event.'}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveContributor(null)}
                  className={`${ACTION} mt-6`}
                >
                  CLOSE
                </button>
              </>
            )}
          </section>
        </div>
      )}
    </section>
  );
};