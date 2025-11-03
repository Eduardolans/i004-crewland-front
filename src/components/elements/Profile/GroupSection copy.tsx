import React, { useContext } from "react";
import { ProfileContext } from "@/context/ProfileContext";
import UserChatItem from "../Chat/UserChatCard/UserChatItem";
import HistorialHeader from "../headers/HistorialHeader";
import { ProfileContextInterface, FestivalInterface } from "@/interfaces/user";

interface GroupSectionProps {
  onDelete?: (index: number) => void;
}

interface Reservation {
  postId: string;
  date?: string;
  place?: string;
  isActive?: boolean;
  typeService?: "transport" | "accommodation" | "crew";
}

interface GroupWithFestival extends Reservation {
  festival?: FestivalInterface;
}

const GroupSection: React.FC<GroupSectionProps> = ({ onDelete }) => {
  const context = useContext(ProfileContext) as ProfileContextInterface;
  const { festivals } = context?.dataProfile || {
    festivals: {},
  };

  // Assuming reservations exist in dataProfile (you may need to adjust this)
  const reservations: Reservation[] = (context?.dataProfile as Record<string, unknown>)?.reservations as Reservation[] || [];

  const groups: GroupWithFestival[] =
    reservations?.map((reservation: Reservation) => ({
      ...reservation,
      festival: festivals && (festivals[reservation.postId] as FestivalInterface), // Relacionar reserva con su festival
    })) || [];

  return (
    <section className="flex flex-col w-full border-b-[1px] border-gray-200 gap-2 pb-4">
      <HistorialHeader
        festivalName={groups[0]?.festival?.name || ""}
        date={groups[0]?.date || ""}
        place={groups[0]?.place || ""}
        isActive={groups[0]?.isActive || false}
        typeService={groups[0]?.typeService}
        chatsLength={groups.length}
        showAddButton={true}
      />
      <div className="flex flex-col w-full ">
        {groups.map((group: GroupWithFestival, chatIndex: number) => (
          <UserChatItem
            key={chatIndex}
            avatar={group.festival?.avatar || "/users/default.png"}
            username={group.festival?.username || group.festival?.name || "Usuario"}
            onDelete={onDelete ? () => onDelete(chatIndex) : undefined}
          />
        ))}
      </div>
    </section>
  );
};

export default GroupSection;
