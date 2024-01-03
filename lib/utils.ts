import React, { useState, useEffect } from 'react';
import { getClient } from './sanity.client';

const ImageSize = ({ parentValue }) => {
  const [imageSize, setImageSize] = useState<
  {
    height: number;
    width: number;
  }>();
  const client = getClient();
    useEffect(() => {
        const getImage = async () =>
        await client
            .fetch(`*[_id == $id][0].metadata.dimensions{ height, width }`, {
            id: parentValue.asset._ref,
            })
            .then(setImageSize);
        getImage();
    }, [parentValue, client]);
  if(!imageSize) return 0;
  return `Size: ${imageSize?.width}px x ${imageSize?.height}px`
};

export default ImageSize;