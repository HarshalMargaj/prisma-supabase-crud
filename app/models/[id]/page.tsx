import React from "react";

interface pageProps {
	params: {
		id: string;
	};
}

const page = ({ params }: pageProps) => {
	return (
		<div className="flex items-center justify-center text-9xl text-white mt-10">
			{params.id}
		</div>
	);
};

export default page;
