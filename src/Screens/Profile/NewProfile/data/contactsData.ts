// contactsData.ts
import { ImageSourcePropType } from "react-native";

// Contact interface
export interface Contact {
  id: string;
  name: string;
  image: ImageSourcePropType;
  group: string; // e.g., "Family", "Friends", "Work"
  blood?: string; // e.g., "A+", "B-", optional
}

// Sample contacts data
export const contactsData: Contact[] = [
  {
    id: "1",
    name: "Biya Sharma",
    image: require("../../../../Assets/Images/photo1.png"),
    group: "Family",
    blood: "A+",
  },
  {
    id: "2",
    name: "Aman Verma",
    image: require("../../../../Assets/Images/photo2.png"),
    group: "Friends",
    blood: "B+",
  },
  {
    id: "3",
    name: "Priya Singh",
    image: require("../../../../Assets/Images/photo1.png"),
    group: "Work",
    blood: "AB+",
  },
  {
    id: "4",
    name: "Karan Patel",
    image: require("../../../../Assets/Images/photo2.png"),
    group: "Family",
    blood: "A+",
  },
  {
    id: "5",
    name: "Vneha Mehta",
    image: require("../../../../Assets/Images/photo1.png"),
    group: "Friends",
    blood: "AB+",
  },
  {
    id: "6",
    name: "Gohit Gupta",
    image: require("../../../../Assets/Images/photo2.png"),
    group: "Work",
    blood: "B+",
  },
  {
    id: "7",
    name: "Kimran Kaur",
    image: require("../../../../Assets/Images/photo1.png"),
    group: "Public",
    blood: "O+",
  },
  {
    id: "8",
    name: "Vivek Yadav",
    image: require("../../../../Assets/Images/photo2.png"),
    group: "Public",
    blood: "B+",
  },
  {
    id: "9",
    name: "Neha Reddy",
    image: require("../../../../Assets/Images/photo1.png"),
    group: "Work",
    blood: "A-",
  },
  {
    id: "10",
    name: "Arjun Nair",
    image: require("../../../../Assets/Images/photo2.png"),
    group: "Old Friends",
    blood: "A-",
    },
    {
    id: "1",
    name: "Biya Sharma",
    image: require("../../../../Assets/Images/photo1.png"),
    group: "Old Family",
    blood: "B-",
  },
  {
    id: "2",
    name: "Aman Verma",
    image: require("../../../../Assets/Images/photo2.png"),
    group: "New Friends",
    blood: "B-",
  },
  {
    id: "3",
    name: "Priya Singh",
    image: require("../../../../Assets/Images/photo1.png"),
    group: "Good Work",
    blood: "O-",
  },
  {
    id: "4",
    name: "Karan Patel",
    image: require("../../../../Assets/Images/photo2.png"),
    group: "Fav. Family",
    blood: "O-",
  },
  {
    id: "5",
    name: "Sneha Mehta",
    image: require("../../../../Assets/Images/photo1.png"),
    group: "Friends",
    blood: "O+",
  },
  {
    id: "6",
    name: "Rohit Gupta",
    image: require("../../../../Assets/Images/photo2.png"),
    group: "Work",
    blood: "A+",
  },
  {
    id: "7",
    name: "Himran Kaur",
    image: require("../../../../Assets/Images/photo1.png"),
    group: "Friends",
    blood: "AB-",
  },
  {
    id: "8",
    name: "Vivek Yadav",
    image: require("../../../../Assets/Images/photo2.png"),
    group: "Fav. Family",
    blood: "AB+",
  },
  {
    id: "9",
    name: "Neha Reddy",
    image: require("../../../../Assets/Images/photo1.png"),
    group: "Work",
    blood: "B+",
  },
  {
    id: "10",
    name: "Arjun Nair",
    image: require("../../../../Assets/Images/photo2.png"),
    group: "New Friends",
    blood: "A+",
    },
    {
    id: "1",
    name: "Ciya Sharma",
    image: require("../../../../Assets/Images/photo1.png"),
    group: "Fev. Family",
    blood: "B-",
  },
  {
    id: "2",
    name: "Cman Verma",
    image: require("../../../../Assets/Images/photo2.png"),
    group: "NewFriends",
    blood: "B-",
  },
  {
    id: "3",
    name: "Lriya Singh",
    image: require("../../../../Assets/Images/photo1.png"),
    group: "Work",
    blood: "O-",
  },
  {
    id: "4",
    name: "Karan Patel",
    image: require("../../../../Assets/Images/photo2.png"),
    group: "Family",
    blood: "O-",
  },
  {
    id: "5",
    name: "Bneha Mehta",
    image: require("../../../../Assets/Images/photo1.png"),
    group: "Friends",
    blood: "O+",
  },
  {
    id: "6",
    name: "Kohit Gupta",
    image: require("../../../../Assets/Images/photo2.png"),
    group: "Work",
    blood: "A+",
  },
  {
    id: "7",
    name: "Himran Kaur",
    image: require("../../../../Assets/Images/photo1.png"),
    group: "Friends",
    blood: "AB-",
  },
  {
    id: "8",
    name: "Nivek Yadav",
    image: require("../../../../Assets/Images/photo2.png"),
    group: "Family",
    blood: "AB+",
  },
  {
    id: "9",
    name: "Gha Reddy",
    image: require("../../../../Assets/Images/photo1.png"),
    group: "Work",
    blood: "B+",
  },
  {
    id: "10",
    name: "Rjun Nair",
    image: require("../../../../Assets/Images/photo2.png"),
    group: "Friends",
    blood: "A+",

    },
     {
    id: "10",
    name: "Hjun Nair",
    image: require("../../../../Assets/Images/photo2.png"),
    group: "",
    blood: "A+",
    },
     {
    id: "10",
    name: "Kjun Nair",
    image: require("../../../../Assets/Images/photo2.png"),
    group: "",
    blood: "B+",
    },
     {
    id: "10",
    name: "Auun Nair",
    image: require("../../../../Assets/Images/photo2.png"),
    group: "",
    blood: "O+",
    },
    
];
