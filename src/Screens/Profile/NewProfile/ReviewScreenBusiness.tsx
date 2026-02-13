import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';
import {useNavigation, useRoute} from '@react-navigation/native';
import {colors, fontSize, fontType, Icons, matrics} from '../../../Theme';
import {useSelector} from 'react-redux';
import {BASE_URL} from '../../../Utils/ApiConfig';
import moment from 'moment';
import Colors from "../../../Theme/Colors";

const ReviewsDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const {data} = route.params;
  const userData = useSelector((state: any) => state.user.userData);

  const [dataRating, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  console.log('data', JSON.stringify(data));

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        console.log(
          'url',
          BASE_URL + 'getBusinessRating/' + data.businessUser._id,
        );

        const response = await axios.get(
          BASE_URL + 'getBusinessRating/' + data.businessUser._id,
          {
            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/json',
              'bearer-token': userData?.token,
            },
          },
        );
        console.log('resss', JSON.stringify(response.data));

        setData(response.data.data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, []);
 const getReviewer = (item: any) => {
  // CASE 1: backend populated user object (future safe)
  if (typeof item.userId === 'object' && item.userId !== null) {
    return {
      name:
        [item.userId.firstName, item.userId.lastName]
          .filter(Boolean)
          .join(' ') || 'User',
      profile: item.userId.profile
        ? `${BASE_URL}${item.userId.profile}`
        : null,
      rating: item.rating || 0,
    };
  }

  // CASE 2: NOT populated (CURRENT API) → use route user
  return {
    name:
      [data.firstName, data.lastName]
        .filter(Boolean)
        .join(' ') || 'User',
    profile: data.profile
      ? `${BASE_URL}${data.profile}`
      : null,
    rating: item.rating || 0,
  };
};


  if (loading) {
    return (
      <View style={{flex: 1, paddingTop: '100%'}}>
        <ActivityIndicator size="large" color={colors.baseBlack} />
      </View>
    );
  }

//   return (

//     <View style={styles.container}>
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()} style={{marginLeft:'2%'}}>
//           <Image
//             source={Icons.back_round}
//             style={styles.backIcon}
//             tintColor={colors.white}
//           />
//         </TouchableOpacity>
//         <View>
//           <Text style={styles.serviceName}>
//             {data.businessUser.buisnessname}
//           </Text>
//           <Text style={styles.subtitle}>Ratings</Text>
//         </View>
//       </View>

//       <View style={styles.card}>
//         {dataRating?.ratingCounts > 0 ? (
//           <>
//             <View style={styles.ratingSection}>
//               <Text style={styles.averageRating}>
//                 {dataRating.averageRating.toFixed(1)}{' '}
//               </Text>
//               <Image source={Icons.star_filled} style={styles.starIcon} />
//             </View>
//             {Object.entries(dataRating.ratings)
//               .sort(([a]: any, [b]: any) => b - a) // Sort keys in descending order (5,4,3,2,1)
//               .map(([star, count]: any) => (
//                 <View key={star} style={styles.ratingRow}>
//                   <Text style={styles.ratingText}>{star} ★</Text>
//                   <View style={styles.progressBar}>
//                     <View
//                       style={[
//                         styles.progressFill,
//                         {width: `${(count / 100) * 100}%`},
//                       ]}
//                     />
//                   </View>
//                   <Text style={styles.ratingCount}>{count}</Text>
//                 </View>
//               ))}

//             <Text style={styles.reviewsTitle}>Reviews</Text>
//             <View style={{flex: 1, width: '100%'}}>
//               <FlatList
//                 data={dataRating.userDetails}
//                 keyExtractor={item => item._id}
//                 style={{flex: 1}}
//                 renderItem={({item}) => (
//                   <View style={styles.reviewItem}>
//                     <Text style={styles.reviewText}>{item.review}</Text>
//                     {/* <Text style={styles.reviewText}>
//           I found services very good. But time taken could be lesser. If it can be efficient in time too, I will rate it 5 stars next time.

//           </Text> */}

//                     <Text style={styles.reviewTime}>
//                       {moment(item.createdAt).fromNow()}
//                     </Text>
//                   </View>
//                 )}
//               />
//             </View>
//           </>
//         ) : (
//           <Text style={styles.noRatingText}>No Rating Found</Text>
//         )}
//       </View>
//     </View>
//   );
return (
  <View style={styles.container}>
    {/* HEADER */}
    <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Image source={Icons.back_round} style={styles.backIcon} />
      </TouchableOpacity>

      <View>
        <Text style={styles.serviceName}>
          {data.businessUser.buisnessname}
        </Text>
        <Text style={styles.subtitle}>Ratings & Reviews</Text>
      </View>
    </View>

    {/* MAIN CARD */}
    <View style={styles.card}>
      {/* RATING SUMMARY */}
      <View style={styles.ratingSummary}>
        <View style={styles.ratingLeft}>
          <Text style={styles.avgRating}>
            {dataRating.averageRating.toFixed(1)}
          </Text>

          <View style={styles.starRow}>
            {[1, 2, 3, 4, 5].map(i => (
              <Image
                key={i}
                source={Icons.star_filled}
                style={[
                  styles.star,
                  {
                    tintColor:
                      i <= Math.round(dataRating.averageRating)
                        ? Colors.hex_FFC107
                        : Colors.hex_e0e0e0,
                  },
                ]}
              />
            ))}
          </View>

          <Text style={styles.reviewCount}>
            {dataRating.ratingCounts} Reviews
          </Text>
        </View>
      </View>

      {/* RATING BARS */}
      <View style={styles.ratingBars}>
        {Object.entries(dataRating.ratings)
          .sort(([a], [b]) => Number(b) - Number(a))
          .map(([star, count]: any) => (
            <View key={star} style={styles.barRow}>
              <Text style={styles.starLabel}>{star}</Text>
              <Image
                source={Icons.star_filled}
                style={styles.starSmall}
              />
              <View style={styles.barBackground}>
                <View
                  style={[
                    styles.barFill,
                    {
                      width: `${
                        (count / dataRating.ratingCounts) * 100
                      }%`,
                    },
                  ]}
                />
              </View>
            </View>
          ))}
      </View>

<FlatList
  data={dataRating.userDetails}
  keyExtractor={item => item._id}
  showsVerticalScrollIndicator={false}
  contentContainerStyle={{paddingBottom: 20}}
  renderItem={({item}) => {
   const reviewer = getReviewer(item);

    return (
      <View style={styles.reviewItem}>
        {/* AVATAR */}
        <Image
          source={
            reviewer.profile
              ? {uri: reviewer.profile}
              : require('../../../Assets/Images/dummy1.png')
          }
          style={styles.avatar}
        />

        <View style={styles.reviewContent}>
          {/* NAME + DATE */}
          <View style={styles.reviewHeader}>
            <Text style={styles.reviewerName}>
              {reviewer.name}
            </Text>

            <Text style={styles.reviewDate}>
              {moment(item.createdAt).format('DD MMM')}
            </Text>
          </View>

          {/* ⭐ STARS */}
          <View style={styles.starRowSmall}>
            {[1, 2, 3, 4, 5].map(i => (
              <Image
                key={i}
                source={Icons.star_filled}
                style={[
                  styles.starTiny,
                  {
                    tintColor:
                      i <= reviewer.rating
                        ? Colors.hex_FFC107
                        : Colors.hex_e0e0e0,
                  },
                ]}
              />
            ))}
          </View>

          {/* REVIEW TEXT */}
          <Text style={styles.reviewText}>
            {item.review}
          </Text>
        </View>
      </View>
    );
  }}
/>

    </View>
  </View>
);


};

export default ReviewsDetailScreen;

// const styles = StyleSheet.create({
//   container: {flex: 1, backgroundColor: Colors.hex_1E1E1E, alignItems: 'center'},
//   errorContainer: {flex: 1, justifyContent: 'center', alignItems: 'center'},
//   errorText: {color: 'red', fontSize: fontSize.font16},
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: '10%',
//     marginBottom: '10%',
//     width: '90%',
//   },
//   backIcon: {
//     width: (matrics.screenWidth * 5) / 100,
//     height: (matrics.screenWidth * 5) / 100,
//     marginRight: 15,
//   },
//   serviceName: {
//     fontSize: fontSize.font18,
//     fontFamily: fontType.NunitoRegular,
//     fontWeight: 'bold',
//     color: 'white',
//   },
//   subtitle: {
//     fontSize: fontSize.font13,
//     color: Colors.lightGray,
//     fontFamily: fontType.NunitoRegular,
//   },
//   card: {
//     backgroundColor: 'white',
//     width: '100%',
//     height: '100%',
//     padding: 20,
//     borderRadius: 40,
//     alignItems: 'center',
//   },
//   ratingSection: {
//     flexDirection: 'row',
//     marginVertical: '8%',
//     alignItems: 'center',
//   },
//   averageRating: {
//     fontSize: fontSize.font30,
//     fontFamily: fontType.NunitoRegular,
//     fontWeight: 'bold',
//     color: 'black',
//   },
//   starIcon: {
//     width: (matrics.screenWidth * 6) / 100,
//     height: (matrics.screenWidth * 6) / 100,
//   },
//   ratingRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     width: '90%',
//     marginVertical: '2%',
//   },
//   ratingText: {
//     fontSize: fontSize.font14,
//     fontWeight: '700',
//     fontFamily: fontType.NunitoRegular,
//     color: 'black',
//     marginRight: '5%',
//   },
//   progressBar: {
//     flex: 1,
//     height: 6,
//     backgroundColor: Colors.hex_f2f2f2,
//     borderRadius: 3,
//     marginHorizontal: 10,
//   },
//   progressFill: {height: '100%', backgroundColor: 'black', borderRadius: 3},
//   ratingCount: {
//     width: '12%',
//     fontSize: fontSize.font14,
//     fontWeight: '700',
//     fontFamily: fontType.NunitoRegular,
//     color: 'black',
//     textAlign: 'right',
//   },
//   reviewsTitle: {
//     fontSize: fontSize.font22,
//     fontWeight: 'bold',
//     fontFamily: fontType.NunitoRegular,
//     color: 'black',
//     alignSelf: 'flex-start',
//     marginTop: '15%',
//     marginHorizontal: '5%',
//     marginBottom: '5%',
//   },
//   reviewItem: {
//     width: '100%',
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//   },
//   reviewText: {
//     fontSize: fontSize.font16,
//     color: Colors.hex_777,
//     fontFamily: fontType.NunitoRegular,
//   },
//   reviewTime: {
//     fontSize: fontSize.font12,
//     fontFamily: fontType.NunitoRegular,
//     marginHorizontal: '5%',
//     textAlign: 'right',
//     color: Colors.hex_999,
//     marginTop: '3%',
//   },
//   noRatingText: {
//     fontSize: fontSize.font16,
  
//     fontFamily: fontType.NunitoRegular,
//     color: Colors.hex_d9d9d9,
//     textAlign: 'center',
//     marginTop: '100%',
//   },
// });
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 16,
  },

  headerTitle: {
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold,
    color: Colors.hex_1E1E1E,
  },
  backIcon: {
    width: 22,
    height: 22,
    tintColor: Colors.hex_2E2E2E,
    marginRight: 14,
  },

  serviceName: {
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold,
    color: Colors.hex_2E2E2E,
    marginRight: 14,
    alignItems: 'center',
  },

  subtitle: {
    fontSize: fontSize.font13,
    color: Colors.hex_999999,
    marginTop: 2,
  },

  card: {
    flex: 1,
    backgroundColor: Colors.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
  },

  /* RATING SUMMARY */
  ratingSummary: {
    flexDirection: 'row',
    marginBottom: 16,
  },

  ratingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avgRating: {
    fontSize: fontSize.font38,
    fontFamily: fontType.NunitoBold,
    color: Colors.hex_2E2E2E,
    marginRight: 12,
  },

  starRow: {
    flexDirection: 'row',
    marginRight: 10,
  },

  star: {
    width: 18,
    height: 18,
    marginRight: 3,
  },

  reviewCount: {
    fontSize: fontSize.font14,
    color: Colors.hex_6E6E6E,
  },

  /* BARS */
  ratingBars: {
    marginBottom: 24,
  },

  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },

  starLabel: {
    width: 14,
    fontSize: fontSize.font13,
    color: Colors.hex_2E2E2E,
  },

  starSmall: {
    width: 12,
    height: 12,
    tintColor: Colors.hex_FFC107,
    marginHorizontal: 6,
  },

  barBackground: {
    flex: 1,
    height: 6,
    backgroundColor: Colors.hex_E6E6E6,
    borderRadius: 4,
  },

  barFill: {
    height: 6,
    backgroundColor: Colors.hex_2E2E2E,
    borderRadius: 4,
  },

  /* REVIEWS */
  reviewItem: {
    flexDirection: 'row',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.hex_f0f0f0,
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.hex_ddd,
  },

  reviewContent: {
    flex: 1,
    marginLeft: 12,
  },

  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  reviewerName: {
    fontSize: fontSize.font15,
    fontFamily: fontType.NunitoSemiBold,
    color: Colors.hex_1E1E1E,
  },

  reviewDate: {
    fontSize: fontSize.font12,
    color: Colors.hex_9A9A9A,
  },

  starRowSmall: {
    flexDirection: 'row',
    marginVertical: 4,
  },

  starTiny: {
    width: 12,
    height: 12,
    marginRight: 2,
  },

  reviewText: {
    fontSize: fontSize.font14,
    color: Colors.hex_6E6E6E,
    marginTop: 4,
    lineHeight: 20,
  },
});

