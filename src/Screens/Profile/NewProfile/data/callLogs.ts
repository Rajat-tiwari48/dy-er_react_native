// export interface ContactData {
//   id: string;
//   name: string;
//   number: string;
//   time: string;
//   profilePic: string;
//   dateCategory: string;
// }

// export const callLogs: Record<string, ContactData[]> = {
//   connected: [
//     {
//       id: "1",
//       name: "Akash Sharma",
//       number: "+91 9624981234",
//       time: "3:27 PM",
//       profilePic: "https://randomuser.me/api/portraits/men/32.jpg",
//       dateCategory: "Today",
//     },
//     {
//       id: "2",
//       name: "Simran Bhatt",
//       number: "+91 9988123344",
//       time: "11:59 AM",
//       profilePic: "https://randomuser.me/api/portraits/women/12.jpg",
//       dateCategory: "Today",
//     },
//     {
//       id: "3",
//       name: "Ravi Rajput",
//       number: "+91 9001235551",
//       time: "Yesterday 8:15 PM",
//       profilePic: "https://randomuser.me/api/portraits/men/20.jpg",
//       dateCategory: "Yesterday",
//     },
//     {
//       id: "4",
//       name: "Anjali Mehra",
//       number: "+91 8484929934",
//       time: "Yesterday 10:42 AM",
//       profilePic: "https://randomuser.me/api/portraits/women/30.jpg",
//       dateCategory: "Yesterday",
//     },
//   ],

//   nonconnected: [
//     {
//       id: "5",
//       name: "Delivery Agent",
//       number: "+91 7985321242",
//       time: "Today 6:21 PM",
//       profilePic: "https://randomuser.me/api/portraits/men/56.jpg",
//       dateCategory: "Today",
//     },
//     {
//       id: "6",
//       name: "Bank Support",
//       number: "+91 18001234567",
//       time: "Yesterday 11:45 PM",
//       profilePic: "https://randomuser.me/api/portraits/men/44.jpg",
//       dateCategory: "Yesterday",
//     },
//     {
//       id: "7",
//       name: "Taxi Driver",
//       number: "+91 7023341198",
//       time: "Jan 17, 2025",
//       profilePic: "https://randomuser.me/api/portraits/men/80.jpg",
//       dateCategory: "January 2025",
//     }
//   ],

//   frequent: [
//     {
//       id: "8",
//       name: "Mom ❤️",
//       number: "+91 9823016543",
//       time: "Today 9:10 AM",
//       profilePic: "https://randomuser.me/api/portraits/women/50.jpg",
//       dateCategory: "Today",
//     },
//     {
//       id: "9",
//       name: "Best Friend 😎",
//       number: "+91 9876543201",
//       time: "Yesterday 1:17 PM",
//       profilePic: "https://randomuser.me/api/portraits/men/28.jpg",
//       dateCategory: "Yesterday",
//     },
//     {
//       id: "10",
//       name: "Office HR",
//       number: "+91 9811123456",
//       time: "3 days ago",
//       profilePic: "https://randomuser.me/api/portraits/women/15.jpg",
//       dateCategory: "Last Week",
//     },
//     {
//       id: "11",
//       name: "Swiggy Instamart",
//       number: "+91 8000011111",
//       time: "Last week",
//       profilePic: "https://randomuser.me/api/portraits/men/60.jpg",
//       dateCategory: "Last Week",
//     },
//   ],

//   favourites: [
//     {
//       id: "12",
//       name: "Priya ❤️",
//       number: "+91 9876541112",
//       time: "Today 7:45 PM",
//       profilePic: "https://randomuser.me/api/portraits/women/5.jpg",
//       dateCategory: "Today",
//     },
//     {
//       id: "13",
//       name: "Rohit Gaming 🎮",
//       number: "+91 9090127773",
//       time: "Yesterday 9:47 PM",
//       profilePic: "https://randomuser.me/api/portraits/men/14.jpg",
//       dateCategory: "Yesterday",
//     },
//     {
//       id: "14",
//       name: "Boss 👀",
//       number: "+91 9822337766",
//       time: "Last Month",
//       profilePic: "https://randomuser.me/api/portraits/men/3.jpg",
//       dateCategory: "January 2025",
//     }
//   ],
// };

export interface ContactData {
  id: string;
  name: string;
  number: string;
  time: string;
  profilePic: string;
  dateCategory: string;
}

export const callLogs: Record<
  "connected" | "nonconnected" | "frequent" | "favourites",
  ContactData[]
> = {
  connected: [
    {
      id: "1",
      name: "Akash Sharma",
      number: "+91 9624981234",
      time: "3:27 PM",
      profilePic: "https://randomuser.me/api/portraits/men/32.jpg",
      dateCategory: "Today",
    },
    {
      id: "2",
      name: "Simran Bhatt",
      number: "+91 9988123344",
      time: "11:59 AM",
      profilePic: "https://randomuser.me/api/portraits/women/12.jpg",
      dateCategory: "Today",
    },
    {
      id: "3",
      name: "Ravi Rajput",
      number: "+91 9001235551",
      time: "Yesterday 8:15 PM",
      profilePic: "https://randomuser.me/api/portraits/men/20.jpg",
      dateCategory: "Yesterday",
    },
    {
      id: "4",
      name: "Anjali Mehra",
      number: "+91 8484929934",
      time: "Yesterday 10:42 AM",
      profilePic: "https://randomuser.me/api/portraits/women/30.jpg",
      dateCategory: "Yesterday",
    },
  ],

  nonconnected: [
    {
      id: "5",
      name: "Delivery Agent",
      number: "+91 7985321242",
      time: "Today 6:21 PM",
      profilePic: "https://randomuser.me/api/portraits/men/56.jpg",
      dateCategory: "Today",
    },
    {
      id: "6",
      name: "Bank Support",
      number: "+91 18001234567",
      time: "Yesterday 11:45 PM",
      profilePic: "https://randomuser.me/api/portraits/men/44.jpg",
      dateCategory: "Yesterday",
    },
    {
      id: "7",
      name: "Taxi Driver",
      number: "+91 7023341198",
      time: "Jan 17, 2025",
      profilePic: "https://randomuser.me/api/portraits/men/80.jpg",
      dateCategory: "January 2025",
    }
  ],

  frequent: [
    {
      id: "8",
      name: "Mom ❤️",
      number: "+91 9823016543",
      time: "Today 9:10 AM",
      profilePic: "https://randomuser.me/api/portraits/women/50.jpg",
      dateCategory: "Today",
    },
    {
      id: "9",
      name: "Best Friend 😎",
      number: "+91 9876543201",
      time: "Yesterday 1:17 PM",
      profilePic: "https://randomuser.me/api/portraits/men/28.jpg",
      dateCategory: "Yesterday",
    },
    {
      id: "10",
      name: "Office HR",
      number: "+91 9811123456",
      time: "3 days ago",
      profilePic: "https://randomuser.me/api/portraits/women/15.jpg",
      dateCategory: "Last Week",
    },
    {
      id: "11",
      name: "Swiggy Instamart",
      number: "+91 8000011111",
      time: "Last week",
      profilePic: "https://randomuser.me/api/portraits/men/60.jpg",
      dateCategory: "Last Week",
    },
  ],

  favourites: [
    {
      id: "12",
      name: "Priya ❤️",
      number: "+91 9876541112",
      time: "Today 7:45 PM",
      profilePic: "https://randomuser.me/api/portraits/women/5.jpg",
      dateCategory: "Today",
    },
    {
      id: "13",
      name: "Rohit Gaming 🎮",
      number: "+91 9090127773",
      time: "Yesterday 9:47 PM",
      profilePic: "https://randomuser.me/api/portraits/men/14.jpg",
      dateCategory: "Yesterday",
    },
    {
      id: "14",
      name: "Boss 👀",
      number: "+91 9822337766",
      time: "Last Month",
      profilePic: "https://randomuser.me/api/portraits/men/3.jpg",
      dateCategory: "January 2025",
    }
  ],
};

