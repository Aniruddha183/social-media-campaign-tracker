# Social Media Campaign Tracker Dashboard

A sleek, modern full-stack web application for managing social media campaigns. Built with Next.js 15, Tailwind CSS, Supabase, and Recharts.

## 🚀 Overview

Social Booster Media needed a tool to replace manual spreadsheet tracking. This dashboard allows marketing teams to:

- **Create & Manage Campaigns**: Full CRUD capabilities.
- **Visualize Performance**: Dynamic charts for status and platform distribution.
- **Generate Ideas**: Integrated AI-powered caption generator (Quotable API).
- **Track Budgets**: Real-time summary metrics.

## 🛠 Tech Stack

- **Frontend**: Next.js 15 (App Router), Tailwind CSS v4, Lucide React (Icons), Recharts (Visualization).
- **Backend**: Next.js API Routes (Serverless functions).
- **Database**: Supabase (PostgreSQL).
- **Deployment**: Vercel (Frontend/API), Supabase (DB).

## ⚡ Local Setup Instructions

1. **Clone the repository** (if applicable) or navigate to the project directory.

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Environment Setup**:
   Create a `.env.local` file in the root directory:

   ```bash
   cp .env.example .env.local
   ```

   Add your Supabase credentials:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   ```

4. **Database Setup**:
   - Go to your Supabase Dashboard -> SQL Editor.
   - Run the contents of the `schema.sql` file provided in this project's root.
     - This creates the `campaigns` table.
     - Sets up Row Level Security (RLS) policies.

5. **Run the Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 How to Test

### UI Testing

1. **Dashboard**: Navigate to `/dashboard`. Verify the summary cards and charts are empty or show data.
2. **Create Campaign**: Go to `/campaigns` -> Click "Add Campaign". Fill the form.
   - Test the "Generate Idea" button to fetch a quote.
   - Save.
3. **View**: Verify the new campaign appears in the list and the Dashboard charts update.
4. **Edit**: Click the pencil icon on a campaign, change the budget or status, and save.
5. **Delete**: Click the trash icon and confirm deletion.

### API Testing (Postman/cURL)

- **GET /api/campaigns**: List all campaigns.
- **POST /api/campaigns**: Create a campaign.
- **GET /api/campaigns/{id}**: Get details.
- **PUT /api/campaigns/{id}**: Update.
- **DELETE /api/campaigns/{id}**: Remove.

## 📡 API Endpoints

| Method | Endpoint              | Description                 |
| ------ | --------------------- | --------------------------- |
| GET    | `/api/campaigns`      | Fetch all campaigns         |
| POST   | `/api/campaigns`      | Create a new campaign       |
| GET    | `/api/campaigns/[id]` | Fetch single campaign by ID |
| PUT    | `/api/campaigns/[id]` | Update campaign details     |
| DELETE | `/api/campaigns/[id]` | Delete a campaign           |

## 🔗 Third-Party API Usage

We use the **Quotable API** (`https://api.quotable.io/random`) to generate creative text for campaign captions. This is integrated directly into the "Add/Edit Campaign" form.

## 📦 Deployment

1. **Push to GitHub**.
2. **Import to Vercel**.
3. **Add Environment Variables** in Vercel settings (Project Settings -> Environment Variables):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. **Deploy**.

---

_Built for the Advanced Agentic Coding Assessment._
