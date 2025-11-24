import CreateModelForm from "@/app/models/_components/CreateModelForm";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";

export function DialogDemo() {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="outline">Create Model</Button>
			</DialogTrigger>
			<DialogContent className="sm:max-w-[425px] bg-neutral-900 border-none shadow-md">
				<DialogHeader className="text-white">
					<DialogTitle>Create New Model</DialogTitle>
					<DialogDescription>
						Add a new model to your collection by specifying its
						name.
					</DialogDescription>
				</DialogHeader>
				<CreateModelForm />
			</DialogContent>
		</Dialog>
	);
}
