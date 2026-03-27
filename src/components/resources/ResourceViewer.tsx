
import { Resource } from "@/data/resourceData";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Video, Download, X, Maximize2, Share2, Info, Eye } from "lucide-react";
import { Card } from "@/components/ui/card";
import { downloadResourceAsPdf } from "@/utils/resourceUtils";

interface ResourceViewerProps {
  resource: Resource | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ResourceViewer = ({ resource, isOpen, onClose }: ResourceViewerProps) => {
  if (!resource) return null;

  const isPdf = resource.type === 'pdf';

  const handleDownload = () => {
    downloadResourceAsPdf(resource);
  };

  const handleViewOnline = () => {
    downloadResourceAsPdf(resource, true);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl h-[90vh] flex flex-col p-0 overflow-hidden border-0 shadow-2xl">
        <DialogHeader className="p-6 pb-4 bg-muted/30 flex-row items-start justify-between space-y-0">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5">
                {resource.category}
              </Badge>
              <Badge variant="secondary" className="bg-muted">
                {resource.type.toUpperCase()}
              </Badge>
            </div>
            <DialogTitle className="text-2xl font-bold flex items-center gap-2">
              {isPdf ? <FileText className="w-6 h-6 text-primary" /> : <Video className="w-6 h-6 text-primary" />}
              {resource.title}
            </DialogTitle>
            <DialogDescription className="mt-2 text-muted-foreground line-clamp-1 italic">
              Professional {resource.quality} Resource • {isPdf ? resource.fileSize : resource.duration}
            </DialogDescription>
          </div>
          <div className="flex items-center gap-2 ml-4">
            <Button variant="ghost" size="icon" className="rounded-full shadow-sm hover:bg-background">
              <Share2 className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full shadow-sm hover:bg-background">
              <Maximize2 className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full shadow-sm hover:bg-background">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-hidden flex bg-accent/20 relative">
          {/* Internal Preview Shell */}
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-6">
            <div className="w-full max-w-3xl h-full bg-background rounded-xl shadow-2xl overflow-hidden border border-border flex flex-col relative group">
              {/* Fake PDF/Video Toolbar */}
              <div className="h-10 bg-muted/50 border-b flex items-center justify-between px-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-400" />
                  <span className="w-2 h-2 rounded-full bg-yellow-400" />
                  <span className="w-2 h-2 rounded-full bg-green-400" />
                </div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
                  Internal Secure Viewer v2.1 • {resource.id}
                </div>
                <div className="w-12" />
              </div>

              {/* Preview Content */}
              <div className="flex-1 relative flex items-center justify-center p-12 overflow-y-auto">
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none flex flex-wrap gap-20 p-10 overflow-hidden transform rotate-[-20deg]">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <span key={i} className="text-4xl font-bold text-primary">SMART PREP SECURE RESOURCE</span>
                  ))}
                </div>

                <div className="space-y-6 max-w-md animate-in fade-in slide-in-from-bottom-4 duration-1000">
                  <div className="p-6 bg-primary/10 rounded-full w-fit mx-auto ring-8 ring-primary/5">
                    {isPdf ? (
                      <FileText className="w-16 h-16 text-primary scale-110" />
                    ) : (
                      <Video className="w-16 h-16 text-primary scale-110" />
                    )}
                  </div>
                  <h3 className="text-xl font-bold tracking-tight">Internal Platform Resource</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    This {resource.type} resource is being loaded from the Smart Prep internal CDN. 
                    You have full access to view, annotate, and download this content for your personal study.
                  </p>
                  <div className="flex justify-center gap-4">
                    <Button variant="secondary" className="px-8 shadow-sm" onClick={handleViewOnline}>
                      <Eye className="w-4 h-4 mr-2" />
                      View Online
                    </Button>
                  </div>
                </div>
              </div>

              {/* Footer info in viewer */}
              <div className="p-4 border-t bg-muted/10 text-xs text-muted-foreground flex items-center justify-center gap-2">
                <Info className="w-3 h-3" />
                Authorized Access for: Current User • {new Date().toLocaleDateString()}
              </div>
            </div>

            {/* Side metadata panel (optional/responsive) */}
            <div className="hidden xl:flex w-72 flex-col gap-6 text-left absolute right-8 top-8 bottom-8 animate-in slide-in-from-right-4">
               <Card className="bg-background/80 backdrop-blur-md border-primary/20 p-4 shadow-xl">
                 <h4 className="font-bold text-sm mb-3 uppercase tracking-tighter">Resource Details</h4>
                 <div className="space-y-3 text-sm">
                   <div className="flex justify-between">
                     <span className="text-muted-foreground">Topic:</span>
                     <span className="font-medium">{resource.topic}</span>
                   </div>
                   <div className="flex justify-between">
                     <span className="text-muted-foreground">Quality:</span>
                     <span className="font-medium text-green-600">{resource.quality}</span>
                   </div>
                   <div className="flex justify-between">
                     <span className="text-muted-foreground">Access:</span>
                     <span className="font-medium">Full / Offline</span>
                   </div>
                 </div>
               </Card>
            </div>
          </div>
        </div>

        <DialogFooter className="p-6 bg-muted/30 border-t flex-row sm:justify-between items-center">
            <p className="text-xs text-muted-foreground max-w-xs text-left leading-tight italic">
              By downloading this resource, you agree to our Terms of Use regarding copyrighted study material.
            </p>
            <div className="flex gap-3">
              <Button variant="outline" onClick={onClose} className="px-8 font-medium">Close</Button>
              <Button 
                className="px-10 font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all"
                onClick={handleDownload}
              >
                <Download className="w-4 h-4 mr-2" />
                Download to Device
              </Button>
            </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
