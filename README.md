# Workboard - Production Management Dashboard

A redesigned production work tracker that helps teams identify urgent work, monitor deadlines, and understand task ownership without going through all 50 jobs individually.

## Overview

The original dashboard displayed every job with nearly equal visual importance, making overdue and blocked work difficult to identify.

**Workboard** reorganizes the information into a clearer dashboard with priority indicators, summary cards, attention sections, and interactive filters.

## Key Design Questions

The dashboard is designed to answer three important questions within seconds:

1. **What needs attention right now?** - Highlights overdue, blocked, and urgent jobs.
2. **What deadlines are coming up?** - Shows overdue and due-today work clearly.
3. **Who is responsible?** - Displays assigned team members alongside client and brand information.

## Features

- **Dashboard summary:** Total jobs, overdue jobs, blocked jobs, and jobs due today.
- **Needs Attention section:** Highlights important work that requires immediate action.
- **Interactive search:** Search jobs by title, client, and other relevant details.
- **Filters:** Filter jobs by client, status, and priority.
- **Sidebar navigation:** Quickly switch between All Work, Needs Attention, and Blocked.
- **Team ownership:** Displays assigned team members for each job.
- **Responsive design:** Layout adapts to desktop and mobile screens.
- **Light and dark themes:** Switch between themes with a theme toggle.
- **Three data states:** Supports normal, empty, and overloaded (5x) datasets.

## Design Decisions

| Original layout | Redesigned approach | Why |
|---|---|---|
| All jobs had similar visual weight | Added summary cards | Important numbers are visible immediately. |
| Overdue and blocked jobs were mixed into the list | Added a Needs Attention section | Critical work becomes easier to identify. |
| Client information was repeated in the table | Grouped client and brand details | Reduces visual clutter. |
| All jobs appeared in one long list | Added search and filters | Makes finding specific work faster. |
| Basic navigation | Added dedicated All Work, Needs Attention, and Blocked views | Helps users focus on relevant work. |

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- JSON for data

No frameworks or additional package installations are required.

## Data Source

The dashboard reads the actual data from:

- `data/work-items.json` — Work items, statuses, priorities, owners, and due dates.
- `data/people-and-clients.json` — Team member details, clients, and brands.

The dashboard uses the `today` value provided in the work-items JSON file for deadline calculations.

No additional data fields were required.

## Demo States

The application supports three different dataset states:

- **Normal:** Original 50 work items.
- **Empty:** No work items, with an appropriate empty-state message.
- **Overloaded:** 5x the original dataset (250 work items).

You can test the states using these URLs:

| State | URL |
|---|---|
| Normal | `http://localhost:8000/` |
| Empty | `http://localhost:8000/?state=empty` |
| Overloaded | `http://localhost:8000/?state=overloaded` |

## Run Locally

No installation is needed.

1. Clone the repository:

   ```bash
   git clone https://github.com/KavyaGaur8/work-tracker-dashboard.git
   ```

2. Open the project folder:

   ```bash
   cd work-tracker-dashboard
   ```

3. Start a local server:

   ```bash
   python -m http.server 8000
   ```

4. Open `http://localhost:8000` in your browser.

**Note:** Do not open `index.html` directly using `file://`, because the browser may block JSON data fetching.

## AI Usage

AI tools were used as development assistants for brainstorming the dashboard structure, understanding implementation concepts, generating and refining code, and debugging issues.

The design decisions, code integration, and functionality were reviewed and tested during development.

## Repository

[GitHub — Workboard Dashboard](https://github.com/KavyaGaur8/work-tracker-dashboard)

---

**Built as a frontend internship assignment.**
