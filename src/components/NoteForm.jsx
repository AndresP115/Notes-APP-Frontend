import { useEffect, useState } from "react";


const NoteForm = ({ onSubmit, initialDate }) => {
  const [note, setNotes] = useState(initialDate);

  // Necesitamos actualizar los cambios si los datos iniciales cambian
  useEffect(() => {
    setNotes[initialDate];
  }, [initialDate]);

  const handleChange = (e) => {
    setNotes({
      ...note,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e)=> {
    e.preventDefault()
    onSubmit(note)
  }
  return (
    <form onSubmit={handleSubmit} action="" className="bg-base-300 rounded-lg max-w-4xl mx-auto p-10">
        <input className="block w-full mb-8 input lg:input-lg focus:ring-0 focus:outline-0 border-0" placeholder="Titulo" type="texto" id="title" name="title" required value={note.title} onChange={handleChange}/>
        <textarea className="input lg:input-lg resize-y w-full mb-8 textarea focus:outline-0 border-0" name="description" id="description" placeholder="Descrición de la tarea" value={note.description} onChange={handleChange}></textarea>
        <button className="btn btn-soft btn-primary">Guardar</button>
    </form>
  )
}

export default NoteForm;