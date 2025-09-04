export default function Card({title , content , btnColor}) {
  return (
    <div className="border h-min bg-white rounded-2xl p-4 flex flex-col gap-4 w-min">
      <div className="w-80 h-40 bg-gray-300 rounded-2xl"></div>
      <h1 className="font-bold text-xl">{title}</h1>
      <p className="bold">
        {content}
      </p>
      <button className={`${btnColor} text-white py-4 rounded-2xl`}>
        Learn more
      </button>
    </div>
  );
}
