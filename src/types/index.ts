export interface Campaign {
  id: string;
  campaign_name: string;
  platform: "Instagram" | "Facebook" | "Twitter" | "LinkedIn";
  status: "Planned" | "Active" | "Completed";
  budget: number;
  start_date: string;
  end_date: string;
  notes?: string;
  created_at?: string;
}

export type NewCampaign = Omit<Campaign, "id" | "created_at">;
