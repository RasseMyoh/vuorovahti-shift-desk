# Vuorovahti Shift Desk

Create a polished, responsive frontend scaffold for a fictional cleaning-company shift management demo called “Vuorovahti”.
Product purpose
The demo is for a dispatcher who needs to see today’s cleaning shifts and identify shifts that need a replacement cleaner. The eventual demo will include a workflow for marking a cleaner absent, choosing a suitable replacement, preventing overlapping assignments, and recording changes.
Important scope for this first build
Build the visual interface and its component structure only. I will implement the business logic myself later.
Do not add authentication, a database, backend services, external integrations, or real company data.
Use fictional Finnish sample data stored locally in a clearly separated mock-data file.
Do not implement shift reassignment, eligibility filtering, conflict detection, persistence, or activity logging yet.
You may implement basic local UI state for selecting a shift from the list and showing that shift’s details in the details panel. This is only a presentation interaction; it must not change assignments or shift statuses.
The buttons and controls should look ready for future workflows, but must not imply that an action has succeeded. Use clearly marked placeholders or disabled action buttons where appropriate.
Keep components and sample data easy to connect to my own TypeScript logic later.
Main screen
Create one desktop-first dispatcher dashboard, responsive on mobile, with:
A compact navigation/header with the product name “Vuorovahti”, the date “Tiistai 24. marraskuuta 2026”, and a fictional dispatcher profile.
A clear page heading such as “Päivän vuorot” and a short summary of the day.
A small set of summary cards showing total shifts, confirmed shifts, uncovered shifts, and cleaners available. Use consistent fictional numbers that match the sample data.
A readable shift list or table. Each shift should show:
time
fictional customer name
broad area only, such as “Länsi-Helsinki” or “Pitäjänmäki”
assigned cleaner, or “Ei tekijää”
status badge: “Vahvistettu”, “Kattamatta”, or “Uudelleenjaettu”
a visible way to select and open shift details
On desktop, use a persistent side-by-side master-detail layout: the shift list on the left and the selected shift’s details in a panel on the right. On mobile, adapt the details panel into a drawer or stacked view.
The details panel should include the selected shift’s details, a fictional absence note where relevant, a replacement-candidate list, and space to show why each candidate is suitable or unavailable. For now, this is a static UI mockup apart from selecting a shift. Include a prominent but disabled “Vahvista sijainen” button.
A small “Päivän tapahtumat” section with fictional example entries, clearly presented as sample content.
A “Palauta esimerkkidata” control, visually present but not yet wired to any behavior.
Sample scenarios to represent visually
Include at least these fictional cases in the sample data and interface:
One shift that can be covered by a plausible replacement.
One candidate who is unavailable because they already have an overlapping shift from 10:00 to 12:00. Show this as an explanatory warning, not as a successful assignment.
One uncovered shift for which no suitable candidate is available. Show that it remains uncovered and provide a clear visual indication that dispatcher follow-up is needed.
Use fictional Finnish names such as Aino Laine, Elias Niemi, and Veera Salmi. Do not use real addresses, phone numbers, personal data, or real customer information.
Visual direction
Make the UI feel like a practical, trustworthy internal operations tool: calm, clear, and efficient. Use a light neutral background, restrained forest-green or teal accents, strong text contrast, compact status badges, and generous spacing. Avoid marketing-site sections, decorative hero imagery, excessive gradients, and unnecessary charts. Prioritize scanability and make uncovered shifts easy to spot without making the screen feel alarming.
Code structure
Use the project’s existing framework and conventions. Keep the UI components reusable and separate the fictional sample data from the presentation components.
Create a dedicated types.ts file with clean TypeScript interfaces for Shift, Cleaner, and Candidate, and a separate mockData.ts file for the fictional sample records. Add brief TODO comments at the points where I can later connect:
absence reporting
replacement eligibility
time-conflict validation
reassignment confirmation
activity-log updates
reset-to-sample-data behavior
Before finishing, summarize the files and components you created and explicitly list the behaviors that remain unimplemented so I can build them myself.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/fc59ecfc-cdd1-424a-a176-59c69acc56d5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
