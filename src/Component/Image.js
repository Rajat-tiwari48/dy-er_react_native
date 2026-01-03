import React from 'react';
import FastImage from 'react-native-fast-image';

export default function Image({ ...props }) {

  const resizeMode =
    props.resizeMode === 'contain'
      ? FastImage.resizeMode.contain
      : props.resizeMode === 'center'
      ? FastImage.resizeMode.center
      : props.resizeMode === 'stretch'
      ? FastImage.resizeMode.stretch
      : FastImage.resizeMode.cover;

  // ✅ SAFETY CHECK
  const isRemoteImage =
    props.source &&
    typeof props.source === 'object' &&
    props.source.uri;

  const source = isRemoteImage
    ? {
        uri: props.source.uri,
        headers: { Authorization: '' },
        priority: FastImage.priority.normal,
      }
    : props.source; // local image OR undefined

  if (!props.source) {
    return null; // or return a placeholder image
  }

  return (
    <FastImage
      {...props}
      source={source}
      resizeMode={resizeMode}
    />
  );
}
