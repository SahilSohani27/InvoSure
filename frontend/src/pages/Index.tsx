import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileUpload } from '@/components/file-upload';
import { QueueItem, type QueueFile } from '@/components/queue-item';
import { ThemeToggle } from '@/components/theme-toggle';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [queueFiles, setQueueFiles] = useState<QueueFile[]>([]);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleFilesSelected = (files: File[]) => {
    const newFiles: QueueFile[] = files.map(file => ({
      id: crypto.randomUUID(),
      name: file.name,
      type: file.type === 'application/pdf' ? 'pdf' : 'image',
      status: 'uploading',
      progress: 0,
    }));

    setQueueFiles(prev => [...prev, ...newFiles]);

    // Simulate upload and processing
    newFiles.forEach(file => {
      simulateFileProcessing(file.id);
    });

    toast({
      title: "Files Added",
      description: `${files.length} file(s) added to queue`,
    });
  };

  const simulateFileProcessing = (fileId: string) => {
    // Simulate upload progress
    let progress = 0;
    const uploadInterval = setInterval(() => {
      progress += Math.random() * 20;
      if (progress >= 100) {
        progress = 100;
        clearInterval(uploadInterval);
        
        // Update to processing
        setQueueFiles(prev => prev.map(file => 
          file.id === fileId 
            ? { ...file, status: 'processing', progress: 0 }
            : file
        ));

        // Simulate processing
        let processProgress = 0;
        const processInterval = setInterval(() => {
          processProgress += Math.random() * 15;
          if (processProgress >= 100) {
            processProgress = 100;
            clearInterval(processInterval);
            
            // Complete processing
            setQueueFiles(prev => prev.map(file => 
              file.id === fileId 
                ? { ...file, status: 'completed', progress: 100 }
                : file
            ));
          } else {
            setQueueFiles(prev => prev.map(file => 
              file.id === fileId 
                ? { ...file, progress: processProgress }
                : file
            ));
          }
        }, 500);
      } else {
        setQueueFiles(prev => prev.map(file => 
          file.id === fileId 
            ? { ...file, progress }
            : file
        ));
      }
    }, 300);
  };

  const handleCancelFile = (fileId: string) => {
    setQueueFiles(prev => prev.filter(file => file.id !== fileId));
    toast({
      title: "File Cancelled",
      description: "File removed from queue",
    });
  };

  const handleViewFile = (fileId: string) => {
    navigate(`/view/${fileId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card shadow-soft">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">
            GST Invoice Verifier 
          </h1>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Upload Section */}
          <section>
            <FileUpload onFilesSelected={handleFilesSelected} />
          </section>

          {/* Queue Section */}
          {queueFiles.length > 0 && (
            <section>
              <Card className="p-6 shadow-soft">
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  Processing Queue ({queueFiles.length})
                </h2>
                <div className="space-y-3">
                  {queueFiles.map(file => (
                    <QueueItem
                      key={file.id}
                      file={file}
                      onCancel={handleCancelFile}
                      onView={handleViewFile}
                    />
                  ))}
                </div>
              </Card>
            </section>
          )}
        </div>
      </main>
    </div>
  );
};

export default Index;