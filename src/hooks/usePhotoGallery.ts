
import {
  Camera,
  CameraResultType,
  CameraSource
} from '@capacitor/camera';
import { useState } from 'react';

export interface UserPhoto {
  filepath: string;
  webviewPath?: string;
}

interface PhotoGallery {
  photos: UserPhoto[];
  addNewToGallery: () => Promise<void>;
}

export function usePhotoGallery(): PhotoGallery {
  const [photos, setPhotos] = useState<UserPhoto[]>([]);

  const addNewToGallery = async (): Promise<void> => {
    try {
      const capturedPhoto = await Camera.getPhoto({
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera,
        quality: 100
      });

      const newPhoto: UserPhoto = {
        filepath: Date.now() + '.jpeg',
        webviewPath: capturedPhoto.webPath
      };

      setPhotos(previous => [newPhoto, ...previous]);
    } catch (error) {
      console.error('Captura não concluída:', error);
    }
  };

  return {
    photos,
    addNewToGallery
  };
}
