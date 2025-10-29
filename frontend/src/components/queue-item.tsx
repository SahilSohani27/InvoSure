import React from 'react';
import { FileText, Image, X, Eye, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card } from '@/components/ui/card';

export interface QueueFile {
  id: string;
  name: string;
  type: 'pdf' | 'image';
  status: 'uploading' | 'processing' | 'completed' | 'error';
  progress: number;
  thumbnail?: string;
}

interface QueueItemProps {
  file: QueueFile;
  onCancel: (id: string) => void;
  onView: (id: string) => void;
}

export function QueueItem({ file, onCancel, onView }: QueueItemProps) {
  const getStatusIcon = () => {
    switch (file.status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-accent" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-destructive" />;
      default:
        return null;
    }
  };

  const getStatusColor = () => {
    switch (file.status) {
      case 'completed':
        return 'text-accent';
      case 'error':
        return 'text-destructive';
      case 'processing':
        return 'text-warning';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <Card className="p-4 shadow-soft hover:shadow-medium transition-shadow duration-200">
      <div className="flex items-center gap-4">
        {/* File Icon/Thumbnail */}
        <div className="flex-shrink-0 w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
          {file.thumbnail ? (
            <img 
              src={file.thumbnail} 
              alt={file.name}
              className="w-full h-full object-cover rounded-lg"
            />
          ) : file.type === 'pdf' ? (
            <FileText className="w-6 h-6 text-primary" />
          ) : (
            <Image className="w-6 h-6 text-primary" />
          )}
        </div>

        {/* File Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium text-foreground truncate pr-2">
              {file.name}
            </h4>
            <div className="flex items-center gap-2">
              {getStatusIcon()}
              <span className={`text-xs font-medium capitalize ${getStatusColor()}`}>
                {file.status}
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          {(file.status === 'uploading' || file.status === 'processing') && (
            <div className="mb-2">
              <Progress value={file.progress} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                {file.progress}% {file.status}
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {file.status === 'completed' && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => onView(file.id)}
              className="shadow-soft hover:shadow-medium"
            >
              <Eye className="w-4 h-4 mr-1" />
              View
            </Button>
          )}
          
          {file.status !== 'completed' && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => onCancel(file.id)}
              className="text-destructive hover:text-destructive shadow-soft hover:shadow-medium"
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}