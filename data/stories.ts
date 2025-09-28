
import type { UserData } from '../types';

export const usersWithStories: UserData[] = [
  {
    id: 'user1',
    name: "Akhand Singh",
    avatar: "https://picsum.photos/seed/user1/200/200",
    stories: [
      { id: 'story1a', url: "https://picsum.photos/seed/story1a/1080/1920" },
      { id: 'story1b', url: "https://picsum.photos/seed/story1b/1080/1920" },
      { id: 'story1c', url: "https://picsum.photos/seed/story1c/1080/1920", duration: 7000 },
    ],
  },
  {
    id: 'user2',
    name: "Ravi",
    avatar: "https://picsum.photos/seed/user2/200/200",
    stories: [
      { id: 'story2a', url: "https://picsum.photos/seed/story2a/1080/1920" },
    ],
  },
  {
    id: 'user3',
    name: "Nagesh",
    avatar: "https://picsum.photos/seed/user3/200/200",
    stories: [
      { id: 'story3a', url: "https://picsum.photos/seed/story3a/1080/1920" },
      { id: 'story3b', url: "https://picsum.photos/seed/story3b/1080/1920" },
    ],
  },
    {
    id: 'user4',
    name: "Abhinandan",
    avatar: "https://picsum.photos/seed/user4/200/200",
    stories: [
      { id: 'story4a', url: "./photos/Akhand.jpeg" },
      { id: 'story4b', url: "https://picsum.photos/seed/story4b/1080/1920", duration: 3000 },
      { id: 'story4c', url: "./photos/green.webp" },
      { id: 'story4d', url: "https://picsum.photos/seed/story4d/1080/1920" },
    ],
  },
  {
    id: 'user5',
    name: "Akhash Singh",
    avatar: "https://picsum.photos/seed/user5/200/200",
    stories: [
      { id: 'story5a', url: "https://picsum.photos/seed/story5a/1080/1920" },
    ],
  },
];
