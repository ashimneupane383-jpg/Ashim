import { useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface VideoPreviewProps {
  title: string;
  isActive?: boolean;
  isLive?: boolean;
  className?: string;
  videoRef?: React.RefObject<HTMLVideoElement>;
  onClick?: () => void;
}

export const VideoPreview = ({ 
  title, 
  isActive = false, 
  isLive = false, 
  className = "",
  videoRef,
  onClick
}: VideoPreviewProps) => {
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const finalVideoRef = videoRef || localVideoRef;

  return (
    <Card 
      className={`relative overflow-hidden bg-video-bg border-2 transition-colors ${
        isActive ? 'border-recording' : 'border-border'
      } ${className}`}
      onClick={onClick}
    >
      <div className="aspect-video bg-source-bg">
        <video
          ref={finalVideoRef}
          className="w-full h-full object-cover"
          muted
          playsInline
        />
        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-2 bg-muted rounded-lg flex items-center justify-center">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 6a2 2 0 012-2h6l2 2h6a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
              </svg>
            </div>
            <p className="text-sm">{title}</p>
          </div>
        </div>
      </div>
      
      <div className="absolute top-2 left-2 flex gap-2">
        {isLive && (
          <Badge variant="destructive" className="bg-recording text-recording-foreground">
            LIVE
          </Badge>
        )}
        {isActive && (
          <Badge variant="default" className="bg-preview text-preview-foreground">
            PREVIEW
          </Badge>
        )}
      </div>
      
      <div className="absolute bottom-2 left-2 right-2">
        <div className="bg-black/50 backdrop-blur-sm rounded px-2 py-1">
          <p className="text-white text-xs font-medium truncate">{title}</p>
        </div>
      </div>
    </Card>
  );
};