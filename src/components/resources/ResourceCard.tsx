
import { Resource } from "@/data/resourceData";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Video, Download, Eye, Clock } from "lucide-react";
import { downloadResourceAsPdf } from "@/utils/resourceUtils";

interface ResourceCardProps {
  resource: Resource;
  onOpen: (resource: Resource) => void;
}

export const ResourceCard = ({ resource, onOpen }: ResourceCardProps) => {
  const isPdf = resource.type === 'pdf';

  return (
    <Card className="group overflow-hidden border-0 shadow-soft hover:shadow-medium transition-all duration-300">
      <CardHeader className="p-0">
        <div className="relative h-40 bg-muted flex items-center justify-center overflow-hidden">
          {isPdf ? (
            <FileText className="w-16 h-16 text-primary/40 group-hover:scale-110 transition-transform duration-500" />
          ) : (
            <Video className="w-16 h-16 text-primary/40 group-hover:scale-110 transition-transform duration-500" />
          )}
          {resource.isLatest && (
            <Badge className="absolute top-3 left-3 bg-red-500 hover:bg-red-600 border-none shadow-sm">
              NEW
            </Badge>
          )}
          <Badge variant="secondary" className="absolute top-3 right-3 backdrop-blur-md bg-background/60 border-none">
            {resource.quality}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="outline" className="text-[10px] uppercase tracking-wider font-bold">
            {resource.topic}
          </Badge>
          <span className="text-[10px] text-muted-foreground flex items-center gap-1">
            {isPdf ? <FileText className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
            {isPdf ? resource.fileSize : resource.duration}
          </span>
        </div>
        <CardTitle className="text-lg mb-2 line-clamp-1 group-hover:text-primary transition-colors">
          {resource.title}
        </CardTitle>
        <p className="text-sm text-muted-foreground line-clamp-2 min-h-[40px]">
          {resource.description}
        </p>
      </CardContent>
      <CardFooter className="p-5 pt-0 gap-2">
        <Button 
          variant="outline" 
          className="flex-1 text-xs" 
          onClick={() => onOpen(resource)}
        >
          <Eye className="w-4 h-4 mr-2" />
          Preview
        </Button>
        <Button 
          className="flex-1 text-xs"
          onClick={() => downloadResourceAsPdf(resource)}
        >
          <Download className="w-4 h-4 mr-2" />
          Download
        </Button>
      </CardFooter>
    </Card>
  );
};
