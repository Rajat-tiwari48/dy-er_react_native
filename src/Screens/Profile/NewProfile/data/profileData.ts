// --- Type Definitions (Copied from ProfileScreen.tsx for standalone use) ---

interface TimeData {
  hour: string;
  minute: string;
}

interface PersonalDetail {
  id: string; // Unique ID for key generation
  label: string;
  value: string;
  iconName: string;
  iconType?: 'Ionicons' | 'Material' | 'FontAwesome';
  showCopy?: boolean;
}

interface AvailabilityData {
  isAvailable: boolean;
  statusLabel: string;
  subtext: string;
  time: TimeData;
}

interface MiniStatusData {
  initialValue: string;
  placeholder: string;
  onSubmit: (status: string) => void;
  onReset: () => void;
}

interface ProfileHeaderData {
  name: string;
  subtitle: string;
  avatarUrl?: string; // Optional real image URL
  onEdit: () => void;
  onShare: () => void;
  onGrid: () => void;
}

export interface ProfileData {
  header: ProfileHeaderData;
  businessCardAction: () => void;
  miniStatus: MiniStatusData;
  availability: AvailabilityData;
  // Details are split into a core section (like phone) and general personal details
  coreDetails: PersonalDetail[];
  personalDetails: PersonalDetail[];
}

// --- MOCK DATA IMPLEMENTATION ---

// Mock function stubs for actions
const navigate = (screen: string) => console.log(`Navigating to ${screen}`);
const handleSubmitStatus = (status: string) => console.log('Submitting Status:', status);
const handleResetStatus = () => console.log('Status Reset!');
const handleEdit = () => console.log('Edit Profile');
const handleShare = () => console.log('Share Profile');
const handleGrid = () => console.log('Show Grid');


/**
 * The primary data object used to render the entire ProfileScreen component.
 */
export const MOCK_PROFILE_DATA: ProfileData = {
  header: {
    name: "Peter Pastrana",
    subtitle: "Actor at Emma Studio",
    onEdit: handleEdit,
    onShare: handleShare,
    onGrid: handleGrid,
    avatarUrl: undefined, // Placeholder for a real image URL
  },
  
  businessCardAction: () => navigate('CreateBusinessStep1'),
  
  miniStatus: {
    initialValue: "Call for all electronics repairing. Available 24 x 7 in Hisar",
    placeholder: "Enter your mini status here...",
    onSubmit: handleSubmitStatus,
    onReset: handleResetStatus,
  },
  
  availability: {
    isAvailable: false, 
    statusLabel: 'Out of Station',
    subtext: 'Busy',
    time: { hour: '07', minute: '08' },
  },
  
  coreDetails: [
    {
      id: 'phone',
      label: "Phone", 
      value: "+97 0123456789", 
      showCopy: true,
      iconName: 'call-outline', 
    }
  ],
  
  personalDetails: [
    {
      id: 'blood',
      label: "Blood Group", 
      value: "A+",
      iconName: "water-outline", 
    },
    {
      id: 'home',
      label: "Home City", 
      value: "Bulandshahr, Uttar Pradesh, 203001, India",
      iconName: "home-outline",
    },
    {
      id: 'lives',
      label: "Lives In", 
      value: "Bulandshahr, Uttar Pradesh",
      iconName: "pin-outline",
    },
    {
      id: 'email',
      label: "Email Id", 
      value: "joe@joelectronics.in",
      showCopy: true,
      iconName: "mail-outline",
    },
    {
      id: 'upi',
      label: "UPI Id", 
      value: "0123456789@ybl",
      showCopy: true,
      iconName: "wallet-outline",
    },
  ],
};
