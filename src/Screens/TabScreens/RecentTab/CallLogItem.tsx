import React, {memo, useCallback} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import CallRowAnimated from '../../Profile/NewProfile/components/CallActionSheet';
import CallListExpandView from './CallListExpandView';
import {Icons} from '../../../Theme';
import Colors from '../../../Theme/Colors';
import {fontSize, fontType} from '../../../Theme/Fonts';

interface CallLogItemProps {
  item: any;
  index: number;
  openRowKey: string | null;
  onToggle: (key: string) => void;
  onPressRow: (item: any, index: number) => void;
  onCall: (item: any, sim: number) => void;
  onMessage: (item: any) => void;
  simInfoList: any[];
  getNameforContact: (item: any) => string;
  isContactTab: boolean;
}

const CallLogItem = ({
  item,
  index,
  openRowKey,
  onToggle,
  onPressRow,
  onCall,
  onMessage,
  simInfoList,
  getNameforContact,
  isContactTab,
}: CallLogItemProps) => {
  // Create a unique key for this item to track expansion
  const uniqueKey =
    item.timestamp?.toString() ||
    item.recordID?.toString() ||
    `${item.phoneNumber}-${index}`;

  const isOpen = openRowKey === uniqueKey;

  // Memoize handlers to prevent re-creation
  const handleToggle = useCallback(() => {
    onToggle(uniqueKey);
  }, [onToggle, uniqueKey]);

  const handlePressRow = useCallback(() => {
    onPressRow(item, index);
  }, [onPressRow, item, index]);

  if (item.isHeader) {
    return <Text style={styles.headerTitle}>{item.title}</Text>;
  }

  return (
    <View>
      <CallRowAnimated
        item={item}
        isOpen={isOpen}
        onToggle={handleToggle}
        onRowPress={handlePressRow}
        onCall={onCall}
        simInfoList={simInfoList}
        onMessage={onMessage}
        getNameforContact={getNameforContact}
        callIcon={isContactTab ? Icons.contactt : item._callIcon}
        profileImage={item._profileImage}
      />
      {/* Only render the heavy ExpandView if it is actually open to save memory */}
      {item.isExpand && <CallListExpandView item={item} />}
    </View>
  );
};

const styles = StyleSheet.create({
  headerTitle: {
    color: Colors.hex_292929,
    fontSize: fontSize.font12, // Replace with your fontSize.font12
    fontFamily: fontType.manrope,
    marginLeft: 20,
    marginTop: 10,
    marginBottom: 10,
  },
});

// Strict comparison for high performance
export default memo(CallLogItem, (prevProps, nextProps) => {
  return (
    prevProps.item === nextProps.item &&
    prevProps.openRowKey === nextProps.openRowKey &&
    prevProps.isContactTab === nextProps.isContactTab &&
    // Re-render if the row state (open/closed) specifically for THIS item changes
    (prevProps.openRowKey === prevProps.item.recordID) ===
      (nextProps.openRowKey === nextProps.item.recordID)
  );
});
