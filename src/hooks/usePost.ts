import { useState } from "react";

export interface CreatePostData {
  title: string;
  type?: "transport" | "accommodation" | "crew";
  maxParticipants: number;
  details?: string;
  participants: string[];
  festivalId?: string;
}

export default function usePost() {
  const [createdPost, setCreatedPost] = useState<CreatePostData>({
    title: "",
    type: undefined,
    maxParticipants: 0,
    details: "",
    participants: [],
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    if (name === "maxParticipants") {
      setCreatedPost((prev) => ({ ...prev, [name]: Number(value) || 0 }));
    } else {
      setCreatedPost((prev) => ({ ...prev, [name]: value }));
    }
  };

  return { createdPost, setCreatedPost, handleChange };
}
