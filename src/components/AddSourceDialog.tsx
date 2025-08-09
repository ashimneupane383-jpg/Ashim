import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Camera, Monitor, Image, Video } from 'lucide-react';

interface AddSourceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddCamera: () => void;
  onAddScreen: () => void;
}

export const AddSourceDialog = ({
  open,
  onOpenChange,
  onAddCamera,
  onAddScreen
}: AddSourceDialogProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleAddCamera = async () => {
    setIsLoading(true);
    try {
      await onAddCamera();
      onOpenChange(false);
    } catch (error) {
      console.error('Failed to add camera:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddScreen = async () => {
    setIsLoading(true);
    try {
      await onAddScreen();
      onOpenChange(false);
    } catch (error) {
      console.error('Failed to add screen share:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Source</DialogTitle>
          <DialogDescription>
            Choose a source to add to your video production
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid grid-cols-2 gap-4 py-4">
          <Button
            onClick={handleAddCamera}
            variant="outline"
            className="h-24 flex flex-col items-center justify-center space-y-2"
            disabled={isLoading}
          >
            <Camera className="w-8 h-8" />
            <span>Camera</span>
          </Button>
          
          <Button
            onClick={handleAddScreen}
            variant="outline"
            className="h-24 flex flex-col items-center justify-center space-y-2"
            disabled={isLoading}
          >
            <Monitor className="w-8 h-8" />
            <span>Screen Share</span>
          </Button>
          
          <Button
            variant="outline"
            className="h-24 flex flex-col items-center justify-center space-y-2 opacity-50"
            disabled
          >
            <Image className="w-8 h-8" />
            <span>Image</span>
            <span className="text-xs text-muted-foreground">(Coming Soon)</span>
          </Button>
          
          <Button
            variant="outline"
            className="h-24 flex flex-col items-center justify-center space-y-2 opacity-50"
            disabled
          >
            <Video className="w-8 h-8" />
            <span>Video File</span>
            <span className="text-xs text-muted-foreground">(Coming Soon)</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};