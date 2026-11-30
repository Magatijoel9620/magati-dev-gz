# 🚀 Hempon.dev — Interactive Developer Portfolio

\<p align="center">
&#x20; \<img src="[https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=25&pause=1000&color=9FEF00&center=true&vCenter=true&width=750&lines=Welcome+to+Hempon.dev;Software+Engineering+%7C+Product+Development;Building+Digital+Experiences+That+Matter](https://readme-typing-svg.demolab.com?font=Fira+Code\&weight=600\&size=25\&pause=1000\&color=9FEF00\&center=true\&vCenter=true\&width=750\&lines=Welcome+to+Hempon.dev;Software+Engineering+%7C+Product+Development;Building+Digital+Experiences+That+Matter)" alt="Animated introduction" />
\</p>

\<p align="center">
&#x20; \*\*An interactive developer portfolio, digital product showcase, and playground for modern web experiences.\*\*
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/Next.js-Modern_Web-000000?style=for-the-badge&logo=next.js&logoColor=white](https://img.shields.io/badge/Next.js-Modern_Web-000000?style=for-the-badge\&logo=next.js\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/TypeScript-Strictly_Typed-3178C6?style=for-the-badge&logo=typescript&logoColor=white](https://img.shields.io/badge/TypeScript-Strictly_Typed-3178C6?style=for-the-badge\&logo=typescript\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/Tailwind_CSS-Styled-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white](https://img.shields.io/badge/Tailwind_CSS-Styled-06B6D4?style=for-the-badge\&logo=tailwindcss\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/Motion-Animations-FF4154?style=for-the-badge](https://img.shields.io/badge/Motion-Animations-FF4154?style=for-the-badge)" />
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/Status-Active_Development-9FEF00?style=flat-square](https://img.shields.io/badge/Status-Active_Development-9FEF00?style=flat-square)" />
&#x20; \<img src="[https://img.shields.io/badge/Experience-Interactive-8A2BE2?style=flat-square](https://img.shields.io/badge/Experience-Interactive-8A2BE2?style=flat-square)" />
&#x20; \<img src="[https://img.shields.io/badge/Focus-Product_Engineering-blue?style=flat-square](https://img.shields.io/badge/Focus-Product_Engineering-blue?style=flat-square)" />
\</p>

---

## ✨ Overview

**Hempon.dev** is a modern, interactive developer portfolio designed to bring software engineering, product development, and digital experiences together.

Rather than functioning as a conventional static portfolio, the platform combines an interactive playground architecture with real project information, dedicated application experiences, and product-facing delivery journeys.

The experience is powered by:

- 🎬 **Motion:** Smooth animations and transitions.
- 🌊 **Lenis:** Fluid scrolling and refined navigation experiences.
- 🖱️ **Pointer Interactions:** Interactive elements that respond to user movement.
- 🎨 **Modern UI:** Responsive layouts, carefully designed visual elements, and consistent branding.
- 🧩 **Centralized Content:** A shared application registry that keeps product information organized.

The interactive playground architecture serves as the presentation foundation while preserving the portfolio's original identity, project data, links, and supplied imagery.

## 🌟 Key Features

| Feature                   | Description                                                                |
| ------------------------- | -------------------------------------------------------------------------- |
| 🎭 Interactive Experience | Motion-powered transitions and interactive presentation elements.          |
| 🌊 Smooth Scrolling       | Lenis-powered scrolling experience.                                        |
| 🖱️ Pointer Interaction   | Responsive interactions that add depth to the interface.                   |
| 📱 Responsive Design      | Experiences designed for mobile, tablet, and desktop screens.              |
| 💼 Project Showcase       | A centralized presentation of software products and development work.      |
| 📦 Application Hub        | Dedicated product pages, download destinations, and user guides.           |
| 🔗 Product Navigation     | Connected application journeys with dedicated routes.                      |
| 🧩 Centralized Registry   | Application metadata managed from a shared source.                         |
| 🛠️ Developer Playground  | An environment for exploring interactive web technologies and UI patterns. |

## 🛠️ Technology Stack

| Technology   | Purpose                                 |
| ------------ | --------------------------------------- |
| Next.js      | Application framework and routing       |
| TypeScript   | Type-safe application development       |
| Tailwind CSS | Responsive styling and UI composition   |
| Motion       | Animations and interactive transitions  |
| Lenis        | Smooth scrolling                        |
| React        | Component-driven interface architecture |

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- Node.js (compatible with the project's Next.js version)
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone <repository-url>
cd <project-directory>
```

**2. Install dependencies**

```bash
npm install
```

**3. Start the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to explore the portfolio.

### Production Build

Verify the application before deployment:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## 📂 Application Architecture

The portfolio uses a centralized application registry to organize its software products and their associated presentation data.

### Applications Registry

The primary application metadata is maintained in:

```text
src/lib/apps.ts
```

This registry acts as the central reference for the public application experience.

When adding or modifying an application, ensure that its metadata remains consistent with:

- Application routes.
- Product descriptions and presentation details.
- Download destinations.
- User documentation.
- Associated marketing pages.

### Recommended Project Areas

```text
src/
├── app/                 # Application routes and page experiences
├── components/          # Shared interface components
├── lib/
│   └── apps.ts          # Centralized application registry
└── ...
```

*The structure above highlights the primary documented areas, not an exhaustive representation of every project directory.*

## 📱 Application Ecosystem & Routes

The portfolio includes dedicated application experiences beyond the main project showcase.

### Application Hub

| Route   | Purpose                       |
| ------- | ----------------------------- |
| `/apps` | Central application directory |

### Product Experiences

| Application        | Main Route         | Downloads                   | User Guide                    |
| ------------------ | ------------------ | --------------------------- | ----------------------------- |
| 🌱 Farmora         | `/farmora`         | `/farmora/download`         | `/farmora/user-guide`         |
| 🧾 InvoiceEasy     | `/invoice-easy`    | `/invoice-easy/download`    | `/invoice-easy/user-guide`    |
| 🏠 Landlord Ledger | `/landlord-ledger` | `/landlord-ledger/download` | `/landlord-ledger/user-guide` |
| 🤖 DevPilot        | `/devpilot`        | —                           | `/devpilot/user-guide`        |
| 💰 FinAI           | `/finai`           | —                           | `/finai/user-guide`           |
| 🏛️ CivicForge     | `/civicforge`      | —                           | `/civicforge/user-guide`      |

### Additional Routes & Compatibility

- `/farmora/update.json` — Farmora release metadata endpoint.
- `/clarity-solution` — Redirects to the preserved Clarity portfolio case study.

**Download integrity:** Application download destinations retain the original Google Drive release IDs from the supplied application pages. These destinations should be preserved when updating product pages or restructuring routes.

## 🔄 Managing Applications & Future Updates

The application ecosystem is designed around centralized management.

To introduce a new application:

1. Add its metadata to `src/lib/apps.ts`.
2. Create or update its dedicated application route.
3. Configure its download experience where applicable.
4. Add the corresponding user guide.
5. Verify navigation and all internal/external destinations.
6. Test the complete application journey.
7. Run a production build before deployment.

For the detailed implementation workflow and maintenance checklist, refer to:

📖 [**APPS_SECTION_GUIDE.md**](./APPS_SECTION_GUIDE.md)

## 🧪 Development & Quality Checks

Before publishing changes, verify:

- [ ] Application builds successfully.
- [ ] Main navigation and application routes work.
- [ ] Application registry reflects the correct product information.
- [ ] Download links resolve to the intended releases.
- [ ] User guides are accessible.
- [ ] Responsive layouts work across mobile, tablet, and desktop.
- [ ] Animations and scrolling interactions behave correctly.
- [ ] No unnecessary changes have been made to original project assets or identity.

## 🌍 Deployment

The project is structured as a modern Next.js application and can be deployed to a compatible hosting platform.

Typical production workflow:

```bash
npm install
npm run build
npm run start
```

Ensure the production environment, deployment configuration, and any required environment variables are correctly configured.

## 🧭 Project Philosophy

Hempon.dev is more than a collection of project screenshots.

It represents an evolving body of work focused on:

- 💡 Solving practical problems through software.
- ⚙️ Building functional digital products.
- 🎨 Creating intuitive and engaging user experiences.
- 🚀 Exploring modern development technologies.
- 🔗 Connecting products with meaningful user journeys.

**Build with purpose. Design with intention. Ship solutions that matter.**

---

\<p align="center">
&#x20; \<strong>Designed & Developed by Joel Hempon\</strong>
&#x20; \<br/>
&#x20; \<a href="[https://hempongroup.co.ke](https://hempongroup.co.ke)">Hempon Group\</a>
&#x20; ·
&#x20; \<a href="[https://portfolio.hempongroup.co.ke](https://portfolio.hempongroup.co.ke)">Portfolio\</a>
\</p>

\<p align="center">
&#x20; \<sub>© Joel Hempon · All rights reserved.\</sub>
\</p>
