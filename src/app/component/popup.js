export default function PopUp({close , text, add }) {
  return (
    <div className="h-screen  w-full bg-black/40 z-60 top-0 flex items-center justify-center fixed">
      <div className=" w-[30vw] flex flex-col gap-4 bg-white p-4 rounded-2xl">
        <button className="self-end" onClick={close}>❌</button>
        <textarea
        onChange={text}
          className="w-full border rounded-2xl p-2 placeholder:text-black/30 border-black/20"
          rows={4}
          placeholder="Your secret is safe here😊 ..."
        />
        <button onClick={add} className="bg-blue-500 text-white p-2 w-full rounded-xl">Add</button>
      </div>
    </div>
  );
}
