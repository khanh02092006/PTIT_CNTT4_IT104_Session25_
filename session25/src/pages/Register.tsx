import React from 'react'

export default function Register() {
    return (

        <div className="flex justify-center items-center min-h-screen bg-amber-50 " >
            <form className="bg-white p-8 rounded-lg shadow-lg w-95 h-120 border border-amber-10000 flex flex-col gap-4">
                < h1 className="flex justify-center  text-2xl mb-6" > Create account </h1 >
                <label className="  font-medium text-gray-700 text-left"> your name</label>
                <input type="text"
                    placeholder='name@company.com'
                    className='w-full mt-1 mb-4 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                />
                <label >password</label>
                <input type="text"
                    placeholder='********'
                    className='w-full mt-1 mb-4 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                />
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition-colors">Create account</button>
                <p className='flex justify-center  text-xl mb-6 text-gray-400' >alrybhhksadfk</p>
            </form>


        </div >
    )
}
