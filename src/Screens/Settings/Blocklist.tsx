import {View, Text, Keyboard} from 'react-native';
import React, {useState} from 'react';
import Settingheader from './Settingheader';
import {useSelector} from 'react-redux';
import {Button, SearchResultList} from '../../Component';
import SearchResultList2 from '../../Component/SearchResultList2';
// const [selectedContact, setSelectedContact] = useState([])

const Blocklist = () => {
  const contactData = useSelector((state: any) => state.deviceData.contactData);
  const [searchResult, setSearchResult] = useState(contactData.slice(25, 50));

  console.log('contact==', searchResult);
  const [selectedContact, setSelectedContact] = useState([]);

  const onSelectMultipleContact = (item: any, index: any) => {
    Keyboard.dismiss();
    const i = selectedContact.findIndex((v, i) => {
      return v.id === item.id;
    });
    let selectedArray = [...selectedContact];

    if (i === -1) {
      selectedArray.push(item);
      setSelectedContact(selectedArray);
    } else {
      selectedArray.splice(i, 1);
      setSelectedContact(selectedArray);
    }
  };

  // console.log('length of selected contacts', selectedContact && selectedContact[0] && selectedContact[0][0] && selectedContact[0][0].length);
  console.log('length of selected contacts', selectedContact.length);

  {
    selectedContact.length > 0 && (
      <Button
        title="Send"
        buttonExtStyle={{alignSelf: 'center'}}
        // onPress={comingFrom==="profile" ? shareToMultipleContact : shareToSingleContact}
      />
    );
  }


// const contactData = useSelector((state: any) => state.deviceData.contactData);


const uniqueContactIds = new Set();

const uniqueContacts = searchResult.filter(contact => {
    if (uniqueContactIds.has(contact.phoneNumber)) {
        
        return false;
    } else {
        uniqueContactIds.add(contact.phoneNumber);
        return true;
    }
});

  return (
    <Settingheader title={'Blocklist'}>
      <SearchResultList2
        data={uniqueContacts}
        selectedContact={selectedContact}
        type="option" // this type only for share and select contact list
        onSelectContact={onSelectMultipleContact}
      />
    </Settingheader>
  );
};

export default Blocklist;
