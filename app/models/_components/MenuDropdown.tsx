import { deleteModel } from "@/actions/delete-model";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { EllipsisVertical } from "lucide-react";
import { toast } from "sonner";

interface DropdownMenuDemoProps {
	modelId: number;
	setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
}

export function DropdownMenuDemo({
	modelId,
	setIsEditing,
}: DropdownMenuDemoProps) {
	const queryClient = useQueryClient();

	const { mutateAsync: deleteModelMutation } = useMutation({
		mutationFn: deleteModel,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["models"] });
			toast.success("Model deleted successfully");
		},
		onError: error => {
			toast.error(error.message);
		},
	});

	const handleDelete = async () => {
		await deleteModelMutation(modelId);
	};

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="ghost" className="h-6 w-6">
					<EllipsisVertical size={20} />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent
				className="w-40 bg-neutral-800 text-white  border-none"
				align="start"
			>
				<DropdownMenuGroup>
					<DropdownMenuItem onClick={() => setIsEditing(true)}>
						Edit
					</DropdownMenuItem>
					<DropdownMenuItem onClick={handleDelete}>
						Delete
					</DropdownMenuItem>
				</DropdownMenuGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
