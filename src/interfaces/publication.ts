// export interface UserInterface {
//   id: string | number;
//   name: string;
//   imgUser: string | null;
// }

// export interface publicationInterface {
//   id?: number;
//   userId?: string;
//   festivalId?: string;
//   type?: "transport" | "accommodation" | "crew";
// isActive?: boolean;
//   title?: string;
//   details?: string;
//   maxParticipants?: number;
//   participants?: (string | null)[]
//   creationDate?: string;
//   creationTime?: string;
//   imageUrl?: null;
//   user?: UserInterface;
// }

export interface UserInterface {
  id: string | number;
  name: string;
  imgUser: string | null;
}

export interface publicationInterface {
  id: number; // Required - every publication should have an ID
  userId: string; // Required - every publication should have an author
  festivalId: string; // Required - every publication should be associated with a festival
  type?: "transport" | "accommodation" | "crew"; // Optional - might be set by backend
  isActive?: boolean; // Optional - might be set by backend
  title: string; // Required - every publication should have a title
  details?: string; // Optional - might not have details
  maxParticipants?: number; // Optional - might not have a limit
  participants?: { name: string }[]; // Optional - might not have participants yet
  creationDate?: string; // Optional - could be set by backend
  creationTime?: string; // Optional - could be set by backend
  imageUrl?: string | null; // Optional - might not have an image
  user?: UserInterface; // Optional - might be populated later
}
