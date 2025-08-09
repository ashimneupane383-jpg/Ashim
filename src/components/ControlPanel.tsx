import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { 
  Play, 
  Square, 
  Radio,
  Settings,
  Mic,
  MicOff,
  Volume2,
  VolumeX
} from 'lucide-react';

interface ControlPanelProps {
  isRecording: boolean;
  isStreaming: boolean;
  onStartRecording: () => void;
  onStopRecording: () => void;
  onStartStreaming: () => void;
  onStopStreaming: () => void;
}

export const ControlPanel = ({
  isRecording,
  isStreaming,
  onStartRecording,
  onStopRecording,
  onStartStreaming,
  onStopStreaming
}: ControlPanelProps) => {
  const [streamKey, setStreamKey] = useState('');
  const [streamUrl, setStreamUrl] = useState('rtmp://a.rtmp.youtube.com/live2/');
  const [micEnabled, setMicEnabled] = useState(true);
  const [systemAudioEnabled, setSystemAudioEnabled] = useState(true);

  return (
    <Card className="p-4 bg-control-bg">
      <div className="space-y-4">
        {/* Recording Controls */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium">Recording</h3>
            {isRecording && (
              <Badge variant="destructive" className="bg-recording text-recording-foreground animate-pulse">
                REC
              </Badge>
            )}
          </div>
          <Button
            onClick={isRecording ? onStopRecording : onStartRecording}
            variant={isRecording ? "destructive" : "secondary"}
            className="w-full"
            size="sm"
          >
            {isRecording ? (
              <>
                <Square className="w-4 h-4 mr-2" />
                Stop Recording
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Start Recording
              </>
            )}
          </Button>
        </div>

        <Separator />

        {/* Streaming Controls */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium">Streaming</h3>
            {isStreaming && (
              <Badge className="bg-live text-live-foreground animate-pulse">
                LIVE
              </Badge>
            )}
          </div>
          
          <div className="space-y-2 mb-3">
            <div>
              <Label htmlFor="streamUrl" className="text-xs">Stream URL</Label>
              <Input
                id="streamUrl"
                value={streamUrl}
                onChange={(e) => setStreamUrl(e.target.value)}
                placeholder="rtmp://..."
                className="h-8 text-xs"
                disabled={isStreaming}
              />
            </div>
            <div>
              <Label htmlFor="streamKey" className="text-xs">Stream Key</Label>
              <Input
                id="streamKey"
                type="password"
                value={streamKey}
                onChange={(e) => setStreamKey(e.target.value)}
                placeholder="Enter stream key"
                className="h-8 text-xs"
                disabled={isStreaming}
              />
            </div>
          </div>

          <Button
            onClick={isStreaming ? onStopStreaming : onStartStreaming}
            variant={isStreaming ? "destructive" : "default"}
            className="w-full"
            size="sm"
            disabled={!streamKey.trim() || !streamUrl.trim()}
          >
            {isStreaming ? (
              <>
                <Square className="w-4 h-4 mr-2" />
                Stop Stream
              </>
            ) : (
              <>
                <Radio className="w-4 h-4 mr-2" />
                Start Stream
              </>
            )}
          </Button>
        </div>

        <Separator />

        {/* Audio Controls */}
        <div>
          <h3 className="text-sm font-medium mb-2">Audio</h3>
          <div className="space-y-2">
            <Button
              onClick={() => setMicEnabled(!micEnabled)}
              variant={micEnabled ? "secondary" : "destructive"}
              size="sm"
              className="w-full justify-start"
            >
              {micEnabled ? (
                <Mic className="w-4 h-4 mr-2" />
              ) : (
                <MicOff className="w-4 h-4 mr-2" />
              )}
              Microphone {micEnabled ? 'On' : 'Off'}
            </Button>
            
            <Button
              onClick={() => setSystemAudioEnabled(!systemAudioEnabled)}
              variant={systemAudioEnabled ? "secondary" : "destructive"}
              size="sm"
              className="w-full justify-start"
            >
              {systemAudioEnabled ? (
                <Volume2 className="w-4 h-4 mr-2" />
              ) : (
                <VolumeX className="w-4 h-4 mr-2" />
              )}
              System Audio {systemAudioEnabled ? 'On' : 'Off'}
            </Button>
          </div>
        </div>

        <Separator />

        {/* Settings */}
        <Button variant="ghost" size="sm" className="w-full justify-start">
          <Settings className="w-4 h-4 mr-2" />
          Settings
        </Button>
      </div>
    </Card>
  );
};