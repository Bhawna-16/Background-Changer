function Container() {
    return (
        <div className="m-auto w-full h-screen bg-black flex justify-center items-center">
            <button className="h-12 w-16 m-4 rounded-md bg-red-500 text-white">Red</button>
            <button className="h-12 w-16 m-4 rounded-md bg-green-500 text-white">Green</button>
            <button className="h-12 w-16 m-4 rounded-md bg-blue-500 text-white">Blue</button>
        </div>
        
    )
}

export default Container