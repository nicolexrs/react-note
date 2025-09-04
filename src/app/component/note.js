export default function Note({noteText , del}){
    return(
        <div className="flex items-center justify-between w-[50vw] bg-blue-50 h-30 p-4 rounded-4xl">
            <p>{noteText}</p>
            <button onClick={del} className="hover:scale-95  bg-red-600 text-white font-bold p-4 py-2 rounded-2xl shadow-2xl">Delete</button>
        </div>
    )
}