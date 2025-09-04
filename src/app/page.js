"use client";
import { useState } from "react";
import Note from "./component/note";
import PopUp from "./component/popup";

export default function Home() {
  const [popUp, setPopUp] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [notes, setNotes] = useState([]);

  function showPopUp() {
    setPopUp(true);
  }
  function hidePopUp() {
    setPopUp(false);
  }
  function getText(e) {
    setNoteText(e.target.value);
  }

  function addNote() {
    const newNote = { noteText, id: Date.now() };
    setNotes([newNote, ...notes]);
    setNoteText("");
    setPopUp(false);
  }

  return (
    <div className="flex flex-col items-center justify-center w-full">
      {popUp && <PopUp close={hidePopUp} text={getText} add={addNote} />}
      <p className="text-4xl font-bold text-center">Note App</p>
      <div className="flex flex-col items-center gap-4 p-8 overflow-auto w-full h-[90vh]">
        {notes.map((n) => {
          return <Note key={n.id} noteText={n.noteText} />;
        })}
      </div>
      <button
        onClick={showPopUp}
        className=" fixed hover:scale-95 bottom-4 right-8 bg-blue-600 text-white font-bold p-4 py-2 rounded-2xl shadow-2xl"
      >
        Add Note
      </button>
    </div>
  );
}
