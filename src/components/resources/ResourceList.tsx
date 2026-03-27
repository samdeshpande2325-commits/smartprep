
import { useState } from "react";
import { Resource, resourceLibrary } from "@/data/resourceData";
import { ResourceCard } from "./ResourceCard";
import { ResourceViewer } from "./ResourceViewer";

interface ResourceListProps {
  category: string;
  type?: 'pdf' | 'video';
  topic?: string;
  limit?: number;
}

export const ResourceList = ({ category, type, topic, limit }: ResourceListProps) => {
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  const filteredResources = resourceLibrary.filter(resource => {
    const categoryMatch = resource.category === category;
    const typeMatch = type ? resource.type === type : true;
    const topicMatch = topic ? resource.topic === topic : true;
    return categoryMatch && typeMatch && topicMatch;
  });

  const displayedResources = limit ? filteredResources.slice(0, limit) : filteredResources;

  const handleOpenResource = (resource: Resource) => {
    setSelectedResource(resource);
    setIsViewerOpen(true);
  };

  if (displayedResources.length === 0) {
    return (
      <div className="text-center py-12 bg-muted/20 rounded-xl border border-dashed border-border">
        <p className="text-muted-foreground">No resources available for this section yet.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedResources.map((resource) => (
          <ResourceCard 
            key={resource.id} 
            resource={resource} 
            onOpen={handleOpenResource} 
          />
        ))}
      </div>

      <ResourceViewer 
        resource={selectedResource} 
        isOpen={isViewerOpen} 
        onClose={() => setIsViewerOpen(false)} 
      />
    </>
  );
};
