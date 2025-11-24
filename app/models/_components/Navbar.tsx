import { DialogDemo } from "@/components/createModelDialog";
import { Search } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

interface NavbarProps {
	searchQuery: string;
	setSearchQuery: Dispatch<SetStateAction<string>>;
}

const Navbar = ({ searchQuery, setSearchQuery }: NavbarProps) => {
	return (
		<div className="flex items-center justify-between">
			<div className="text-white text-3xl">Models</div>
			<div className="flex items-center gap-4">
				<div className="border border-neutral-700 rounded-md p-1 flex items-center gap-2 px-2">
					<Search color="gray" size={20} />
					<input
						type="text"
						className="outline-none border-none  text-white w-full"
						placeholder="Search model..."
						value={searchQuery}
						onChange={e => setSearchQuery(e.target.value)}
					/>
				</div>
				<DialogDemo />
			</div>
		</div>
	);
};

export default Navbar;
