import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Monitor, 
  Camera, 
  Image,
  Plus
} from 'lucide-react';

interface Source {
  id: string;
  name: string;
  type: 'camera' | 'screen' | 'image' | 'video';
  active: boolean;
}

interface SourceSwitcherProps {
  sources: Source[];
  activeSourceId: string;
  onSourceSelect: (sourceId: string) => void;
  onAddSource: () => void;
}

export const SourceSwitcher = ({
  sources,
  activeSourceId,
  onSourceSelect,
  onAddSource
}: SourceSwitcherProps) => {
  const getSourceIcon = (type: Source['type']) => {
    switch (type) {
      case 'camera':
        return <Camera className="w-4 h-4" />;
      case 'screen':
        return <Monitor className="w-4 h-4" />;
      case 'image':
      case 'video':
        return <Image className="w-4 h-4" />;
      default:
        return <Image className="w-4 h-4" />;
    }
  };

  return (
    <Card className="p-4 bg-control-bg">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium">Sources</h3>
          <Button
            onClick={onAddSource}
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          {sources.map((source) => (
            <Button
              key={source.id}
              onClick={() => onSourceSelect(source.id)}
              variant={activeSourceId === source.id ? "default" : "secondary"}
              className={`h-12 flex flex-col items-center justify-center text-xs space-y-1 relative ${
                activeSourceId === source.id ? 'ring-2 ring-primary' : ''
              }`}
            >
              {getSourceIcon(source.type)}
              <span className="truncate w-full">{source.name}</span>
              
              {source.active && (
                <Badge 
                  variant="secondary" 
                  className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs bg-live text-live-foreground"
                >
                  •
                </Badge>
              )}
            </Button>
          ))}
        </div>

        {sources.length === 0 && (
          <div className="text-center py-4">
            <p className="text-xs text-muted-foreground mb-2">No sources added</p>
            <Button onClick={onAddSource} variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Source
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};