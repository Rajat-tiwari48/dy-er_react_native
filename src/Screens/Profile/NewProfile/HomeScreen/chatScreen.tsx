import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
  Image,
  Modal,
  ScrollView,
  Dimensions,
} from 'react-native';

//  SVG ICON IMPORTS (fix filenames yourself)
import MicIcon from '../../../../Assets/icn/mic.svg';
import SendIcon from '../../../../Assets/icn/SendIcon.svg';
import PlusIcon from '../../../../Assets/icn/add.svg';
import MapPinIcon from '../../../../Assets/icn/Location.svg';
import VideoIcon from '../../../../Assets/icn/VedioIcon.svg';
import FileIcon from '../../../../Assets/icn/add.svg';
import PhoneIcon from '../../../../Assets/icn/caller.svg';
import PersonIcon from '../../../../Assets/icn/person.svg';
import SearchIcon from '../../../../Assets/icn/search.svg';
import SaveIcon from '../../../../Assets/icn/addContact.svg';
import MessageIcon from '../../../../Assets/icn/message.svg';
import HeaderBack from '../components/HeaderBack';
import Colors from "../../../../Theme/Colors";
import { fontSize } from "../../../../Theme/Fonts";

const {width, height} = Dimensions.get('window');

interface Contact {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread?: number;
}

interface Message {
  id: string;
  type: 'text' | 'image' | 'location' | 'audio' | 'file' | 'contact';
  content: string;
  sender: 'me' | 'other';
  time: string;
  images?: string[];
  location?: {address: string; lat: number; lng: number};
  fileName?: string;
}

const chatStorage: {[key: string]: Message[]} = {};

const ChatUIScreen = () => {
  const [currentScreen, setCurrentScreen] = useState<'messages' | 'chat'>(
    'messages',
  );
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  const contacts: Contact[] = [
    {
      id: '1',
      name: 'Annie Bee',
      avatar: '👩',
      lastMessage: 'Good morning, did you sleep well?',
      time: 'Today',
      unread: 1,
    },
    {
      id: '2',
      name: 'Jason Momo',
      avatar: '👨',
      lastMessage: 'Good morning, did you sleep well?',
      time: 'Yesterday',
    },
    {
      id: '3',
      name: 'Annie Bee',
      avatar: '👩',
      lastMessage: 'Good morning, did you sleep well?',
      time: 'Today',
    },
    {
      id: '4',
      name: 'Jason Momo',
      avatar: '👨',
      lastMessage: 'Good morning, did you sleep well?',
      time: 'Today',
    },
    {
      id: '5',
      name: 'Annie Bee',
      avatar: '👩',
      lastMessage: 'Good morning, did you sleep well?',
      time: 'Today',
      unread: 1,
    },
    {
      id: '6',
      name: 'Jason Momo',
      avatar: '👨',
      lastMessage: 'Good morning, did you sleep well?',
      time: 'Today',
    },
  ];

  const openChat = (contact: Contact) => {
    setSelectedContact(contact);
    setCurrentScreen('chat');
  };

  const goBack = () => {
    setCurrentScreen('messages');
    setSelectedContact(null);
  };

  return (
    <View style={styles.container}>
      {currentScreen === 'messages' ? (
        <MessagesScreen contacts={contacts} onOpenChat={openChat} />
      ) : (
        <ChatScreen contact={selectedContact!} onGoBack={goBack} />
      )}
    </View>
  );
};

//          MESSAGE LIST
const MessagesScreen = ({
  contacts,
  onOpenChat,
}: {
  contacts: Contact[];
  onOpenChat: (c: Contact) => void;
}) => {
  return (
    <View style={styles.messagesScreen}>
      {/* NEW HEADER */}
      <HeaderBack title="Messages" backgroundColor={Colors.f5} color={Colors.hex_000} />

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <SearchIcon width={20} height={20} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search Messages"
          placeholderTextColor={Colors.hex_999}
        />
        <TouchableOpacity>
          <MicIcon width={20} height={20} />
        </TouchableOpacity>
      </View>

      {/* List */}
      <FlatList
        data={contacts}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <TouchableOpacity
            style={styles.messageItem}
            onPress={() => onOpenChat(item)}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{item.avatar}</Text>
            </View>

            <View style={styles.messageContent}>
              <View style={styles.messageHeader}>
                <Text style={styles.contactName}>{item.name}</Text>
                <Text style={styles.messageTime}>{item.time}</Text>
              </View>

              <Text style={styles.lastMessage}>{item.lastMessage}</Text>
            </View>

            {item.unread && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>{item.unread}</Text>
              </View>
            )}
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

//          CHAT SCREEN

const ChatScreen = ({
  contact,
  onGoBack,
}: {
  contact: Contact;
  onGoBack: () => void;
}) => {
  const [messages, setMessages] = useState<Message[]>(
    chatStorage[contact.id] || [
      {
        id: '1',
        type: 'image',
        content: '',
        sender: 'other',
        time: '10:32',
        images: ['design1', 'design2', 'design3', 'design4'],
      },
      {
        id: '2',
        type: 'text',
        content: 'Look at these designs.',
        sender: 'other',
        time: '10:33',
      },
      {
        id: '3',
        type: 'image',
        content: '',
        sender: 'other',
        time: '10:34',
        images: ['design5', 'design6'],
      },
      {
        id: '4',
        type: 'location',
        content: '',
        sender: 'other',
        time: '10:35',
        location: {
          address: '3491 Ranchview Dr. Richards',
          lat: 40.7128,
          lng: -74.006,
        },
      },
      {
        id: '5',
        type: 'text',
        content: "This is the location of the client's business office",
        sender: 'other',
        time: '10:36',
      },
      {
        id: '6',
        type: 'location',
        content: '',
        sender: 'other',
        time: '10:40',
        location: {
          address: '3491 Ranchview Dr. Richards',
          lat: 40.7128,
          lng: -74.006,
        },
      },
      {
        id: '7',
        type: 'text',
        content: 'Can I come over?',
        sender: 'me',
        time: '10:50',
      },
      {
        id: '8',
        type: 'text',
        content: "Of course, let me know if you're on your way",
        sender: 'other',
        time: '10:50',
      },
      {id: '9', type: 'audio', content: '0:20', sender: 'other', time: '10:52'},
      {
        id: '10',
        type: 'text',
        content: 'Good morning, did you sleep well?',
        sender: 'other',
        time: '10:55',
      },
      {
        id: '11',
        type: 'text',
        content: 'Check out the updates in the images below! →',
        sender: 'other',
        time: '10:55',
      },
      {
        id: '12',
        type: 'image',
        content: '',
        sender: 'other',
        time: '10:56',
        images: ['design7', 'design8'],
      },
      {
        id: '13',
        type: 'image',
        content: '',
        sender: 'other',
        time: '10:58',
        images: ['design9', 'design10'],
      },
      {
        id: '14',
        type: 'file',
        content: 'Medium Size Image Name.png',
        sender: 'other',
        time: '11:00',
        fileName: 'Medium Size Image Name.png',
      },
      {
        id: '15',
        type: 'file',
        content: 'Extra Large Sized Image Na....png',
        sender: 'other',
        time: '11:01',
        fileName: 'Extra Large Sized Image Name.png',
      },
      {
        id: '16',
        type: 'contact',
        content: 'Mrs. Doyle',
        sender: 'other',
        time: '11:02',
      },
    ],
  );

  const [inputText, setInputText] = useState('');
  const [showAttachMenu, setShowAttachMenu] = useState(false);

  const sendMessage = () => {
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      type: 'text',
      content: inputText,
      sender: 'me',
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const updated = [...messages, newMessage];
    setMessages(updated);
    chatStorage[contact.id] = updated;

    setInputText('');
  };

  const handleAttachment = (type: string) => {
    setShowAttachMenu(false);

    let newMessage: Message;

    if (type === 'location') {
      newMessage = {
        id: Date.now().toString(),
        type: 'location',
        content: '',
        sender: 'me',
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        location: {address: 'Current Location', lat: 40.7128, lng: -74.006},
      };
    } else if (type === 'image') {
      newMessage = {
        id: Date.now().toString(),
        type: 'image',
        content: '',
        sender: 'me',
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        images: ['image1', 'image2'],
      };
    } else if (type === 'video') {
      newMessage = {
        id: Date.now().toString(),
        type: 'file',
        content: 'Video.mp4',
        sender: 'me',
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        fileName: 'Video.mp4',
      };
    } else if (type === 'document') {
      newMessage = {
        id: Date.now().toString(),
        type: 'file',
        content: 'Document.pdf',
        sender: 'me',
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        fileName: 'Document.pdf',
      };
    } else return;

    const updated = [...messages, newMessage];
    setMessages(updated);
    chatStorage[contact.id] = updated;
  };

  const renderMessage = (message: Message) => {
    const isMine = message.sender === 'me';

    return (
      <View
        key={message.id}
        style={[
          styles.messageBubbleContainer,
          isMine && styles.myMessageContainer,
        ]}>
        <View
          style={[
            styles.messageBubble,
            isMine ? styles.myMessage : styles.otherMessage,
          ]}>
          {message.type === 'text' && (
            <Text style={[styles.messageText, isMine && styles.myMessageText]}>
              {message.content}
            </Text>
          )}

          {/* IMAGES */}
          {message.type === 'image' && message.images && (
            <View style={styles.imageGrid}>
              {message.images.map((img, idx) => (
                <View
                  key={idx}
                  style={[
                    styles.imageBox,
                    message.images?.length === 2 && styles.imageBoxHalf,
                  ]}>
                  <View style={styles.imagePlaceholder}>
                    <Text style={styles.imagePlaceholderText}>📷</Text>
                  </View>
                </View>
              ))}
            </View>
          )}

          {/* LOCATION */}
          {message.type === 'location' && message.location && (
            <View style={styles.locationContainer}>
              <View style={styles.mapPlaceholder}>
                <MapPinIcon width={30} height={30} />
                <Text style={styles.locationText}>
                  📍 {message.location.address}
                </Text>
              </View>

              <TouchableOpacity style={styles.directionsButton}>
                <SendIcon width={16} height={16} />
                <Text style={styles.directionsText}>Get Directions</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* AUDIO */}
          {message.type === 'audio' && (
            <View style={styles.audioContainer}>
              <View style={styles.audioButton}>
                <Text style={styles.audioIcon}>▶</Text>
              </View>

              <View style={styles.audioWave}>
                <Text style={styles.audioWaveText}>▁▃▅▇▅▃▁▃▅</Text>
              </View>

              <Text style={styles.audioDuration}>{message.content}</Text>
            </View>
          )}

          {/* FILE */}
          {message.type === 'file' && (
            <View style={styles.fileContainer}>
              <View style={styles.fileIcon}>
                <FileIcon width={24} height={24} />
              </View>

              <View style={styles.fileInfo}>
                <Text style={styles.fileName}>{message.fileName}</Text>
                <Text style={styles.fileSize}>2.5 MB</Text>
              </View>
            </View>
          )}

          {/* CONTACT
          {message.type === 'contact' && (
            <View style={styles.contactContainer}>
              <View style={styles.contactAvatar}>
                <MicIcon width={20} height={20} />
              </View>

              <View style={styles.contactInfo}>
                <Text style={styles.contactDetailName}>{message.content}</Text>
                <Text style={styles.contactNumber}>View contact</Text>
              </View>

              <TouchableOpacity style={styles.messageButton}>
                <Text style={styles.messageButtonText}>Message</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.saveContactButton}>
                <Text style={styles.saveContactText}>Save Contact</Text>
              </TouchableOpacity>
            </View>
          )} */}
          {message.type === 'contact' && (
            <View style={styles.contactCard}>
              {/* Top Contact Info Card */}
              <View style={styles.contactTopCard}>
                <Image
                  source={{uri: 'https://picsum.photos/200'}}
                  style={styles.contactImage}
                />
                <View style={{flex: 1}}>
                  <Text style={styles.contactNameText}>Mrs. Doyle</Text>
                  <Text style={styles.contactSubText}>Paediatrician</Text>
                </View>
              </View>

              {/* Bottom Buttons */}
              <View style={styles.contactButtonsRow}>
                <TouchableOpacity style={styles.contactBtnBlack}>
                  <View style={styles.iconWithText}>
                    <MessageIcon width={18} height={18} />
                    <Text style={styles.contactBtnBlackText}>Message</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.contactBtnBlack}>
                  <View style={styles.iconWithText}>
                    <SaveIcon width={18} height={18} />
                    <Text style={styles.contactBtnBlackText}>Save Contact</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* TIME */}
          <Text style={[styles.bubbleTime, isMine && styles.bubbleMyTime]}>
            {message.time}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.chatScreen}>
      {/* Updated Header */}
      <HeaderBack title={contact.name} backgroundColor={Colors.hex_fff} color={Colors.hex_000} />

      <ScrollView
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}>
        <Text style={styles.dateHeader}>Tue 12 Aug, 2025</Text>
        {messages.map(renderMessage)}
      </ScrollView>

      {/* INPUT */}
      <View style={styles.inputContainer}>
        <TouchableOpacity
          style={styles.attachButton}
          onPress={() => setShowAttachMenu(!showAttachMenu)}>
          <PlusIcon width={24} height={24} />
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          placeholder="Message"
          placeholderTextColor={Colors.hex_999}
          value={inputText}
          onChangeText={setInputText}
          multiline
        />

        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <SendIcon width={20} height={20} fill={Colors.hex_fff} />
        </TouchableOpacity>
      </View>

      {/* ATTACHMENT MENU */}
      <Modal
        visible={showAttachMenu}
        transparent
        animationType="fade"
        onRequestClose={() => setShowAttachMenu(false)}>
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowAttachMenu(false)}>
          <View style={styles.attachMenu}>
            <TouchableOpacity
              style={styles.attachOption}
              onPress={() => handleAttachment('location')}>
              <View style={[styles.attachIcon, {backgroundColor: Colors.hex_4CAF50}]}>
                <MapPinIcon width={24} height={24} fill={Colors.hex_fff} />
              </View>
              <Text style={styles.attachLabel}>Location</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.attachOption}
              onPress={() => handleAttachment('image')}>
              <View style={[styles.attachIcon, {backgroundColor: Colors.hex_9C27B0}]}>
                <Text style={styles.attachIconText}>🖼️</Text>
              </View>
              <Text style={styles.attachLabel}>Gallery</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.attachOption}
              onPress={() => handleAttachment('video')}>
              <View style={[styles.attachIcon, {backgroundColor: Colors.hex_FF5722}]}>
                <VideoIcon width={24} height={24} />
              </View>
              <Text style={styles.attachLabel}>Video</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.attachOption}
              onPress={() => handleAttachment('document')}>
              <View style={[styles.attachIcon, {backgroundColor: Colors.hex_2196F3}]}>
                <FileIcon width={24} height={24} />
              </View>
              <Text style={styles.attachLabel}>Document</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

//             STYLES

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Colors.hex_fff},
  messagesScreen: {flex: 1},

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    marginTop: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    paddingHorizontal: 12,
    paddingVertical: 1,
    borderRadius: 22,
    borderColor: Colors.hex_e0e0e0,
    borderWidth: 1,
  },
  searchIcon: {marginRight: 8, fontSize: fontSize.font16},
  searchInput: {flex: 1, fontSize: fontSize.font16, color: Colors.hex_000},

  messageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.hex_e0e0e0,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: Colors.hex_E8E8E8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {fontSize: fontSize.font24},
  messageContent: {flex: 1},
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  contactName: {fontSize: fontSize.font16, fontWeight: '600', color: Colors.hex_000},
  messageTime: {fontSize: fontSize.font12, color: Colors.hex_999},
  lastMessage: {fontSize: fontSize.font14, color: Colors.hex_666},

  unreadBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.hex_000,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unreadText: {color: Colors.hex_fff, fontSize: fontSize.font12, fontWeight: '600'},

  chatScreen: {flex: 1, backgroundColor: Colors.hex_fff},

  messagesContainer: {flex: 1},
  messagesContent: {padding: 16},

  dateHeader: {
    textAlign: 'center',
    color: Colors.hex_999,
    fontSize: fontSize.font12,
    marginVertical: 16,
  },

  messageBubbleContainer: {marginBottom: 12, alignItems: 'flex-start'},
  myMessageContainer: {alignItems: 'flex-end'},

  messageBubble: {
    maxWidth: '90%',
    padding: 12,
    borderRadius: 16,
  },
  otherMessage: {backgroundColor: Colors.hex_f0f0f0, borderBottomLeftRadius: 4},
  myMessage: {backgroundColor: Colors.hex_000, borderBottomRightRadius: 4},
  messageText: {fontSize: fontSize.font15, color: Colors.hex_000, lineHeight: 20},
  myMessageText: {color: Colors.hex_fff},

  bubbleTime: {
    fontSize: fontSize.font10,
    color: Colors.hex_999,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  bubbleMyTime: {color: Colors.hex_ccc},

  imageGrid: {flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginBottom: 4},

  imageBox: {
    width: 80,
    height: 80,
    backgroundColor: Colors.hex_e0e0e0,
    borderRadius: 8,
    overflow: 'hidden',
  },
  imageBoxHalf: {width: 100, height: 100},

  imagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.f5,
  },
  imagePlaceholderText: {fontSize: fontSize.font32},

  locationContainer: {width: 250},
  mapPlaceholder: {
    height: 150,
    backgroundColor: Colors.hex_E8F5E9,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationText: {fontSize: fontSize.font12, color: Colors.hex_333, marginTop: 8},

  directionsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    gap: 8,
  },
  directionsText: {color: Colors.hex_3D3D3D, fontSize: fontSize.font14, fontWeight: '600'},

  audioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minWidth: 200,
  },
  audioButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.hex_fff,
    justifyContent: 'center',
    alignItems: 'center',
  },
  audioIcon: {fontSize: fontSize.font12},
  audioWave: {flex: 1},
  audioWaveText: {color: Colors.hex_666, fontSize: fontSize.font16, letterSpacing: 2},
  audioDuration: {fontSize: fontSize.font12, color: Colors.hex_666},

  fileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minWidth: 280,
  },
  fileIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: Colors.hex_fff,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fileInfo: {flex: 1},
  fileName: {fontSize: fontSize.font14, color: Colors.hex_000, fontWeight: '500'},
  fileSize: {fontSize: fontSize.font12, color: Colors.hex_666, marginTop: 2},

  contactContainer: {minWidth: 250},
  contactAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.hex_e0e0e0,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  contactInfo: {marginBottom: 8},
  contactDetailName: {fontSize: fontSize.font16, fontWeight: '600', color: Colors.hex_000},
  contactNumber: {fontSize: fontSize.font12, color: Colors.hex_666, marginTop: 2},

  messageButton: {
    backgroundColor: Colors.hex_000,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
    alignItems: 'center',
  },
  messageButtonText: {color: Colors.hex_fff, fontSize: fontSize.font14, fontWeight: '600'},

  saveContactButton: {
    borderWidth: 1,
    borderColor: Colors.hex_000,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveContactText: {color: Colors.hex_000, fontSize: fontSize.font14, fontWeight: '600'},

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.hex_fff,
    borderTopWidth: 0.5,
    borderTopColor: Colors.hex_e0e0e0,
  },

  attachButton: {
    padding: 8,
    marginRight: 8,
    borderColor: Colors.hex_e0e0e0,
    borderWidth: 1,
    borderRadius: 12,
  },

  input: {
    flex: 1,
    backgroundColor: Colors.hex_fff,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: fontSize.font16,
    maxHeight: 100,
    borderColor: Colors.hex_e0e0e0,
    borderWidth: 1,
  },

  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.hex_3D3D3D,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.rgba_0_0_0_05,
    justifyContent: 'flex-end',
  },

  attachMenu: {
    backgroundColor: Colors.hex_fff,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 40,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  attachOption: {alignItems: 'center'},

  attachIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },

  attachLabel: {fontSize: fontSize.font12, color: Colors.hex_333},

  attachIconText: {fontSize: fontSize.font24},
  contactCard: {
    // backgroundColor: Colors.hex_fff,
    padding: 0,
    borderRadius: 16,
    width: 260,
  },

  contactTopCard: {
    backgroundColor: Colors.hex_f2f2f2,
    // padding: 12,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  contactImage: {
    width: 45,
    height: 45,
    borderRadius: 12,
    // backgroundColor: Colors.hex_ddd,
  },

  contactNameText: {
    fontSize: fontSize.font15,
    fontWeight: '600',
    color: Colors.hex_000,
  },

  contactSubText: {
    fontSize: fontSize.font12,
    color: Colors.hex_777,
    marginTop: 2,
  },

  contactButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },

  contactBtnBlack: {
    backgroundColor: Colors.hex_3D3D3D,
    paddingVertical: 10,
    // paddingHorizontal: 14,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },

  iconWithText: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  contactBtnBlackText: {
    color: Colors.hex_fff,
    fontSize: fontSize.font13,
    fontWeight: '600',
  },

  contactTime: {
    fontSize: fontSize.font11,
    color: Colors.hex_999,
    marginTop: 6,
    alignSelf: 'flex-end',
  },
});

export default ChatUIScreen;
