import { useState, useRef, useEffect } from 'react';
import { VideoPreview } from '@/components/VideoPreview';
import { ControlPanel } from '@/components/ControlPanel';
import { SourceSwitcher } from '@/components/SourceSwitcher';
import { AddSourceDialog } from '@/components/AddSourceDialog';
import { useVideoSources } from '@/hooks/useVideoSources';
import { useRecording } from '@/hooks/useRecording';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [isStreaming, setIsStreaming] = useState(false);
  const [showAddSource, setShowAddSource] = useState(false);
  const programVideoRef = useRef<HTMLVideoElement>(null);
  const previewVideoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  const {
    sources,
    activeSourceId,
    addCameraSource,
    addScreenSource,
    selectSource,
    getActiveStream
  } = useVideoSources();

  const {
    isRecording,
    startRecording,
    stopRecording
  } = useRecording();

  // Update video elements when active source changes
  useEffect(() => {
    const stream = getActiveStream();
    if (stream) {
      if (programVideoRef.current) {
        programVideoRef.current.srcObject = stream;
        programVideoRef.current.play();
      }
      if (previewVideoRef.current) {
        previewVideoRef.current.srcObject = stream;
        previewVideoRef.current.play();
      }
    }
  }, [activeSourceId, getActiveStream]);

  const handleStartRecording = () => {
    const stream = getActiveStream();
    if (stream) {
      startRecording(stream);
      toast({
        title: "Recording started",
        description: "Your live video is being recorded",
      });
    } else {
      toast({
        title: "No source available",
        description: "Please add a video source first",
        variant: "destructive",
      });
    }
  };

  const handleStopRecording = () => {
    stopRecording();
    toast({
      title: "Recording stopped",
      description: "Your recording has been saved",
    });
  };

  const handleStartStreaming = () => {
    setIsStreaming(true);
    toast({
      title: "Stream started",
      description: "You are now live streaming",
    });
  };

  const handleStopStreaming = () => {
    setIsStreaming(false);
    toast({
      title: "Stream stopped",
      description: "You are no longer live streaming",
    });
  };

  const handleAddCamera = async () => {
    try {
      await addCameraSource();
      toast({
        title: "Camera added",
        description: "Camera source has been added successfully",
      });
    } catch (error) {
      toast({
        title: "Camera access denied",
        description: "Please allow camera access to continue",
        variant: "destructive",
      });
    }
  };

  const handleAddScreen = async () => {
    try {
      await addScreenSource();
      toast({
        title: "Screen share added",
        description: "Screen sharing source has been added successfully",
      });
    } catch (error) {
      toast({
        title: "Screen share failed",
        description: "Unable to start screen sharing",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground mb-2">vMix Lite</h1>
          <p className="text-muted-foreground">Professional live video production made simple</p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Program Output */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <h2 className="text-lg font-semibold mb-2">Program Output</h2>
              <VideoPreview
                title="Program"
                isLive={isStreaming}
                className="w-full"
                videoRef={programVideoRef}
              />
            </div>

            {/* Preview Monitor */}
            <div>
              <h2 className="text-lg font-semibold mb-2">Preview</h2>
              <VideoPreview
                title="Preview"
                isActive={true}
                className="w-full"
                videoRef={previewVideoRef}
              />
            </div>
          </div>

          {/* Sources Grid */}
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold mb-2">Sources</h2>
              <div className="grid grid-cols-1 gap-2">
                {sources.slice(0, 4).map((source) => (
                  <VideoPreview
                    key={source.id}
                    title={source.name}
                    isActive={source.id === activeSourceId}
                    className="cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all"
                    onClick={() => selectSource(source.id)}
                  />
                ))}
              </div>
            </div>

            {/* Source Switcher */}
            <SourceSwitcher
              sources={sources}
              activeSourceId={activeSourceId}
              onSourceSelect={selectSource}
              onAddSource={() => setShowAddSource(true)}
            />
          </div>

          {/* Control Panel */}
          <div>
            <h2 className="text-lg font-semibold mb-2">Controls</h2>
            <ControlPanel
              isRecording={isRecording}
              isStreaming={isStreaming}
              onStartRecording={handleStartRecording}
              onStopRecording={handleStopRecording}
              onStartStreaming={handleStartStreaming}
              onStopStreaming={handleStopStreaming}
            />
          </div>
        </div>

        {/* Add Source Dialog */}
        <AddSourceDialog
          open={showAddSource}
          onOpenChange={setShowAddSource}
          onAddCamera={handleAddCamera}
          onAddScreen={handleAddScreen}
        />
      </div>
    </div>
  );
};

export default Index;
