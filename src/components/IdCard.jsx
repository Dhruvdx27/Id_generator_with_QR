import { QRCodeCanvas } from "qrcode.react";
import { useLocation, useNavigate } from "react-router-dom";
import { toPng } from "html-to-image";

const IdCard = () => {
    const { state } = useLocation();
    const navigate = useNavigate();

    if (!state || !state.name || !state.email || !state.batch || !state.phone) {
        return (
            <div className="w-full h-screen bg-black flex flex-col items-center justify-center">
                <h1 className="text-red-500 text-3xl font-bold">No Data Found!!</h1>
                <button
                    onClick={() => navigate("/")}
                    className="mt-4 px-4 py-2 rounded-md bg-white text-black font-bold hover:bg-teal-600 transition duration-300 cursor-pointer"
                >
                    Go Back
                </button>
            </div>
        );
    }

    const { name, email, batch, phone, photo } = state;

    const handleDownloadCard = async () => {
        try {
            console.log("Downloading ID Card...");
            const card = document.getElementById("id-card");

            if (!card) {
                console.error("Card element not found!");
                return;
            }

            const dataUrl = await toPng(card, {
                cacheBust: true,
                pixelRatio: 3,
                backgroundColor: "#000000",
            });

            const link = document.createElement("a");
            link.download = `${name}_ID_Card.png`;
            link.href = dataUrl;
            link.click();
        } catch (error) {
            console.error("Error downloading ID card:", error);
        }
    };

    return (
        <div className="px-2 py-2 w-full h-screen bg-black flex flex-col items-center justify-center gap-[3%]">
            <div
                onClick={() => navigate("/")}
                className="absolute top-6 right-6 cursor-pointer text-red-500 hover:text-yellow-400 transition-all duration-300"
            >
                <i className="ri-close-line text-4xl"></i>
            </div>

            <h1 className="text-teal-500 text-4xl font-bold underline">Welcome Comrade</h1>
            <h1 className="uppercase font-bold text-xl text-yellow-400 ">Official Badge</h1>

            <div
                id="id-card"
                className="w-[90%] sm:w-[70%] md:w-[50%] lg:w-[30%] aspect-[1.6/2] bg-black border border-teal-500 rounded-lg shadow-[0_0_20px_3px_rgba(20,184,166,0.9)] hover:shadow-[0_0_25px_8px_rgba(20,184,166,0.9)] transition-shadow duration-500 relative p-4"
            >
                <img
                    crossOrigin="anonymous"
                    className="w-[90%] blur-sm opacity-100 mt-[10%]"
                    src="https://ik.imagekit.io/sheryians/light-logo_lNzGXRRlQ.png"
                    alt="Profile"
                />

                <div className="w-full h-full bg-black/90 rounded-lg border-2 border-white absolute top-0 left-0 flex flex-col items-center gap-3 sm:gap-6 p-4">

                    <div className="w-full h-[8%] bg-black flex items-center justify-center gap-[4%] px-2">
                        <img
                            crossOrigin="anonymous"
                            className="h-full"
                            src="https://ik.imagekit.io/sheryians/light-logo_lNzGXRRlQ.png"
                            alt=""
                        />
                        <h1 className="uppercase text-white font-[heading] tracking-widest text-xl border-b-2 border-yellow-400">
                            Sheryians
                        </h1>
                    </div>

                    <div className="w-[70px] h-[90px] sm:w-[100px] sm:h-[100px] bg-white rounded-md overflow-hidden border-2 border-teal-500">
                        <img
                            crossOrigin="anonymous"
                            src={photo && photo.trim() !== "" ? photo : "https://tse3.mm.bing.net/th/id/OIP.vnMqx8uDoeqM5mkjgqNjygAAAA?rs=1&pid=ImgDetMain&o=7&rm=3"}
                            alt="User Photo"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="flex flex-col items-center justify-center gap-1">
                        <h1 className="text-xl uppercase text-white drop-shadow-[0_0_4px_rgba(255,180,40,0.9)] font-bold">
                            {name}
                        </h1>
                        <h1 className="text-sm uppercase text-white font-semibold">{batch}</h1>
                        <h1 className="text-xs uppercase text-white font-semibold">{phone}</h1>
                    </div>

                    <div className="w-[60px] h-[60px] sm:w-[70px] sm:h-[70px] bg-white border-4 border-teal-400 shadow-[0_0_10px_rgba(20,184,166,0.5)] flex items-center justify-center">
                        <QRCodeCanvas
                            value={JSON.stringify({ name, email, batch, phone })}
                            size={65}
                            bgColor="#00ffe1"
                            fgColor="#0a0a0a"
                            level="H"
                        />
                    </div>

                    <div className="w-full h-[8%] bg-black flex items-center justify-center gap-6 sm:gap-10 px-2">
                        <h1 className="text-white drop-shadow-[0_0_3px_rgba(20,184,166,0.8)] font-mono text-xs">
                            www.sheryians.com
                        </h1>
                        <h1 className="text-xs uppercase text-yellow-400 font-semibold">91XXXXXX08</h1>
                    </div>
                </div>
            </div>

            <button
                onClick={handleDownloadCard}
                className="mt-4 px-4 py-2 rounded-md bg-teal-500 text-black font-bold hover:bg-black hover:text-yellow-400 transition duration-300 cursor-pointer"
            >
                Download Badge
            </button>
        </div>
    );
};

export default IdCard;
