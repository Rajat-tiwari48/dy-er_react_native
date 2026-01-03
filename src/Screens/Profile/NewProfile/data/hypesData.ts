export type HypeItem = {
  name: string;
  image: string;
  time: string;
  total: number;
  viewed: number;
};

export const myHype: HypeItem = {
  name: "Add Hype",
  image: "https://randomuser.me/api/portraits/men/1.jpg",
  total: 13,
  viewed: 1,
  time: "",
};

export const initialHypes: HypeItem[] = [
  { name: "Aman Tyagbgbbfghvjhvjhvjhvjhjhhjghjgggjgbgbfbgbfi", image: "https://randomuser.me/api/portraits/men/2.jpg", time: "Today • 5:47 am", total: 8, viewed: 0 },
  { name: "Sarthak Sharma", image: "https://randomuser.me/api/portraits/men/3.jpg", time: "Today • 2:51 am", total: 16, viewed: 0 },
  { name: "Rahul Tyagi", image: "https://randomuser.me/api/portraits/men/4.jpg", time: "Yesterday • 6:12 pm", total: 15, viewed: 6 },
  { name: "Rishabh Yadav", image: "https://randomuser.me/api/portraits/men/5.jpg", time: "Yesterday • 3:39 pm", total: 10, viewed: 0 },
  { name: "Arvind Ghaziabad", image: "https://randomuser.me/api/portraits/men/6.jpg", time: "Yesterday • 2:57 pm", total: 10, viewed: 0 },
  { name: "Swevngfgfgta Singh", image: "https://randomuser.me/api/portraits/women/7.jpg", time: "Yesterday • 2:57 pm", total: 8, viewed: 5 },
];



// // data/hypes.data.ts
// import { HypeItem } from '../types/hypes.types';

// export const MY_HYPE_DATA: HypeItem = {
//   id: 'my-hype',
//   name: 'Add Hype',
//   image: 'https://randomuser.me/api/portraits/men/1.jpg',
//   time: '',
//   total: 13,
//   viewed: 1,
//   userId: 'current-user',
// };

// export const INITIAL_HYPES_DATA: HypeItem[] = [
//   {
//     id: 'hype-1',
//     name: 'Aman Tyagi',
//     image: 'https://randomuser.me/api/portraits/men/2.jpg',
//     time: 'Today • 5:47 am',
//     total: 8,
//     viewed: 0,
//   },
//   {
//     id: 'hype-2',
//     name: 'Sarthak Sharma',
//     image: 'https://randomuser.me/api/portraits/men/3.jpg',
//     time: 'Today • 2:51 am',
//     total: 16,
//     viewed: 0,
//   },
//   {
//     id: 'hype-3',
//     name: 'Rahul Tyagi',
//     image: 'https://randomuser.me/api/portraits/men/4.jpg',
//     time: 'Yesterday • 6:12 pm',
//     total: 15,
//     viewed: 15,
//   },
//   {
//     id: 'hype-4',
//     name: 'Rishabh Yadav',
//     image: 'https://randomuser.me/api/portraits/men/5.jpg',
//     time: 'Yesterday • 3:39 pm',
//     total: 10,
//     viewed: 10,
//   },
//   {
//     id: 'hype-5',
//     name: 'Arvind Ghaziabad',
//     image: 'https://randomuser.me/api/portraits/men/6.jpg',
//     time: 'Yesterday • 2:57 pm',
//     total: 10,
//     viewed: 10,
//   },
//   {
//     id: 'hype-6',
//     name: 'Sweta Singh',
//     image: 'https://randomuser.me/api/portraits/women/7.jpg',
//     time: 'Yesterday • 2:57 pm',
//     total: 8,
//     viewed: 8,
//   },
// ];

// export const MY_HYPES_DATA: HypeItem[] = [
//   {
//     id: 'my-hype-1',
//     name: '0 Views',
//     time: 'Today • 5:47 am',
//     image: 'https://randomuser.me/api/portraits/men/1.jpg',
//     total: 4,
//     viewed: 0,
//     userId: 'current-user',
//   },
//   {
//     id: 'my-hype-2',
//     name: '3 Views',
//     time: 'Today • 2:51 am',
//     image: 'https://randomuser.me/api/portraits/women/2.jpg',
//     total: 4,
//     viewed: 3,
//     userId: 'current-user',
//   },
// ];