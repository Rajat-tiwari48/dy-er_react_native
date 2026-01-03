import {NativeEventEmitter, NativeModules, Platform} from 'react-native';
import Contacts from 'react-native-contacts';
import {
  addContactToDB,
  updateContactInDB,
  removeContactFromDB,
} from '../LocalDB/ContactDB';
import {showMessage} from './index';

const {ContactObserver} = NativeModules;

class ContactSyncManager {
  private static instance: ContactSyncManager;
  private eventEmitter: NativeEventEmitter;
  private isObserving: boolean = false;

  private constructor() {
  this.eventEmitter = new NativeEventEmitter(ContactObserver);
  }

  public static getInstance(): ContactSyncManager {
    if (!ContactSyncManager.instance) {
      ContactSyncManager.instance = new ContactSyncManager();
    }
    return ContactSyncManager.instance;
  }

  public async startObserving() {
    if (this.isObserving) return;

    try {
      console.log('🚀 Starting contact observer...');
await ContactObserver.startObserving();
      this.isObserving = true;

      this.eventEmitter.addListener(
        'onContactChange',
        this.handleContactChange,
      );

      console.log('✅ Contact observer started successfully');
      showMessage('Contact sync started');
    } catch (error) {
      console.error('❌ Error starting contact observer:', error);
      showMessage('Failed to start contact sync');
    }
  }

  public async stopObserving() {
    if (!this.isObserving) return;

    try {

await ContactObserver.stopObserving();

      this.isObserving = false;
      this.eventEmitter.removeAllListeners('onContactChange');
    } catch (error) {
      console.error('Error stopping contact observer:', error);
    }
  }

  private handleContactChange = async (contactData: any) => {
    try {
      console.log('📱 Received contact change event:', contactData);
      const {operation, contactId, displayName, phoneNumber, type} =
        contactData;

      switch (operation) {
        case 'INSERT':
        case 'UPDATE':
          // Get full contact details from native contacts
          try {
            const contact = await Contacts.getContactById(contactId);
            console.log('📞 Retrieved contact details:', contact);

            if (contact) {
              const contactToSync = {
                fn: contact.givenName || '',
                ln: contact.familyName || '',
                pn: contact.phoneNumbers[0]?.number || phoneNumber || '',
                uid: contactId,
                // Add other fields as needed
              };

              // Check if contact already exists in our DB
              const existingContact = await this.getContactFromDB(contactId);

              if (existingContact) {
                console.log('🔄 Updating existing contact in DB');
                await updateContactInDB(contactToSync);
              } else {
                console.log('➕ Adding new contact to DB');
                await addContactToDB(contactToSync);
              }

              showMessage(
                `Contact ${operation === 'INSERT' ? 'added' : 'updated'}: ${
                  contact.givenName || displayName
                }`,
              );
            }
          } catch (contactError) {
            console.error('Error getting contact details:', contactError);
            // Fallback: use data from the event
            if (displayName && phoneNumber) {
              const contactToSync = {
                fn: displayName.split(' ')[0] || '',
                ln: displayName.split(' ').slice(1).join(' ') || '',
                pn: phoneNumber,
                uid: contactId,
              };

              const existingContact = await this.getContactFromDB(contactId);
              if (existingContact) {
                await updateContactInDB(contactToSync);
              } else {
                await addContactToDB(contactToSync);
              }
            }
          }
          break;

        case 'DELETE':
          console.log('🗑️ Deleting contact from DB');
          await removeContactFromDB(contactId);
          showMessage('Contact deleted');
          break;
      }
    } catch (error) {
      console.error('❌ Error handling contact change:', error);
    }
  };

  private async getContactFromDB(contactId: string) {
    // This is a helper method to check if contact exists in local DB
    // You may need to implement this based on your DB structure
    try {
      // Placeholder - implement based on your DB query method
      return null; // Replace with actual DB query
    } catch (error) {
      console.error('Error checking contact in DB:', error);
      return null;
    }
  }

  public async syncContacts() {
    try {
      const contacts = await Contacts.getAll();
      for (const contact of contacts) {
        await addContactToDB({
          fn: contact.givenName,
          ln: contact.familyName,
          pn: contact.phoneNumbers[0]?.number || '',
          uid: contact.recordID,
          // Add other fields as needed
        });
      }
      showMessage('Contacts synced successfully');
    } catch (error) {
      console.error('Error syncing contacts:', error);
      showMessage('Failed to sync contacts');
    }
  }
}

export default ContactSyncManager.getInstance();
