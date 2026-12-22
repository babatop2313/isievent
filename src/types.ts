export type category = "CONF" | "MEET" | "PARTY" | "SPORT" | "MUSIC" | "OTHER";

export interface CampusEvent{
  id: number;
  title: string;
description: string;
date: String;
  category: category;
  location: string;
  capacity: number;
}

export type NewEvent = Omit<CampusEvent, "id">;
 
export interface User {
  id: number;
  email: string;
  name: string;
}
