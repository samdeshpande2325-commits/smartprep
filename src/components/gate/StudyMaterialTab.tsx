import { ResourceList } from "@/components/resources/ResourceList";

export const StudyMaterialTab = () => {
	return (
		<div className="space-y-6">
			<div className="flex justify-between items-center">
				<h2 className="text-2xl font-bold text-foreground">Study Materials</h2>
			</div>
			<ResourceList category="GATE" type="pdf" />
		</div>
	);
};
