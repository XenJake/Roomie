export type Household = {
  id: string;
  name: string;
  emoji: string | null;
  invite_code: string;
  created_by: string;
  created_at: string;
};

export type HouseholdMember = {
  id: string;
  household_id: string;
  user_id: string;
  role: "owner" | "member";
  joined_at: string;
};
