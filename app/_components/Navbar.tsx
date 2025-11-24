import React from "react";
import { Sidebar } from "lucide-react";

interface NavbarProps {
	visible: boolean;
	setVisible: React.Dispatch<React.SetStateAction<boolean>>;
}

const Navbar = ({ setVisible, visible }: NavbarProps) => {
	return (
		<div className="text-white border-b border-neutral-700 p-5 flex justify-between">
			<div
				onClick={() => setVisible(!visible)}
				className="hover:bg-neutral-300/10 rounded-md h-8 w-8 flex items-center justify-center cursor-pointer"
			>
				<Sidebar />
			</div>
		</div>
	);
};

export default Navbar;
