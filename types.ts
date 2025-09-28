
export interface Story {
  id: string;
  url: string;
  duration?: number;
}

export interface UserData {
  id: string;
  name: string;
  avatar: string;
  stories: Story[];
}
