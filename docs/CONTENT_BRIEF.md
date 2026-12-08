# Content brief

The only verified facts for the site. If it is not here (or confirmed by PJ later), it is not a fact. See AGENTS.md section 2.

Items marked **TODO(PJ)** are unresolved. Put them in the code as `TODO(PJ): ...` placeholders.

---

## Identity

- Name: Prince Jonas Nalog. Goes by PJ.
- Title shown on the site: “Aspiring Full-Stack Developer.”
- Bachelor of Science in Computer Science, ICCT Colleges, Cainta Campus (began 2023). Display “Expected 2027.”
- Availability: “Open to internships and junior roles.”
- Public location: Rizal, Philippines.
- Photo: use PJ’s supplied headshot with the alt text “Portrait of Prince Jonas Nalog.”
- Language: English only.

## Approved introduction

> I'm an aspiring Full-Stack Developer based in Rizal, Philippines. I enjoy turning ideas into practical web applications, solving real-world problems, and continuously improving my craft as a developer.

About covers his interests in full-stack development, software engineering, and practical systems, along with his focus on clean design, reliable functionality, and continuous learning through academic and personal projects. Education and availability appear once as separate details.

## Links and contact

- GitHub: https://github.com/P-Jonas
- Email approved for public display: `princejonasnalog@gmail.com`.
- LinkedIn: https://www.linkedin.com/in/prince-jonas-nalog-405647354.
- Phone: never shown. Home address: never shown.
- CV download: the privacy-reviewed public copy of PJ’s supplied CV. Use the approved location and public email. Keep private contact details, IDs, and the source file out of Git.
- No contact form. Email is a `mailto:` link.

## Featured project: the thesis prototype

- Title (from CV): "Optimized Drug Test Scheduling System Using Queue Simulation for ICCT Cainta Campus".
- Nature: a **team thesis**. A **student thesis prototype, not an official ICCT service**.
- PJ's part: developed and tested the student registration, appointment booking, and staff queue workflows. He also ran and reviewed simulation comparisons of scheduling strategies.
- Teammates' part: the manuscript, the presentation, the appendices, and other research tasks. Credit the team without publishing individual names.
- Documented architecture: React interface, Express on Node.js, MySQL, and a JavaScript discrete-event simulation. The supplied manuscript describes these layers in Chapter 3.
- Stack PJ used on this project: React, React Router, JavaScript, HTML, CSS, Node.js, Express, MySQL, Axios, Chart.js, Git, GitHub.
- Public repo (sanitized copy): https://github.com/P-Jonas/dt-system-portfolio, public, has a README. It excludes the database backup, exports, campus photo and logo.
- The original repo is private. Never link or name it.
- Status: **not deployed.** Source code is public. No live demo.
- Screenshot: use Figure 4.1 of the supplied manuscript. The caption confirms that the administrator dashboard contains demo and test records only. Display the “Synthetic data” label.
- Approval: PJ has **no confirmed adviser or school approval** to claim. Do not imply endorsement by ICCT.

### Simulation comparison

- Source: the submitted thesis manuscript (a historical comparison).
- Scenario: simulated, 100 students, five-hour session. Nine saved comparisons.
- Compared: manual queue, fixed capacity, optimized configuration. Metric: mean projected wait, in minutes.
- Table 4.3 reports means of 238.70 minutes for Manual Queue, 251.68 for Fixed Capacity, and 224.33 for Optimized Dynamic. Each of the nine comparisons averages five runs per strategy. Chapter 3 gives one modeled station and a base no-show probability of one in ten. Projected waits include assignments after closing. Full configuration and code-version metadata are unavailable.
- Required wording next to the table:
  - These are simulation results, not measured campus outcomes.
  - The optimized configuration assumed fewer no-shows and shorter service times, so the difference should not be credited to scheduling alone.

### How PJ used AI (use this wording, lightly edited at most)

> I used AI tools for debugging, code review, and test planning. I verified the changes by running the app and testing the workflows.

### How PJ tested

PJ tested the registration, booking, and staff queue workflows by running the app. The manuscript’s Chapter 4 and Appendix B report 15 passing checks in the team’s local automated end-to-end run. Attribute that run to the team.

### Next research step

Chapter 4 recommends a follow-up simulation that holds attendance and service-time assumptions constant across strategies to help isolate the effect of scheduling.

## Leadership and workshops

- ICCT Cisco Student Organization, Project Manager, 2023-2025. Coordinated project timelines and resources for student teams.
- Helped lead two workshops in 2024 through the organization: Arduino radar and Cisco Packet Tracer.
- Keep this section short. It shows teamwork and range. It is not a set of full-stack projects.
- Not included unless PJ asks: Youth Development Council (2019-2020), Jose Rizal University coursework, senior high school.

## Skills (no levels, no bars)

Group by evidence:

- **Used in the thesis prototype**: JavaScript, React, React Router, Node.js, Express, MySQL and SQL, Axios, Chart.js, HTML, CSS, Git and GitHub.
- **Used in coursework**: Java, Python.
- **Also on CV**: debugging and troubleshooting, team coordination, time management.

Each skill in the first group may link to the case study section where it was used.

## Things never to write

- That PJ built the system alone, or that it is deployed, live, in use, or used by students or staff.
- Any real student, staff or drug-test data.
- A percentage or minutes saved presented as a campus result.
- Skill ratings or words like expert, proficient, senior, passionate, cutting-edge.
- Anything implying ICCT endorsement.
- Invented project names, awards, certifications, internships, or testimonials.

## Launch status

The supplied assets and manuscript cover the agreed content. The [launch checklist](LAUNCH_CHECKLIST.md) tracks publishing approval and external setup.
