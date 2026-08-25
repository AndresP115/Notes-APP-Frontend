import NoteForm from "../components/NoteForm"
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";

const EditNotePage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  // Empezamos como null en vez de un objeto vacío
  const [noteData, setNoteData] = useState(null); 

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/api/note/${id}`)
      .then(res => {
        // Tu BD tiene "description", tu formulario usa "content". Lo cruzamos aquí:
        setNoteData(res.data);
      })
      .catch(error => {
        console.error(error);
        toast.error("Error al cargar la nota");
        navigate("/");
      });
  }, [id, navigate]);

  const handleUpdate = async (note) => {
    try {
      await axios.put(`${import.meta.env.VITE_API_URL}/api/note/${id}`, note)
      .then(res => {
        if(res.status != 200) throw new Error("Error al actualizar");
        
        toast.success("¡Nota actualizada!", {
          position: "bottom-center",
          autoClose: 3000,
          theme: "colored",
        });
        navigate("/");
      })
    } catch (error) {
      console.error(error);
      toast.error("Error al guardar");
    }
  }

  if (!noteData) return <span>Cargando...</span>;

  return (
    <div>
        <NoteForm 
          onSubmit={handleUpdate} 
          initialDate={noteData} 
        />
    </div>
  )
}

export default EditNotePage;