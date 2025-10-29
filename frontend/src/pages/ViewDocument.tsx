import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ThemeToggle } from '@/components/theme-toggle';

export default function ViewDocument() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data 
  const mockData = {
    id: id,
    originalName: 'document.pdf',
    processedAt: new Date().toLocaleString(),
    content: 'This is the processed content returned from your FastAPI endpoint. In a real implementation, this would be the actual processed data from your backend.',
    downloadUrl: '#' // Would be actual PDF URL from FastAPI
  };

  const handleDownloadPDF = () => {
    // In real implementation, this would download the PDF from FastAPI
    console.log('Downloading PDF for document:', id);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card shadow-soft">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/')}
              className="shadow-soft hover:shadow-medium"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Upload
            </Button>
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              <h1 className="text-lg font-semibold text-foreground">
                Document Viewer
              </h1>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Document Info */}
          <Card className="p-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  {mockData.originalName}
                </h2>
                <p className="text-sm text-muted-foreground">
                  Processed on {mockData.processedAt}
                </p>
              </div>
              <Button
                onClick={handleDownloadPDF}
                className="shadow-soft hover:shadow-medium"
              >
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </Card>

          {/* Processed Content */}
          <Card className="p-6 shadow-soft">
            <h3 className="text-lg font-medium text-foreground mb-4">
              Processed Content
            </h3>
            <div className="prose prose-sm max-w-none">
              <div className="bg-secondary/50 rounded-lg p-4 border border-border">
                <p className="text-foreground leading-relaxed">
                  {mockData.content}
                </p>
              </div>
            </div>
          </Card>

          {/* PDF Preview Placeholder */}
          <Card className="p-6 shadow-soft">
            <h3 className="text-lg font-medium text-foreground mb-4">
              PDF Preview
            </h3>
            <div className="bg-secondary/30 rounded-lg border-2 border-dashed border-border min-h-[400px] flex items-center justify-center">
              <div className="text-center space-y-2">
                <FileText className="w-12 h-12 text-muted-foreground mx-auto" />
                <p className="text-muted-foreground">
                  PDF preview would be displayed here
                </p>
                <p className="text-xs text-muted-foreground">
                  In a real implementation, this would show the processed PDF from your FastAPI
                </p>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}