import { useState, useRef, useCallback } from 'react';

interface VideoSource {
  id: string;
  name: string;
  type: 'camera' | 'screen' | 'image' | 'video';
  active: boolean;
  stream?: MediaStream;
}

export const useVideoSources = () => {
  const [sources, setSources] = useState<VideoSource[]>([]);
  const [activeSourceId, setActiveSourceId] = useState<string>('');
  const activeStreamRef = useRef<MediaStream | null>(null);

  const addCameraSource = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 1280, height: 720 }, 
        audio: true 
      });
      
      const newSource: VideoSource = {
        id: `camera-${Date.now()}`,
        name: 'Camera',
        type: 'camera',
        active: true,
        stream
      };

      setSources(prev => [...prev, newSource]);
      if (!activeSourceId) {
        setActiveSourceId(newSource.id);
        activeStreamRef.current = stream;
      }
      
      return newSource;
    } catch (error) {
      console.error('Error accessing camera:', error);
      throw error;
    }
  }, [activeSourceId]);

  const addScreenSource = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ 
        video: { width: 1920, height: 1080 }, 
        audio: true 
      });
      
      const newSource: VideoSource = {
        id: `screen-${Date.now()}`,
        name: 'Screen Share',
        type: 'screen',
        active: true,
        stream
      };

      setSources(prev => [...prev, newSource]);
      if (!activeSourceId) {
        setActiveSourceId(newSource.id);
        activeStreamRef.current = stream;
      }
      
      return newSource;
    } catch (error) {
      console.error('Error accessing screen:', error);
      throw error;
    }
  }, [activeSourceId]);

  const selectSource = useCallback((sourceId: string) => {
    const source = sources.find(s => s.id === sourceId);
    if (source && source.stream) {
      setActiveSourceId(sourceId);
      activeStreamRef.current = source.stream;
    }
  }, [sources]);

  const removeSource = useCallback((sourceId: string) => {
    setSources(prev => {
      const source = prev.find(s => s.id === sourceId);
      if (source?.stream) {
        source.stream.getTracks().forEach(track => track.stop());
      }
      return prev.filter(s => s.id !== sourceId);
    });

    if (activeSourceId === sourceId) {
      setActiveSourceId('');
      activeStreamRef.current = null;
    }
  }, [activeSourceId]);

  const getActiveStream = useCallback(() => {
    return activeStreamRef.current;
  }, []);

  return {
    sources,
    activeSourceId,
    addCameraSource,
    addScreenSource,
    selectSource,
    removeSource,
    getActiveStream
  };
};