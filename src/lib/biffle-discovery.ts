import { biffleRequest } from "./biffle";

type CreatorRecord = {
  id: number;
  profile_pic_url?: string;
  description?: string;
  user_details: {
    first_name?: string;
    last_name?: string;
    status?: string;
  };
};

type LiveRoom = {
  room_id: number;
  title: string;
  host?: {
    creator_name?: string;
    username?: string;
  };
};

const statuses = new Map([
  ["online", "Online"],
  ["busy", "Busy"],
  ["live", "Live"],
  ["offline", "Away"],
]);

export async function getCreators(token: string) {
  const { data } = await biffleRequest<{ data: CreatorRecord[] }>(
    "creator_center/details/get-creators/?filter_type=Status",
    { token },
  );
  return data.map((creator) => {
    const user = creator.user_details;
    const name = [user.first_name, user.last_name].filter(Boolean).join(" ").trim();
    return {
      id: creator.id,
      name: name || "Creator",
      avatar: creator.profile_pic_url?.startsWith("https://") ? creator.profile_pic_url : null,
      description: creator.description,
      status: statuses.get(user.status ?? "") || "Unavailable",
    };
  });
}

export async function getLiveRooms(token: string) {
  const { data } = await biffleRequest<{ data: { lives: LiveRoom[] } }>(
    "live_manager/feed/",
    { token },
  );
  return data.lives;
}
