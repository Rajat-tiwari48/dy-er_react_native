import React from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import Colors from "../../../../Theme/Colors";
import { fontSize } from "../../../../Theme/Fonts";

interface ReviewProps {
  user: string;
  review: string;
  rating: number;
  date: string;
  avatar?: string;
}

const ReviewCard: React.FC<ReviewProps> = ({
  user,
  review,
  rating,
  date,
  avatar,
}) => {
  return (
    <View style={styles.card}>
      {/* User Info */}
      <View style={styles.row}>
        <Image
          source={
            avatar
              ? {uri: avatar}
              : require('../../../../Assets/Images/photo1.png') // fallback
          }
          style={styles.avatar}
        />

        <View>
          <Text style={styles.userName}>{user}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>
      </View>

      {/* Rating */}
      <View style={styles.ratingRow}>
        {[1, 2, 3, 4, 5].map(star => (
          <Icon
            key={star}
            name={star <= rating ? 'star' : 'star-o'}
            size={18}
            color={star <= rating ? Colors.hex_FFC107 : Colors.hex_C7C7C7}
          />
        ))}
      </View>

      {/* Review Text */}
      <Text style={styles.reviewText} numberOfLines={3}>
        {review}
      </Text>
    </View>
  );
};

export default ReviewCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.hex_fff,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    elevation: 1,
    borderWidth: 1,
    borderColor: Colors.hex_EAEAEA,
  },
  row: {flexDirection: 'row', alignItems: 'center', marginBottom: 8},
  avatar: {width: 40, height: 40, borderRadius: 20, marginRight: 10},
  userName: {fontWeight: '600', fontSize: fontSize.font15},
  date: {fontSize: fontSize.font12, color: Colors.hex_888},
  ratingRow: {flexDirection: 'row', marginVertical: 6},
  reviewText: {fontSize: fontSize.font14, color: Colors.hex_444},
});
