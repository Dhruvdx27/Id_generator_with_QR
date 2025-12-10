import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { QRCodeCanvas } from 'qrcode.react'

const Forminput = () => {
    const navigate = useNavigate();
    const [formdata, setformdata] = useState({
        name: "",
        email: "",
        batch: "",
        phone: "",
        photo: "",
    });

    const handleChange = (e) => {
        setformdata({
            ...formdata,
            [e.target.name]: e.target.value
        });
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/id-card', { state: formdata });
    }
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setformdata((prev) => ({ ...prev, photo: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <>
            <div className='w-full h-screen bg-black'>
                
                <div className='w-[90%] md:w-[50%] sm:w-[40%]  h-[75%] p-4 mt-20 bg-transparent relative top-8 left-1/2 -translate-x-1/2 rounded-lg shadow-[0_0_35px_10px_rgba(20,184,166,0.4)] hover:shadow-[0_0_45px_30px_rgba(20,184,166,0.5)] transition-shadow duration-400  flex flex-col items-center justify-center overflow-hidden'>
                    <img className=' h-full' src="https://ik.imagekit.io/sheryians/light-logo_lNzGXRRlQ.png" alt="" />
                    <div className='absolute top-0 left-0 rounded-lg w-full h-full bg-black/90 z-10'>
                        <h1 className='text-teal-500 text-xl sm:text-3xl font-[heading] font-bold tracking-widest mt-10 text-center'>Let's get your Badge</h1>
                        <form onSubmit={handleSubmit}>
                            <div className='w-full flex flex-col items-center justify-center mt-10 gap-6'>

                                <div className="w-full flex flex-col gap-4 items-center justify-center">
                                    {formdata.photo && (
                                        <div className="w-[100px] h-[120px] border-2 border-teal-500 rounded-md overflow-hidden">
                                            <img
                                                src={formdata.photo}
                                                alt="Preview"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    )}
                                    <label
                                        htmlFor="photo"
                                        className="cursor-pointer bg-teal-500 text-black font-semibold px-4 py-2 rounded-md 
                                        hover:bg-teal-600 transition duration-300"
                                    >
                                        Choose a Photo
                                    </label>
                                    <input
                                        id="photo"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />
                                
                                </div>

                                <input required name='name' className='w-[90%] sm:w-[70%] md:w-[60%] h-10 rounded-md bg-transparent border-[3px] border-white px-4 outline-none placeholder:text-teal-200/40 focus:border-teal-500 font-bold text-white text-center ' value={formdata.name} type="text" placeholder='John Doe' onChange={handleChange} />
                                <input required name='email' type="email" className='w-[90%] sm:w-[70%] md:w-[60%] h-10 outline-none rounded-md bg-transparent border-[3px] border-white px-4 placeholder:text-teal-200/40 focus:border-teal-500  font-bold text-white text-center ' placeholder='johndoe@gmail.com' value={formdata.email} onChange={handleChange} />
                                <input required name='batch' className='w-[90%] sm:w-[70%] md:w-[60%] h-10 outline-none rounded-md bg-transparent border-[3px] border-white px-4 placeholder:text-teal-200/40 focus:border-teal-500  font-bold text-white text-center ' type="text" placeholder='FS-32' value={formdata.batch} onChange={handleChange} />

                                <input required name='phone' className='w-[90%] sm:w-[70%] md:w-[60%] h-10 outline-none rounded-md bg-transparent border-[3px] border-white px-4 placeholder:text-teal-200/40 focus:border-teal-500  font-bold text-white text-center'
                                    type="tel" inputMode='numeric' pattern='[0-9]{10}' maxLength='10' minLength='10' value={formdata.phone} placeholder='91XXXXXX20' onChange={handleChange} />
                                <button type='submit' className='w-[90%] sm:w-[70%] md:w-[50%] lg:w-[40%] px-4 py-2 rounded-md bg-white text-black font-bold hover:bg-teal-600 transition duration-300 cursor-pointer'>Generate ID Card</button>
                            </div>
                        </form>
                    </div>

                </div>

            </div>
        </>
    )
}

export default Forminput